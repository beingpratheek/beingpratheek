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



// Download cv

function downloadCV() {
  link = "https://drive.google.com/file/d/1eOzbNr4Ra7uDnY9XHpsN0PnyrB_4VqfC/view?usp=sharing"
  window.open(link, '_blank')
}
