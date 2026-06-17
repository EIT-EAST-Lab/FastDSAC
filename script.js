const header = document.querySelector(".site-header");

function updateHeader() {
  if (window.scrollY > 60) {
    header.classList.add("is-solid");
  } else {
    header.classList.remove("is-solid");
  }
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("mouseenter", () => {
    if (!video.controls && video.paused) {
      video.play().catch(() => {});
    }
  });
});
