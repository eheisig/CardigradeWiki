/**
 * Minimal lightbox for .card-img elements.
 * Opens the full-resolution image on click; closes on overlay click or Escape.
 */
document.addEventListener('DOMContentLoaded', () => {
  // --- Build overlay DOM ---
  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Card image viewer');

  const fullImg = document.createElement('img');
  overlay.appendChild(fullImg);
  document.body.appendChild(overlay);

  // --- Open lightbox ---
  function openLightbox(src, alt) {
    fullImg.src = src;
    fullImg.alt = alt || '';
    overlay.classList.add('lb-active');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  // --- Close lightbox ---
  function closeLightbox() {
    overlay.classList.remove('lb-active');
    document.body.style.overflow = '';
  }

  // Attach click handlers to all card thumbnails
  document.querySelectorAll('.card-img').forEach(img => {
    const fullSrc = img.dataset.fullSrc || img.src; // prefer high-res if provided
    img.addEventListener('click', () => openLightbox(fullSrc, img.alt));
  });

  // Close on overlay background click (not on the image itself)
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeLightbox();
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
});
