/* ----- NAVIGATION BAR FUNCTION ----- */
function myMenuFunction(){
  var menuBtn = document.getElementById("myNavMenu");

  if(menuBtn.className === "nav-menu"){
    menuBtn.className += " responsive";
  } else {
    menuBtn.className = "nav-menu";
  }
}

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
window.onscroll = function() {headerShadow()};

function headerShadow() {
  const navHeader =document.getElementById("header");

  if (document.body.scrollTop > 50 || document.documentElement.scrollTop >  50) {

    navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
    navHeader.style.height = "70px";
    navHeader.style.lineHeight = "70px";

  } else {

    navHeader.style.boxShadow = "none";
    navHeader.style.height = "90px";
    navHeader.style.lineHeight = "90px";

  }
}


/* ----- TYPING EFFECT ----- */
if (document.querySelector(".typedText")) {
  var typingEffect = new Typed(".typedText",{
    strings : ["a backend developer, building toward systems design."],
    loop : false,
    typeSpeed : 100,
    backSpeed : 80,
    backDelay : 2000
  })
}


/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
const sr = ScrollReveal({
      origin: 'top',
      distance: '40px',
      duration: 800,
      reset: false     
})

function clearRevealTransform(el) {
  el.style.transform = 'none';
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

/* -- ABOUT INFO & CONTACT INFO -- */
// const srLeft = ScrollReveal({
// origin: 'left',
// distance: '60px',
// duration: 1000,
// reset: false
// })

sr.reveal('.contact-info',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.about_image',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.about-info',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.skills-box',{delay: 100, afterReveal: clearRevealTransform})
sr.reveal('.form-control',{delay: 100, afterReveal: clearRevealTransform})




// Download cv

function downloadCV() {
  link = "https://drive.google.com/file/d/160w8uc2Ulwf_tLmdlcAc5eklWuMwnH-W/view?usp=sharing"
  window.open(link, '_blank')
}