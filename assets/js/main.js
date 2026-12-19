/* ----- NAVIGATION BAR FUNCTION ----- */
function myMenuFunction(){
  var menuBtn = document.getElementById("myNavMenu");
  if (!menuBtn) return;
  // Only toggle the mobile drawer below the desktop breakpoint
  if (window.matchMedia("(max-width: 900px)").matches) {
    menuBtn.classList.toggle("responsive");
  } else {
    menuBtn.classList.remove("responsive");
  }
}

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
function headerShadow() {
  const navHeader = document.getElementById("header");
  if (!navHeader) return;
  const scrolled = document.body.scrollTop > 50 || document.documentElement.scrollTop > 50;
  navHeader.classList.toggle("header-scrolled", scrolled);
}

window.addEventListener("scroll", headerShadow, { passive: true });
headerShadow();


/* ----- TYPING EFFECT ----- */
if (document.querySelector(".typedText")) {
  var typingEffect = new Typed(".typedText",{
    strings : ["a Backend Developer", "Building Toward Systems Design."],
    loop : true,
    typeSpeed : 100,
    backSpeed : 80,
    backDelay : 2000
  })
}


/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
/* Fade only: distance 0 avoids leftover translateY transforms that paint over the fixed nav */
const sr = ScrollReveal({
      origin: 'top',
      distance: '0px',
      duration: 800,
      reset: false,
      opacity: 0,
      easing: 'ease-out'
})

function clearRevealTransform(el) {
  if (!el) return;
  el.style.transform = 'none';
  el.style.webkitTransform = 'none';
}

/* -- HOME -- */
sr.reveal('.featured-text-card',{afterReveal: clearRevealTransform})
sr.reveal('.featured-name',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.featured-text-info',{delay: 200, afterReveal: clearRevealTransform})
sr.reveal('.featured-text-btn',{delay: 200, afterReveal: clearRevealTransform})
sr.reveal('.social_icons',{delay: 200, afterReveal: clearRevealTransform})
sr.reveal('.featured-image',{delay: 300, afterReveal: clearRevealTransform})

sr.reveal('.exp-item', {
  interval: 200,
  afterReveal: clearRevealTransform
})


/* -- PROJECT BOX -- */
sr.reveal('.project-box',{
  interval: 200,
  afterReveal: clearRevealTransform
})

/* -- HEADINGS -- */
sr.reveal('.top-header',{
  afterReveal: clearRevealTransform
})

/* ----- ## -- SCROLL REVEAL LEFT_RIGHT ANIMATION -- ## ----- */

sr.reveal('.contact-info',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.about_image',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.about-info',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.skills-box',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.form-control',{delay: 100, afterReveal: clearRevealTransform})


// Download CV - opens the resume in an in-page preview

var CV_PDF_URL = "assets/docs/Pratheek-Bedre-Resume.pdf";
var CV_PDF_NAME = "Pratheek-Bedre-Resume.pdf";
var cvModal = null;
var cvLastFocus = null;

/* The browser's own PDF viewer is only dependable on a wide screen.
   Narrow screens get a plain link instead of an empty box. */
function cvCanEmbed() {
  return window.matchMedia("(min-width: 701px)").matches;
}

function cvBuild() {
  if (cvModal) return cvModal;

  var wrap = document.createElement("div");
  wrap.className = "cv-modal";
  wrap.id = "cvModal";
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-modal", "true");
  wrap.setAttribute("aria-label", "Pratheek Bedre resume preview");

  var backdrop = document.createElement("div");
  backdrop.className = "cv-modal-backdrop";
  backdrop.setAttribute("data-cv-close", "");

  var panel = document.createElement("div");
  panel.className = "cv-modal-panel";

  var head = document.createElement("div");
  head.className = "cv-modal-head";

  var title = document.createElement("span");
  title.className = "cv-modal-title";
  title.innerHTML = '<span class="cv-modal-title-long">Pratheek Bedre - Resume</span>' +
                    '<span class="cv-modal-title-short">Resume</span>';

  var actions = document.createElement("div");
  actions.className = "cv-modal-actions";

  var openTab = document.createElement("a");
  openTab.className = "cv-modal-open-tab";
  openTab.href = CV_PDF_URL;
  openTab.target = "_blank";
  openTab.rel = "noopener";
  openTab.textContent = "Open in a new tab";

  var dl = document.createElement("a");
  dl.className = "cv-modal-download";
  dl.href = CV_PDF_URL;
  dl.setAttribute("download", CV_PDF_NAME);
  dl.innerHTML = 'Download <i class="uil uil-download-alt"></i>';

  var closeBtn = document.createElement("button");
  closeBtn.className = "cv-modal-close";
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close resume preview");
  closeBtn.innerHTML = "&times;";
  closeBtn.addEventListener("click", cvClose);

  actions.appendChild(openTab);
  actions.appendChild(dl);
  actions.appendChild(closeBtn);
  head.appendChild(title);
  head.appendChild(actions);

  var body = document.createElement("div");
  body.className = "cv-modal-body";

  panel.appendChild(head);
  panel.appendChild(body);
  wrap.appendChild(backdrop);
  wrap.appendChild(panel);

  wrap.addEventListener("click", function (e) {
    var target = e.target;
    if (target && target.getAttribute && target.getAttribute("data-cv-close") !== null) {
      cvClose();
    }
  });

  document.body.appendChild(wrap);
  cvModal = wrap;
  return wrap;
}

function cvFallback() {
  var box = document.createElement("div");
  box.className = "cv-modal-fallback";

  var line = document.createElement("p");
  line.textContent = "This browser cannot preview the PDF here.";

  var openLink = document.createElement("a");
  openLink.href = CV_PDF_URL;
  openLink.target = "_blank";
  openLink.rel = "noopener";
  openLink.innerHTML = 'Open the PDF <i class="uil uil-external-link-alt"></i>';

  box.appendChild(line);
  box.appendChild(openLink);
  return box;
}

function cvRenderBody() {
  if (!cvModal) return;
  var body = cvModal.querySelector(".cv-modal-body");
  if (!body) return;
  body.innerHTML = "";

  if (cvCanEmbed()) {
    var frame = document.createElement("iframe");
    frame.src = CV_PDF_URL;
    frame.title = "Pratheek Bedre resume";
    body.appendChild(frame);
  } else {
    body.appendChild(cvFallback());
  }
}

/* If the file is missing from the deploy, do not leave a blank frame. */
function cvCheckFile() {
  if (!window.fetch || !cvCanEmbed()) return;
  fetch(CV_PDF_URL, { method: "HEAD" }).then(function (res) {
    if (!res.ok) {
      var body = cvModal && cvModal.querySelector(".cv-modal-body");
      if (body && cvModal.classList.contains("cv-modal-open")) {
        body.innerHTML = "";
        body.appendChild(cvFallback());
      }
    }
  }).catch(function () {
    /* Leave the frame alone when the check itself cannot run. */
  });
}

function cvKey(e) {
  if (e.key === "Escape" || e.key === "Esc" || e.keyCode === 27) {
    cvClose();
  }
}

function openCV() {
  cvBuild();
  cvRenderBody();
  cvLastFocus = document.activeElement;
  cvModal.classList.add("cv-modal-open");
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", cvKey);
  var closeBtn = cvModal.querySelector(".cv-modal-close");
  if (closeBtn) closeBtn.focus();
  cvCheckFile();
}

function cvClose() {
  if (!cvModal || !cvModal.classList.contains("cv-modal-open")) return;
  cvModal.classList.remove("cv-modal-open");
  document.body.style.overflow = "";
  document.removeEventListener("keydown", cvKey);
  var body = cvModal.querySelector(".cv-modal-body");
  if (body) body.innerHTML = "";
  if (cvLastFocus && cvLastFocus.focus) cvLastFocus.focus();
}

window.addEventListener("resize", function () {
  if (!cvModal || !cvModal.classList.contains("cv-modal-open")) return;
  var hasFrame = !!cvModal.querySelector(".cv-modal-body iframe");
  if (cvCanEmbed() !== hasFrame) cvRenderBody();
});

function downloadCV() {
  openCV();
}
