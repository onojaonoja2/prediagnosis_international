const openVideoButton = document.querySelector('[data-open-video]');
const videoDialog = document.querySelector('#how-it-works-dialog');
const closeVideoButton = videoDialog.querySelector('[data-close-video]');
const video = videoDialog.querySelector('video');

openVideoButton.addEventListener('click', () => {
  videoDialog.showModal();
});

closeVideoButton.addEventListener('click', () => {
  videoDialog.close();
});

videoDialog.addEventListener('click', (event) => {
  if (event.target === videoDialog) {
    videoDialog.close();
  }
});

videoDialog.addEventListener('close', () => {
  video.pause();
  video.currentTime = 0;
});
