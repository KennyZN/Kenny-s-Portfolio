(() => {
  const portrait = document.querySelector('.about-profile__portrait');
  const photo = portrait.querySelector(':scope > img');
  const canvas = portrait.querySelector('canvas');
  const context = canvas.getContext('2d');
  const texture = document.createElement('canvas');
  const textureContext = texture.getContext('2d');
  if (!context || !textureContext) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const columns = 14;
  const rows = 18;
  const stride = columns + 1;
  const points = Array.from({ length: stride * (rows + 1) }, (_, index) => ({
    u: (index % stride) / columns,
    v: Math.floor(index / stride) / rows,
    x: 0,
    y: 0,
    z: 0
  }));
  const pull = { x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 };
  let width = 0;
  let height = 0;
  let grip = null;
  let touch = null;
  let visible = false;
  let frame = 0;
  let previousTime = 0;

  function resize() {
    const bounds = portrait.getBoundingClientRect();
    if (!bounds.width || !bounds.height || !photo.naturalWidth) return;
    width = bounds.width;
    height = bounds.height;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

    texture.width = canvas.width;
    texture.height = canvas.height;
    const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
    const cropWidth = width / scale;
    const cropHeight = height / scale;
    textureContext.drawImage(
      photo, (photo.naturalWidth - cropWidth) * .5, (photo.naturalHeight - cropHeight) * .48,
      cropWidth, cropHeight, 0, 0, texture.width, texture.height
    );
    if (!canvas.hidden) draw();
  }

  function drawTriangle(origin, across, down, sourceX, sourceY, direction) {
    const tileWidth = texture.width / columns;
    const tileHeight = texture.height / rows;
    const a = (across.x - origin.x) / tileWidth * direction;
    const b = (across.y - origin.y) / tileWidth * direction;
    const c = (down.x - origin.x) / tileHeight * direction;
    const d = (down.y - origin.y) / tileHeight * direction;
    const left = Math.max(0, sourceX + Math.min(0, direction * tileWidth) - 2);
    const top = Math.max(0, sourceY + Math.min(0, direction * tileHeight) - 2);
    const right = Math.min(texture.width, sourceX + Math.max(0, direction * tileWidth) + 2);
    const bottom = Math.min(texture.height, sourceY + Math.max(0, direction * tileHeight) + 2);

    // A slight overlap keeps antialiased triangle edges from showing through the print.
    const centerX = (origin.x + across.x + down.x) / 3;
    const centerY = (origin.y + across.y + down.y) / 3;
    context.save();
    context.beginPath();
    context.moveTo(origin.x + (origin.x - centerX) * .025, origin.y + (origin.y - centerY) * .025);
    context.lineTo(across.x + (across.x - centerX) * .025, across.y + (across.y - centerY) * .025);
    context.lineTo(down.x + (down.x - centerX) * .025, down.y + (down.y - centerY) * .025);
    context.closePath();
    context.clip();
    context.transform(a, b, c, d, origin.x - a * sourceX - c * sourceY, origin.y - b * sourceX - d * sourceY);
    context.drawImage(texture, left, top, right - left, bottom - top, left, top, right - left, bottom - top);
    const light = direction * (
      .38 * (across.z - origin.z) / (width / columns) - .27 * (down.z - origin.z) / (height / rows)
    );
    if (Math.abs(light) > .012) {
      context.globalAlpha = Math.min(Math.abs(light), .21);
      context.fillStyle = light > 0 ? '#fff8ed' : '#222132';
      context.fillRect(left, top, right - left, bottom - top);
    }
    context.restore();
  }

  function draw() {
    const strength = Math.min(1, Math.hypot(pull.x, pull.y) / (width * .3));
    for (const point of points) {
      const { u, v } = point;
      const distance = Math.hypot(u - pull.u, (v - pull.v) * height / width);
      const nearGrip = Math.exp(-11 * distance ** 2);
      const nearestPin = Math.hypot(Math.min(u, 1 - u), v * height / width);
      const pinned = Math.min(1, nearestPin * 5);
      const carry = pinned * (.24 + .32 * v + .55 * nearGrip);
      const fold = Math.sin((u - pull.u) * 10 + (v - pull.v) * 5 + strength * 2);
      const depth = width * strength * pinned * (.18 * nearGrip + .045 * v * fold);
      const perspective = 1 + .62 * depth / width;
      point.x = width * .5 + ((u - .5) * width + pull.x * carry) * perspective;
      point.y = height * .34 + ((v - .34) * height + pull.y * carry + width * strength * .03 * pinned * fold) * perspective;
      point.z = depth;
    }

    context.clearRect(0, 0, width, height);
    for (let row = 0; row < rows; row++) {
      const top = row * texture.height / rows;
      const bottom = (row + 1) * texture.height / rows;
      for (let column = 0; column < columns; column++) {
        const left = column * texture.width / columns;
        const right = (column + 1) * texture.width / columns;
        const index = row * stride + column;
        drawTriangle(points[index], points[index + 1], points[index + stride], left, top, 1);
        drawTriangle(points[index + stride + 1], points[index + stride], points[index + 1], right, bottom, -1);
      }
    }
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = previousTime = 0;
    if (grip?.pointerId != null && portrait.hasPointerCapture(grip.pointerId)) {
      const pointerId = grip.pointerId;
      grip = null;
      portrait.releasePointerCapture(pointerId);
    }
    grip = null;
    clearTimeout(touch?.timer);
    touch = null;
    Object.assign(pull, { x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 });
    canvas.hidden = true;
    portrait.classList.remove('is-held', 'is-deformed');
  }

  function animate(time) {
    frame = 0;
    const elapsed = previousTime ? Math.min((time - previousTime) / 1000, 1 / 30) : 1 / 60;
    previousTime = time;
    const step = elapsed / 4;
    const stiffness = grip ? 300 : 175;
    const damping = grip ? 27 : 12;
    if (grip?.hover) {
      const follow = 1 - Math.exp(-20 * elapsed);
      pull.u += (grip.u - pull.u) * follow;
      pull.v += (grip.v - pull.v) * follow;
    }
    for (let i = 0; i < 4; i++) {
      pull.vx += ((pull.targetX - pull.x) * stiffness - damping * pull.vx) * step;
      pull.vy += ((pull.targetY - pull.y) * stiffness - damping * pull.vy) * step;
      pull.x += pull.vx * step;
      pull.y += pull.vy * step;
    }
    if (!grip && Math.hypot(pull.x, pull.y) < .35 && Math.hypot(pull.vx, pull.vy) < 4) {
      reset();
      return;
    }
    if (Math.hypot(pull.x, pull.y) >= .35 || !canvas.hidden) {
      canvas.hidden = false;
      draw();
      portrait.classList.add('is-deformed');
    }
    const foldStillMoving = grip?.hover && Math.hypot(grip.u - pull.u, grip.v - pull.v) > .001;
    if (!grip || foldStillMoving || Math.hypot(pull.targetX - pull.x, pull.targetY - pull.y, pull.vx, pull.vy) > .2) {
      frame = requestAnimationFrame(animate);
    } else {
      previousTime = 0;
    }
  }

  function start(x, y, pointerId, hover = false) {
    if (!visible || reducedMotion.matches || !photo.naturalWidth || grip) return false;
    if (!width) resize();
    const bounds = portrait.getBoundingClientRect();
    const u = (x - bounds.left) / width;
    const v = (y - bounds.top) / height;
    grip = { x, y, pointerId, hover, u, v };
    if (canvas.hidden || !hover) {
      pull.u = u;
      pull.v = v;
    }
    pull.targetX = pull.x;
    pull.targetY = pull.y;
    grip.offsetX = pull.x;
    grip.offsetY = pull.y;
    if (!hover) portrait.classList.add('is-held');
    return true;
  }

  function move(x, y) {
    let dx = x - grip.x + grip.offsetX;
    let dy = y - grip.y + grip.offsetY;
    if (grip.hover) {
      const bounds = portrait.getBoundingClientRect();
      grip.u = (x - bounds.left) / width;
      grip.v = (y - bounds.top) / height;
      dx = (grip.u - .5) * width * .32;
      dy = (grip.v - .5) * height * .25;
    }
    const limit = Math.min(1, width * .44 / (Math.hypot(dx, dy) || 1));
    pull.targetX = dx * limit;
    pull.targetY = dy * limit;
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function release() {
    if (!grip) return;
    grip = null;
    portrait.classList.remove('is-held');
    pull.targetX = pull.targetY = 0;
    if (!frame) frame = requestAnimationFrame(animate);
  }

  portrait.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'pen' || event.button !== 0) return;
    if (grip?.hover) release();
    if (start(event.clientX, event.clientY, event.pointerId)) {
      portrait.setPointerCapture(event.pointerId);
      event.preventDefault();
    }
  });
  portrait.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && !grip) {
      start(event.clientX, event.clientY, event.pointerId, true);
    }
    if (grip?.pointerId === event.pointerId) move(event.clientX, event.clientY);
  });
  for (const type of ['pointerleave', 'pointerup', 'pointercancel', 'lostpointercapture']) {
    portrait.addEventListener(type, event => {
      if (grip?.pointerId !== event.pointerId) return;
      if (type === 'pointerleave' && !grip.hover) return;
      if (type === 'pointerup' && grip.hover) return;
      release();
    });
  }

  // Leave normal touch scrolling available until a stationary press grabs the photo.
  portrait.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || reducedMotion.matches) return;
    if (grip?.hover) release();
    const finger = event.changedTouches[0];
    touch = {
      id: finger.identifier,
      x: finger.clientX,
      y: finger.clientY,
      timer: setTimeout(() => start(finger.clientX, finger.clientY, null), 210)
    };
  }, { passive: true });
  portrait.addEventListener('touchmove', event => {
    if (!touch) return;
    const finger = Array.from(event.changedTouches).find(item => item.identifier === touch.id);
    if (!finger) return;
    if (grip?.pointerId === null) {
      if (event.cancelable) {
        event.preventDefault();
        move(finger.clientX, finger.clientY);
      } else {
        release();
      }
    } else if (Math.hypot(finger.clientX - touch.x, finger.clientY - touch.y) > 8) {
      clearTimeout(touch.timer);
      touch = null;
    }
  }, { passive: false });
  for (const type of ['touchend', 'touchcancel']) {
    portrait.addEventListener(type, event => {
      if (!touch || !Array.from(event.changedTouches).some(item => item.identifier === touch.id)) return;
      clearTimeout(touch.timer);
      touch = null;
      if (grip?.pointerId === null) release();
    });
  }
  portrait.addEventListener('contextmenu', event => {
    if (grip?.pointerId === null) event.preventDefault();
  });

  function updateAvailability() {
    if (reducedMotion.matches || document.hidden || !visible) reset();
    portrait.classList.toggle('is-draggable', !reducedMotion.matches && photo.naturalWidth > 0);
  }

  new ResizeObserver(resize).observe(portrait);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAvailability();
  }).observe(portrait);
  reducedMotion.addEventListener('change', updateAvailability);
  document.addEventListener('visibilitychange', updateAvailability);
  photo.addEventListener('load', () => {
    resize();
    updateAvailability();
  });
  updateAvailability();
})();
