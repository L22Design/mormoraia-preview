(() => {
  const residence = document.documentElement.hasAttribute("data-residence");
  const rooms = residence ? new Map(Object.entries({
    "classic": {
      "name": "Classic",
      "description": "Traditional Tuscan furnishings give our Classic Rooms their warmth and character. Modern comforts feel quietly at home here, lending each room an understated elegance and an ease that invites you to settle in.",
      "specs": [
        "15 m²",
        "2 people max"
      ],
      "photos": [
        [
          "convent-classic.webp",
          "The Bedside"
        ],
        [
          "a88db.jpg",
          "Garden Bedroom"
        ],
        [
          "e9431.jpg",
          "The Vanity"
        ],
        [
          "4d74d.jpg",
          "Garden Table"
        ]
      ]
    },
    "superior": {
      "name": "Superior",
      "description": "Warm wood, soft light and a window tucked into a stone arch give the Superior room its character. In the bathroom, a round mirror glows above the stone basin.",
      "specs": [
        "21 m²",
        "2 people max"
      ],
      "photos": [
        [
          "120a4.jpg",
          "The Bedside Lamp"
        ],
        [
          "ffe55.jpg",
          "Signature Bathroom"
        ],
        [
          "9fc01.jpg",
          "Stone Basin"
        ],
        [
          "4d74d.jpg",
          "Garden Table"
        ]
      ]
    },
    "garden": {
      "name": "Garden",
      "description": "A quiet room with a garden to linger in. Inside, exposed beams and a deep bath invite you to slow down.",
      "specs": [
        "15 m²",
        "2 people max"
      ],
      "photos": [
        [
          "c9f18.jpg",
          "Signature Bedroom"
        ],
        [
          "6a19b.jpg",
          "Candlelit Bath"
        ],
        [
          "ff6a2.jpg",
          "Exposed Beams"
        ],
        [
          "4d74d.jpg",
          "Garden Table"
        ]
      ]
    },
    "deluxe": {
      "name": "Deluxe",
      "description": "Double doors open onto a bedroom with a timbered ceiling. In the bathroom, twin mirrors reflect the patterned tiles.",
      "specs": [
        "21 m²",
        "2 people max"
      ],
      "photos": [
        [
          "795d1.jpg",
          "Double Doors"
        ],
        [
          "93e9b.jpg",
          "Beamed Bedroom"
        ],
        [
          "24450.jpg",
          "Twin Mirrors"
        ],
        [
          "0102b.jpg",
          "Bedroom in Detail"
        ]
      ]
    },
    "suite": {
      "name": "Suite",
      "description": "Stone arches and timber ceilings frame the Suites. The generous interiors invite a longer pause between mornings on the estate and evenings in San Gimignano.",
      "specs": [
        "15 m²",
        "2 people max"
      ],
      "photos": [
        [
          "6b52c.jpg",
          "The Stone Arch"
        ],
        [
          "2d464.jpg",
          "The Archway"
        ],
        [
          "70648.jpg",
          "The Soaking Tub"
        ],
        [
          "795d1.jpg",
          "Double Doors"
        ]
      ]
    },
    "suite-duplex": {
      "name": "Suite Duplex",
      "description": "Arranged across two floors, the Duplex Suite gives you room to spread out. Stone and wood carry the character of the former convent through both levels.",
      "specs": [
        "21 m²",
        "2 people max"
      ],
      "photos": [
        [
          "93e9b.jpg",
          "Beamed Bedroom"
        ],
        [
          "2d464.jpg",
          "The Archway"
        ],
        [
          "11e1a.jpg",
          "Bath by the Window"
        ]
      ]
    },
    "suite-executive": {
      "name": "Suite Executive",
      "description": "Old stone, exposed beams and contemporary finishes meet in the Executive Suite. The arrangement makes space for slow mornings and long evenings in.",
      "specs": [
        "15 m²",
        "2 people max"
      ],
      "photos": [
        [
          "3543a.jpg",
          "Signature Bedroom"
        ],
        [
          "782a3.jpg",
          "Sofa Corner"
        ],
        [
          "24450.jpg",
          "Twin Mirrors"
        ],
        [
          "70648.jpg",
          "The Soaking Tub"
        ]
      ]
    }
  })) : new Map([
    ['classic', {
      name: 'Classic',
      description: 'Warm Tuscan furnishings and modern comforts make it easy to settle in.',
      photos: ['Signature Bedroom', 'Signature Bathroom', 'The Sitting Room', 'Exposed Beams', 'The Entrance', 'The Vanity'].map(title => ['palagio-rooms/classic.png', title]),
      mobileCaptions: ['Signature Bedroom', 'Signature Bathroom', 'Bedroom', 'The Sitting Room', 'The Vanity', 'The Entrance'],
    }],
    ['superior', {
      name: 'Superior',
      description: 'Quiet interiors take their cues from the stone, light and landscape of the estate.',
      photos: [["120a4.jpg", "The Bedside Lamp"], ["ff6a2.jpg", "Exposed Beams"], ["ffe55.jpg", "Signature Bathroom"], ["9fc01.jpg", "Stone Basin"]],
    }],
    ['garden', {
      name: 'Garden',
      description: 'Traditional Tuscan furnishings bring a quiet warmth to an easy, unhurried stay.',
      photos: [["c9f18.jpg", "Signature Bedroom"], ["4d74d.jpg", "Garden Table"], ["6a19b.jpg", "Candlelit Bath"], ["ff6a2.jpg", "Exposed Beams"]],
    }],
    ['deluxe', {
      name: 'Deluxe',
      description: 'Natural materials and softly lit interiors lend the room an understated warmth.',
      photos: [["795d1.jpg", "Double Doors"], ["70648.jpg", "The Soaking Tub"], ["93e9b.jpg", "Beamed Bedroom"], ["24450.jpg", "Twin Mirrors"], ["0102b.jpg", "Bedroom in Detail"]],
    }],
    ['suite', {
      name: 'Suite',
      description: 'The suite concept pairs warm timber and pale stone with soft, natural light.',
      photos: [["palagio-suite-render.jpg", "Signature Bedroom"], ["palagio-suite-bath-render.jpg", "Freestanding Bath"]],
    }],
    ['suite-duplex', {
      name: 'Suite Duplex',
      description: 'The interiors draw on the material palette of Mormoraia, interpreted for a more secluded stay on the estate.',
      photos: [["93e9b.jpg", "Beamed Bedroom"], ["795d1.jpg", "Double Doors"], ["2d464.jpg", "The Archway"], ["11e1a.jpg", "Bath by the Window"]],
    }],
    ['suite-executive', {
      name: 'Suite Executive',
      description: 'Generous, quiet spaces and a warm palette drawn from the surrounding countryside.',
      photos: [["3543a.jpg", "Signature Bedroom"], ["93e9b.jpg", "Beamed Bedroom"], ["782a3.jpg", "Sofa Corner"], ["24450.jpg", "Twin Mirrors"], ["70648.jpg", "The Soaking Tub"]],
    }],
  ]);

  const slug = new URLSearchParams(location.search).get('room');
  const room = rooms.get(slug);
  afterSiteOpening(() => document.documentElement.classList.add('page-entered'));
  if (!room) return;

  const stage = document.querySelector('.room-detail-stage');
  const gallery = document.getElementById('room-photos');
  const template = document.getElementById('room-photo-template');
  const footer = document.querySelector('.site-footer');
  const mobileBooking = document.querySelector('.room-detail-book');
  const description = stage.querySelector('.room-detail-description');

  document.title = `${room.name} | ${residence ? "Historic Residence" : "Il Palagio"} | Mormoraia`;
  const heading = document.getElementById('room-detail-title');
  const crumb = stage.querySelector('.room-detail-breadcrumb');
  const explore = stage.querySelector('.room-detail-explore');
  const wide = matchMedia('(width > 1024px)');
  function placeRoomLinks() {
    const property = residence ? 'Historic Residence' : 'Il Palagio';
    crumb.querySelector('span').textContent = (wide.matches ? '' : 'Back to ') + property;
    if (wide.matches) {
      heading.before(crumb);
      stage.querySelector('.room-detail-hero').append(explore);
    } else {
      stage.prepend(crumb);
      heading.before(explore);
    }
  }
  placeRoomLinks();
  wide.addEventListener('change', placeRoomLinks);
  heading.setAttribute('aria-label',room.name);
  heading.replaceChildren();
  const count = Array.from(room.name.replace(/\s/g,'')).length;
  let position = 0;
  for (const word of room.name.split(' ')) {
    const group = document.createElement('span');
    group.className = 'room-word';
    for (const char of word) {
      const letter = document.createElement('span');
      letter.textContent = char;
      letter.style.setProperty('--drop-delay', (.66 * position++ / Math.max(1,count-1)) + 's');
      group.append(letter);
    }
    if (heading.childNodes.length) heading.append(' ');
    heading.append(group);
  }
  description.textContent = room.description;
  if (residence) {
    document.querySelectorAll('.room-detail-specs li').forEach((item, index) => {
      item.lastChild.textContent = room.specs[index];
    });
    document.querySelector('.room-detail-breadcrumb').hash = 'room-' + (Array.from(rooms.keys()).indexOf(slug) + 1);
  }
  gallery.dataset.room = slug;
  gallery.setAttribute('aria-label', `${room.name} photos`);
  for (const booking of document.querySelectorAll('[data-room-book]')) {
    if (!booking.classList.contains('sticky-booking')) {
      booking.setAttribute('aria-label', `Book ${room.name}`);
    }
  }

  const figures = room.photos.map(([file, caption], index) => {
    const figure = template.content.firstElementChild.cloneNode(true);
    const image = figure.querySelector('.room-detail-photo-image img');
    image.src = `assets/${file}`;
    image.loading = index === 0 ? 'eager' : 'lazy';
    const label = figure.querySelector('.room-photo-caption');
    label.textContent = caption;
    if (room.mobileCaptions && caption !== room.mobileCaptions[index]) {
      const mobile = label.cloneNode(false);
      mobile.textContent = room.mobileCaptions[index];
      mobile.classList.add('caption-mobile');
      label.classList.add('caption-wide');
      label.after(mobile);
    }
    return figure;
  });
  gallery.append(...figures);
  const photoFrames = gallery.querySelectorAll('.room-detail-photo-image');

  for (const part of document.querySelectorAll('.room-detail-explore, .room-detail-specs, .room-detail-gallery')) {
    part.hidden = false;
  }
  stage.classList.add('ready');

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let animationFrame = 0;
  const clamp = value => Math.min(1, Math.max(0, value));

  function paint() {
    animationFrame = 0;
    const viewportHeight = innerHeight;
    const progress = clamp((viewportHeight - gallery.getBoundingClientRect().top) / (viewportHeight * .92));
    stage.style.setProperty('--room-scroll-progress', progress.toFixed(3));
    mobileBooking.hidden = footer.getBoundingClientRect().top < viewportHeight;
    if (!reduceMotion.matches) paintPalagioParallax(photoFrames, viewportHeight);
  }

  function queuePaint() {
    if (!animationFrame) animationFrame = requestAnimationFrame(paint);
  }

  addEventListener('scroll', queuePaint, {passive: true});
  addEventListener('resize', queuePaint);
  addEventListener('pageshow', queuePaint);
  reduceMotion.addEventListener('change', queuePaint);
  queuePaint();
})();
