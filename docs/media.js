for (const link of document.querySelectorAll('.play-clip')) {
  const video = link.closest('figure').querySelector('video');

  link.addEventListener('click', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    video.play().catch(() => window.location.assign(link.href));
  });
}
