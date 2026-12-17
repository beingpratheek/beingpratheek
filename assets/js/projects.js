let currentVideoIndex = 0;

function getProjectVideos() {
  return Array.from(document.querySelectorAll('#project_container video.proj-image-v2'));
}

function playNextVideo() {
  const videos = getProjectVideos();

  while (currentVideoIndex < videos.length) {
    const videoElement = videos[currentVideoIndex];
    if (videoElement) {
      videoElement.play();
      return;
    }
    currentVideoIndex++;
  }
}

function onProjectVideoEnded(video) {
  video.style.display = 'none';
  if (video.nextElementSibling) {
    video.nextElementSibling.style.display = 'block';
  }
  currentVideoIndex++;
  playNextVideo();
}

document.addEventListener('DOMContentLoaded', function () {
  const videos = getProjectVideos();
  videos.forEach((video) => {
    video.addEventListener('ended', function () {
      onProjectVideoEnded(video);
    });
  });
  playNextVideo();
});
