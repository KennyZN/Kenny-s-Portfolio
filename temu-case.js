(() => {
  // 图片的 src 相对于 index.html。填入路径后，图片会显示在原卡片中。
  const finalBanner = {
    name: '成品消息场景截图',
    size: [900, 990],
    ratio: [10, 11],
    description: '放包含成品消息的真实界面截图，展示实际场景中的插画、排版和优惠信息。',
    src: './temu创意设计素材/成品消息场景截图.gif',
  };

  const sections = [
    {
      title: '设计案例',
      key: 'overview',
      label: 'CASE',
      subtitle: 'Design case',
      body: '我为 Temu 日本市场设计了一张动态促销 Banner。根据活动类型，我与运营团队确认了促销文案，并从日本当地用户熟悉的流行元素中，挑选以往活动未曾使用过的视觉题材，发展出新的视觉与动效方案。\n\n用户在浏览商品时往往只会扫一眼 Banner。设计的重点是用插画和动效吸引注意，让用户快速读懂核心优惠，并完成点击动作。',
      sideImage: {
        name: '消息出现的位置',
        size: [1920, 1080],
        ratio: [16, 9],
        description: '放实际界面截图，标出本次设计的消息出现在界面中的哪个位置。',
        src: './temu创意设计素材/案例封面.png',
        videoSrc: './temu创意设计素材/视频节点%203%20%281%29.mp4',
      },
    },
    {
      title: '本土调研',
      key: 'research',
      pointerMotion: true,
      label: 'RESEARCH',
      subtitle: 'Local research',
      body: '为避免沿用过往促销活动的创意，我从日本本土文化和当地平台的运营视觉入手\n美食、文化符号、风景建筑和人物造型为我提供了新的题材，而当地平台的促销 Banner 和运营海报，则帮助我思考如何用插画表现这些题材，同时让核心优惠在小尺寸里一眼可见。',
      references: [
        {
          name: '文化素材 A',
          size: [800, 450],
          ratio: [16, 9],
          description: '当地节日或活动的视觉参考',
          caption: '从日常美食、文化符号和地标建筑中寻找当地用户熟悉的视觉题材',
          src: './temu创意设计素材/文化素材A.png',
        },
        {
          name: '文化素材 B',
          size: [800, 450],
          ratio: [16, 9],
          description: '代表性物件、图案或造型参考',
          caption: '观察服装、道具、发型和体型如何塑造有辨识度的角色',
          src: './temu创意设计素材/文化素材B.png',
        },
        {
          name: '当地竞品 A',
          size: [800, 450],
          ratio: [16, 9],
          description: '当地产品的同类消息或活动截图',
          caption: '对比日本流行平台的促销 Banner，观察色彩、字号和构图如何突出核心优惠',
          src: './temu创意设计素材/当地竞品A.png',
        },
        {
          name: '当地竞品 B',
          size: [800, 450],
          ratio: [16, 9],
          description: '当地产品的视觉或动效参考',
          caption: '观察日本运营海报如何用简化的线条、鲜明的配色和分镜传达情节',
          src: './temu创意设计素材/当地竞品B.png',
        },
      ],
    },
    {
      title: '视觉推演',
      key: 'development',
      pointerMotion: true,
      label: 'VISUAL DEVELOPMENT',
      subtitle: 'Visual development',
      body: '我从本土调研中选出寿司和相扑选手作为主视觉元素，将寿司的形状融入角色造型，让两个熟悉的元素组合成一个有趣的画面。初稿先确定优惠文案、插画和按钮的位置。定稿时，我简化了角色的线条与阴影，并用蓝底和浅黄大字拉开对比，让用户扫过 Banner 时先读到「無料注文」，再看到角色和活动入口。',
      referenceColumns: 3,
      wideReferences: [
        {
          name: '横版图片 A',
          size: [1200, 375],
          ratio: [16, 5],
          caption: '提取握寿司的圆润外形，作为角色造型的参考',
          src: './temu创意设计素材/横版图片A.png',
        },
        {
          name: '横版图片 B',
          size: [1200, 375],
          ratio: [16, 5],
          caption: '从相扑选手的发髻与体态中提取能让人一眼认出角色的特征',
          src: './temu创意设计素材/横版图片B.png',
        },
      ],
      references: [
        {
          name: '参考元素',
          size: [800, 800],
          ratio: [1, 1],
          description: '最后选用的文化元素或主形象参考',
          caption: '参考人物与食物融合的插画，探索如何把寿司融入角色造型',
          src: './temu创意设计素材/参考元素.png',
        },
        {
          name: '插画草稿',
          size: [800, 800],
          ratio: [1, 1],
          description: '能看出细节简化或构图调整的草稿',
          caption: '我参考了这组乐手插画的粗轮廓和简洁五官，用少量线条表现角色的神态',
          src: './图片节点 1 (4).png',
        },
        {
          name: '定稿',
          size: [800, 800],
          ratio: [1, 1],
          description: '最终选用的插画',
          caption: '这组插画把道具夸张放大，融入人物轮廓。启发我把寿司和人物元素形成完整的角色',
          src: './图片节点 3 (1).png',
        },
      ],
    },
    {
      title: '插画手稿',
      key: 'illustration',
      pointerMotion: true,
      label: 'ILLUSTRATION',
      subtitle: 'Illustration explorations',
      body: '确定「寿司 × 相扑」的创意方向后，我画了几版手稿，尝试调整角色的姿态、表情，以及寿司与人物的结合方式。最终选定趴姿的相扑角色，让寿司的轮廓从背部自然延伸出来。这个造型保留了相扑选手标志性的发髻和表情，缩小到 Banner 尺寸时，角色轮廓也依然清楚。',
      referenceColumns: 4,
      references: [
        {
          name: '手稿 A',
          size: [800, 800],
          ratio: [1, 1],
          description: '第一版角色草图',
          caption: '后续补充这版尝试的人物姿态',
          src: './temu创意设计素材/手稿A.png',
        },
        {
          name: '手稿 B',
          size: [800, 800],
          ratio: [1, 1],
          description: '与第一版有明显区别的角色草图',
          caption: '后续补充这版如何调整寿司与人物的结合方式',
          src: './temu创意设计素材/手稿B.png',
        },
        {
          name: '手稿 C',
          size: [800, 800],
          ratio: [1, 1],
          description: '另一版角色草图',
          caption: '后续补充这版对轮廓或表情的探索',
          src: './temu创意设计素材/手稿C.png',
        },
        {
          name: '手稿 D',
          size: [800, 800],
          ratio: [1, 1],
          description: '第四版角色草图',
          caption: '后续补充这版手稿的造型尝试',
          src: './temu创意设计素材/手稿D.png',
        },
      ],
    },
    {
      title: '色彩设计',
      key: 'color',
      label: 'COLOR',
      subtitle: 'Color design',
      body: '在调研日本本地平台的促销 Banner 和运营海报时，我留意到，一些案例会用高饱和底色搭配亮色大字，让优惠在密集的商品信息中脱颖而出。我希望这张 Banner 延续当地用户熟悉的促销视觉，因此选用亮蓝色作底，用浅黄色突出「無料注文」，并以白色呈现「100% 购物金返还」和领取按钮。角色插画中的金黄色与返还主题呼应，也让整张 Banner 的色彩更统一。',
      palette: [
        { name: '主色蓝', hex: '#0062FF', use: '大面积铺底，统一整张 Banner 的色调。' },
        { name: '标题浅黄', hex: '#FAFFC7', use: '突出主标题，让核心卖点在小尺寸下也容易扫读。' },
        { name: '插画金黄', hex: '#FEDE41', use: '用于角色插画，呼应「购物金返还」。' },
        { name: '信息白', hex: '#FFFFFF', use: '用于返还说明和领取按钮底色，区分信息与操作入口。' },
      ],
    },
    {
      title: '动效设计',
      key: 'motion',
      pointerMotion: true,
      label: 'MOTION',
      subtitle: 'Motion design',
      body: '我用一段简短的角色动画，让这张促销 Banner 在商品浏览中更容易被注意到。核心优惠全程以大字号固定呈现，让用户无论在哪一帧扫到画面，都能读到「100% 返还」\n\n我为寿司相扑角色设计了三种造型，通过动效依次切换，并让金币在角色上方聚拢，呼应返还主题。角色定格后，领取按钮轻微缩放，把视线从优惠信息引向活动入口，让用户先看清优惠，再决定是否点击。',
      referenceColumns: 3,
      referenceLabels: true,
      references: [
        {
          name: '起始状态',
          size: [800, 800],
          ratio: [1, 1],
          description: '放动画开始时的画面，标注最先吸引注意力的元素。',
          src: './temu创意设计素材/开场.png',
        },
        {
          name: '造型切换',
          size: [800, 800],
          ratio: [1, 1],
          description: '放关键信息出现时的画面，标注此时用户应该读到什么。',
          src: './temu创意设计素材/信息出现.png',
        },
        {
          name: '定格后按钮缩放',
          size: [800, 800],
          ratio: [1, 1],
          description: '放动画结束后的画面，标注最终保留的信息。',
          src: './temu创意设计素材/定格.png',
        },
      ],
    },
    {
      title: '最终呈现',
      key: 'final',
      label: 'FINAL PRESENTATION',
      centeredImage: finalBanner,
    },
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function imageCard({ name, ratio, src, videoSrc, caption, pointerMotion }, showLabel = false) {
    const visibleCaption = caption || (showLabel ? name : '');
    const card = element(visibleCaption ? 'div' : 'figure', 'hot-media temu-case__image');
    card.style.aspectRatio = ratio.join(' / ');
    if (videoSrc) {
      const video = element('video');
      video.setAttribute('aria-label', name);
      video.poster = src || '';
      video.muted = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.addEventListener('loadeddata', () => card.classList.add('is-loaded'), { once: true });
      video.src = videoSrc;
      card.append(video);
    } else if (src) {
      const image = element('img');
      image.alt = name;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.addEventListener('load', () => card.classList.add('is-loaded'), { once: true });
      image.src = src;
      card.append(image);
      if (pointerMotion) enableImagePointerMotion(card);
    }
    if (!visibleCaption) return card;
    const figure = element('figure', 'temu-case__reference');
    figure.append(card, element('figcaption', '', visibleCaption));
    return figure;
  }

  function enableImagePointerMotion(card) {
    card.classList.add('temu-case__image--pointer-motion');
    const motionAllowed = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !motionAllowed.matches) return;
      const { left, top, width, height } = card.getBoundingClientRect();
      card.style.setProperty('--temu-pointer-x', `${(event.clientX - left - width / 2) / width * 2}%`);
      card.style.setProperty('--temu-pointer-y', `${(event.clientY - top - height / 2) / height * 2}%`);
      card.classList.add('is-pointer-active');
    });
    const reset = () => card.classList.remove('is-pointer-active');
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    motionAllowed.addEventListener('change', reset);
  }

  function imageGrid(images, columns, { showLabels, pointerMotion } = {}) {
    const grid = element('div', 'hot-grid temu-case__references');
    grid.style.setProperty('--temu-reference-tracks', 'repeat('+columns+',minmax(0,1fr))');
    grid.append(...images.map(image => imageCard({ ...image, pointerMotion }, showLabels)));
    return grid;
  }

  function colorPalette(colors) {
    const list = element('ul', 'temu-case__palette');
    list.setAttribute('aria-label', 'Banner 色卡');
    for (const { name, hex, use } of colors) {
      const card = element('li', 'temu-case__swatch');
      const sample = element('div', 'temu-case__swatch-sample');
      sample.style.setProperty('--swatch-color', hex);
      const label = element('div', 'temu-case__swatch-label');
      label.append(element('strong', '', name), element('code', '', hex));
      card.append(sample, label, element('p', '', use));
      list.append(card);
    }
    return list;
  }

  function researchRail(gallery) {
    const rail = element('div', 'temu-case__rail');
    gallery.classList.add('temu-case__rail-track');
    gallery.tabIndex = 0;
    gallery.setAttribute('role', 'region');
    gallery.setAttribute('aria-label', '本土调研配图');
    const cards = [...gallery.children];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let activeIndex = 0;
    let autoplay = null;

    function cardCenter(card) {
      return card.offsetLeft + card.offsetWidth / 2;
    }

    function updateActiveCard() {
      const center = gallery.scrollLeft + gallery.clientWidth / 2;
      let nearest = 0;
      for (let i = 1; i < cards.length; i++) {
        if (Math.abs(cardCenter(cards[i]) - center) < Math.abs(cardCenter(cards[nearest]) - center)) nearest = i;
      }
      cards[activeIndex].removeAttribute('aria-current');
      activeIndex = nearest;
      cards[activeIndex].setAttribute('aria-current', 'true');
    }

    function scrollToCard(index) {
      gallery.scrollTo({ left: cardCenter(cards[index]) - gallery.clientWidth / 2 });
    }

    let drag = null;
    let suppressClick = false;

    gallery.addEventListener('dragstart', event => event.preventDefault());
    gallery.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, left: gallery.scrollLeft, index: activeIndex };
    });
    gallery.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId || !(event.buttons & 1)) return;
      const distance = event.clientX - drag.x;
      if (!suppressClick) {
        if (Math.abs(distance) < 6) return;
        suppressClick = true;
        gallery.setPointerCapture(event.pointerId);
        gallery.classList.add('is-dragging');
      }
      gallery.scrollLeft = drag.left - distance;
    });
    function finishDrag(event) {
      if (drag?.id !== event.pointerId) return;
      const { index, x } = drag;
      drag = null;
      if (!suppressClick) return;
      const distance = event.clientX - x;
      const next = event.type === 'pointerup' && Math.abs(distance) >= 24
        ? index - Math.sign(distance)
        : index;
      gallery.classList.remove('is-dragging');
      scrollToCard(Math.max(0, Math.min(cards.length - 1, next)));
    }
    gallery.addEventListener('pointerup', finishDrag);
    gallery.addEventListener('pointercancel', finishDrag);
    gallery.addEventListener('lostpointercapture', finishDrag);
    gallery.addEventListener('click', event => {
      if (suppressClick && event.pointerType === 'mouse') {
        suppressClick = false;
        return;
      }
      const index = cards.indexOf(event.target.closest('figure'));
      if (index !== -1 && index !== activeIndex) scrollToCard(index);
    });
    gallery.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = activeIndex + (event.key === 'ArrowRight' ? 1 : -1);
      scrollToCard(Math.max(0, Math.min(cards.length - 1, next)));
    });

    gallery.addEventListener('scroll', updateActiveCard, { passive: true });
    new ResizeObserver(updateActiveCard).observe(gallery);
    rail.addEventListener('pointerenter', () => {
      gallery.scrollTo({ left: gallery.scrollLeft, behavior: 'instant' });
    });
    new IntersectionObserver(([entry]) => {
      clearInterval(autoplay);
      if (!entry.isIntersecting) return;
      autoplay = setInterval(() => {
        if (reducedMotion.matches || document.hidden || rail.matches(':hover, :focus-within')) return;
        const nextIndex = (activeIndex + 1) % cards.length;
        scrollToCard(nextIndex);
      }, 2300);
    }, { threshold: .25 }).observe(rail);
    rail.append(gallery);
    return rail;
  }

  function renderCase(caseStudy, caseSections, idPrefix) {
    const study = element('div', 'temu-case__study');
    for (const [index, { title, key, label, subtitle, body, centeredImage, sideImage, palette, wideReferences, references, referenceColumns = 2, referenceLabels, pointerMotion }] of caseSections.entries()) {
      const section = element('section', `hot-section temu-case__section temu-case__section--${key}`);
      section.id = `${idPrefix}-${key}`;
      const indexText = String(index + 1).padStart(2, '0') + ' / ' + label;
      if (centeredImage) {
        section.setAttribute('aria-label', title);
        section.append(element('p', 'hot-section__index', indexText), imageCard(centeredImage));
        study.append(section);
        continue;
      }
      const heading = element('div', 'hot-section__heading');
      const titleNode = element('h2');
      titleNode.id = `${section.id}-title`;
      section.setAttribute('aria-labelledby', titleNode.id);
      titleNode.append(element('span', '', subtitle), title);
      heading.append(
        element('p', 'hot-section__index', indexText),
        titleNode,
      );
      const copy = element('div', 'temu-case__copy');
      copy.append(heading, element('p', 'temu-case__description', body));
      section.append(copy);
      const gallery = references && imageGrid(references, referenceColumns, {
        showLabels: referenceLabels,
        pointerMotion,
      });
      if (sideImage) {
        section.append(imageCard(sideImage));
      } else if (palette) {
        section.append(colorPalette(palette));
      } else if (key === 'research') {
        section.append(researchRail(gallery));
      } else if (wideReferences) {
        const galleries = element('div', 'temu-case__galleries');
        galleries.append(imageGrid(wideReferences, 2, { pointerMotion }), gallery);
        section.append(galleries);
      } else if (gallery) {
        section.append(gallery);
      }
      study.append(section);
    }
    caseStudy.append(study);
  }

  const caseStudy = document.querySelector('#temu-case');
  const secondCaseSections = structuredClone(sections);
  secondCaseSections[0].label = 'CASE 02';
  secondCaseSections[0].title = '设计案例2';
  secondCaseSections[0].body = '我为 Temu 日本市场设计了一张购物车提醒 Banner，提示正在浏览商品的用户，已加购的商品库存不多，可以返回购物车查看。\n\n我选用烤红薯作为主视觉，用温暖的插画吸引注意，再以醒目的红色标题突出「库存不多」，并在下方放置「前往购物车」按钮。用户扫一眼就能知道为什么收到提醒，以及下一步可以做什么。';
  secondCaseSections[0].sideImage.videoSrc = './temu创意设计素材/12月3日.mp4';
  const secondResearch = secondCaseSections.find(section => section.key === 'research');
  secondResearch.body = '为这张面向日本市场的库存提醒 Banner 寻找视觉方向时，我从当地的秋季饮食、风景和人文场景入手，也收集了常见的动物形象，探索不同的插画题材。最终，我选用烤红薯作为主视觉，用紫色外皮和金黄内馅带出秋日氛围。同时，我参考了日本海报的标题排版与拼贴素材的构图，思考如何让插画吸引视线，也让「库存不多」在小尺寸里一眼可见。';
  secondResearch.references = [
    {
      name: '文化素材 D',
      size: [1920, 1080],
      ratio: [16, 9],
      caption: '从红叶、烤红薯与和服场景中寻找秋季色彩与题材，最终以烤红薯作为插画主体',
      src: './temu创意设计素材/文化素材D.png',
    },
    {
      name: '文化素材 E',
      size: [1920, 1080],
      ratio: [16, 9],
      caption: '观察猫、柴犬等动物的姿态与表情，探索有亲和力的角色方向',
      src: './temu创意设计素材/文化素材E.png',
    },
    {
      name: '文化素材 F',
      size: [800, 450],
      ratio: [16, 9],
      caption: '参考海报的醒目标题与留白，探索如何在有限版面里突出库存提醒',
      src: './temu创意设计素材/文化素材F.png',
    },
    {
      name: '当地竞品 G',
      size: [800, 450],
      ratio: [16, 9],
      caption: '观察不同素材如何通过裁切、叠放和大小对比形成视觉焦点，为 Banner 构图提供参考',
      src: './temu创意设计素材/当地竞品G.png',
    },
  ];
  const secondDevelopment = secondCaseSections.find(section => section.key === 'development');
  secondDevelopment.body = '确定猫咪和烤红薯作为插画元素后，我分别收集了实物照片和风格参考。猫咪照片从背面拍摄，省去五官的干扰，便于比较耳朵、背部和尾巴的轮廓，找出即使简化也能让人认出猫咪的特征。烤红薯照片则清楚展示了外皮裂开的形态，以及紫红外皮与金黄内里的对比，为插画的造型和秋日配色提供参考。下方三张插画分别让我看到，视角、色彩和表情如何改变角色给人的感觉，也帮助我判断哪些细节值得保留在小尺寸的 Banner 里。';
  secondDevelopment.wideReferences = [
    {
      name: '横版图片 C',
      size: [1200, 375],
      ratio: [16, 5],
      caption: '选用并排的背影照，便于比较不同猫咪的坐姿、耳形与尾巴轮廓',
      src: './temu创意设计素材/横版图片C.png',
    },
    {
      name: '横版图片 D',
      size: [1200, 375],
      ratio: [16, 5],
      caption: '选用露出内馅的烤红薯照片，参考外皮裂开的形态和紫红、金黄的自然对比',
      src: './temu创意设计素材/横版图片D.png',
    },
  ];
  secondDevelopment.references = [
    {
      name: '参考元素 4',
      size: [800, 800],
      ratio: [1, 1],
      caption: '参考仰视特写如何突出鼻子与胡须，以及短线笔触如何表现毛发',
      src: './temu创意设计素材/参考元素4.png',
    },
    {
      name: '秋日枫叶与富士山插画',
      size: [1080, 1067],
      ratio: [1, 1],
      caption: '参考日本暖红枫叶与秋季的配色，为设计创作寻找色彩灵感',
      src: './temu创意设计素材/视觉推演-富士山.png',
    },
    {
      name: '参考元素 6',
      size: [800, 800],
      ratio: [1, 1],
      caption: '参考睁大双眼和张嘴的表情，观察夸张的五官如何在一眼之间传达惊讶感',
      src: './temu创意设计素材/参考元素6.png',
    },
  ];
  const secondIllustration = secondCaseSections.find(section => section.key === 'illustration');
  secondIllustration.body = '确定「猫咪 × 烤红薯」的方向后，我画了四版手稿，尝试通过姿态、比例和遮挡关系，让猫咪与红薯产生互动。前两版让猫咪抱住红薯，或从红薯裂开的外皮里探出头。后两版放大红薯，让猫咪从侧面抱住它，或从背后探出来。四版都将库存提醒放在上方、购物车入口放在下方，便于比较插画在同一版式里的表现。';
  secondIllustration.references = [
    '让猫咪坐着捧住红薯，同时保留完整的坐姿和尾巴轮廓',
    '把红薯裂开的外皮当作藏身处，只露出猫咪的脸和前爪',
    '让金黄色的切面占据更多画面，猫咪从侧面抱住红薯，用体积反差突出主体',
    '把红薯推到前景，仅让猫咪的脸和翘起的尾巴从边缘露出，增加画面的俏皮感',
  ].map((caption, index) => ({
    name: `手稿 ${index + 1}`,
    size: [800, 800],
    ratio: [1, 1],
    caption,
    src: `./temu创意设计素材/案例02-手稿${index + 1}.png`,
  }));
  const secondColor = secondCaseSections.find(section => section.key === 'color');
  secondColor.body = '我从日本秋季的烤红薯中提取紫红与金黄，用在插画的外皮和内里，让食物本身带出季节感。版面以暖奶油色铺底，用对比鲜明的莓红色突出「库存不多」，再以烤橙色标出购物车入口。用户扫过 Banner 时，能先读到提醒，再找到下一步操作。';
  secondColor.palette = [
    { name: '暖奶油色', hex: '#FFF7E0', use: '铺满背景，衬托标题与烤红薯插画。' },
    { name: '莓红色', hex: '#CC2E55', use: '用于库存提示主标题，突出活动信息。' },
    { name: '薯皮紫红', hex: '#AF4C7C', use: '取自红薯外皮，保留插画的色彩特征。' },
    { name: '薯肉金黄', hex: '#F4D365', use: '表现烤红薯掰开后的金黄内里。' },
    { name: '烤橙色', hex: '#D6622D', use: '用于购物车按钮，突出操作入口。' },
  ];
  const secondMotion = secondCaseSections.find(section => section.key === 'motion');
  secondMotion.body = '我用烤红薯「从完整到被咬掉」的变化，把「库存不多」变成一个直观的小情节。开场先展示插着购物车小旗的烤红薯，让用户认出这是一条购物车相关的提醒。接着，红薯出现缺口，感叹号同步提示库存变化。最后，猫咪从红薯背后探出头，用惊讶的表情为提醒收尾。';
  secondMotion.references = [
    '开场',
    '信息出现',
    '定格',
  ].map(name => ({
    name,
    size: [800, 800],
    ratio: [1, 1],
    src: `./temu创意设计素材/${name}2.png`,
  }));
  secondCaseSections.find(section => section.key === 'final').centeredImage = {
    name: '烤红薯促销横幅成品',
    size: [900, 990],
    ratio: [10, 11],
    src: './temu创意设计素材/旧作品集 GIF/TEMU/_42-83059627.gif',
  };
  renderCase(caseStudy, sections, 'temu');
  renderCase(caseStudy, secondCaseSections, 'temu-case-2');
  const otherProjects = ':is(#hotProject, #goldProject, #highlightProject, #planetProject, #experimentProject)';
  for (const image of document.querySelectorAll(otherProjects + ' img[src]')) {
    if (image.closest('#hot-track-display, #hot-advantages, .experiment-ui-gallery')) continue;
    const source = image.getAttribute('src');
    if (!/\.(?:png|jpe?g|webp|avif|svg)(?:[?#]|$)/i.test(source)) continue;
    const frame = image.parentElement;
    if (!frame.classList.contains('project-image-motion')) {
      frame.classList.add('project-image-motion');
      enableImagePointerMotion(frame);
    }
    image.classList.add('project-image-motion__asset');
  }
})();
