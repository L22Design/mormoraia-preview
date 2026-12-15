(() => {
  const page = document.querySelector('.offer-page');
  const intro = page.querySelector('.offer-page-intro');
  const lead = page.querySelector('.offer-lead');
  const leadPhoto = lead.querySelector('.offer-lead-photo');
  const infoCopy = page.querySelector('.offer-info-copy');
  const steps = [...infoCopy.querySelectorAll('.offer-step')];
  const introCopy = intro.querySelector('.offer-intro-copy');
  const introButton = intro.querySelector('.offer-package-button');

  presentHero(page, leadPhoto.querySelector('img').currentSrc);
  revealOppositeTitle(intro.querySelector('.offer-page-title'), intro);
  reveal(intro.querySelector('.offer-page-rule'), 0, 'detail-intro-line', intro);
  reveal(intro.querySelector('.offer-back'), 0, 'detail-intro-part', intro);
  reveal(introCopy, .22, 'detail-intro-part', intro);
  reveal(introButton, .22, 'detail-intro-part', intro);
  reveal(leadPhoto, 0, 'offer-curtain', lead);
  reveal(lead.querySelector('p'), 1.68, 'offer-lead-caption', lead);

  for (const button of infoCopy.querySelectorAll('.offer-step-toggle')) {
    const content = document.getElementById(button.getAttribute('aria-controls'));
    mountDisclosure(button, content, desktopBooking);
  }
  infoCopy.dataset.disclosures = '';

  const cues = steps.flatMap((step, index) => {
    const heading = step.querySelector('.offer-step-title');
    const content = step.querySelector('.offer-step-content');
    return [
      {element:heading, anchor:heading, after:index ? 440 : 0},
      {element:content, anchor:heading, after:480}
    ];
  });
  const infoButton = infoCopy.querySelector('.offer-info-book');
  cues.push({element:infoButton, anchor:infoButton, after:480});
  revealInOrder(cues, 'offer-info-entry');
})();
