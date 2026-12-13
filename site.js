const screenshotDialog = document.querySelector('.screenshot-dialog');

if (typeof screenshotDialog?.showModal === 'function') {
  const imageContainer = screenshotDialog.querySelector('.dialog-image');

  for (const link of document.querySelectorAll('[data-screenshot]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const image = new Image();
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      imageContainer.replaceChildren(image);
      screenshotDialog.showModal();
    });
  }

  screenshotDialog.addEventListener('close', () => {
    if (!screenshotDialog.open) imageContainer.replaceChildren();
  });
}
