const burger = document.getElementById("burger");
  const megaMenu = document.getElementById("megaMenu");
  const menuLinks = document.querySelectorAll(".menu-content a");
  const menuImage = document.getElementById("menuImage");

  burger.addEventListener("click", () => {
    megaMenu.classList.toggle("active");
    burger.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
  });

  const images = {
    story: "assets/img/story.jpg",
    location: "assets/img/location.jpg",
    experiences: "assets/img/experience.jpg",
    team: "assets/img/1.jpg"
  };

  menuLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
      const key = link.getAttribute("data-image");
      menuImage.style.opacity = 0;
      setTimeout(() => {
        menuImage.src = images[key];
        menuImage.style.opacity = 1;
      }, 200);
    });
  });

  const heroTitle = document.getElementById("heroTitle");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const maxScroll = 500; // batas grow
    
    let scale = 1 + (scrollY / maxScroll);

    if (scale > 2) scale = 2; // max grow biar ga lebay

    heroTitle.style.transform = `scale(${scale})`;
  });

  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      } else {
        entry.target.classList.remove("active"); 
        // kalau mau sekali saja muncul, hapus baris ini
      }
    });
  }, {
    threshold: 0.2
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });

  const philosophy = document.getElementById("philosophy");
const line1 = document.querySelector(".philo-line-1");
const line2 = document.querySelector(".philo-line-2");

window.addEventListener("scroll", () => {

  const rect = philosophy.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const progress = 1 - (rect.top / windowHeight);

  let scale = 2 - progress;

  if(scale < 1) scale = 1;
  if(scale > 2) scale = 2;

  line1.style.transform = `scale(${scale})`;

  const line1Rect = line1.getBoundingClientRect();
  const line1Center = line1Rect.top + (line1Rect.height / 2);

  if(line1Center <= windowHeight * 0.5){
    line2.classList.add("visible");
  }else{
    line2.classList.remove("visible");
  }

});

const journey = document.querySelector(".journey");
const track = document.querySelector(".journey-track");

function setJourneyHeight(){

const scrollWidth = track.scrollWidth;
const viewportWidth = window.innerWidth;

const scrollDistance = scrollWidth - viewportWidth;

journey.style.height = scrollDistance + window.innerHeight + "px";

}

function horizontalJourney(){

const rect = journey.getBoundingClientRect();

let scroll = -rect.top;

const max = track.scrollWidth - window.innerWidth;

if(scroll < 0) scroll = 0;
if(scroll > max) scroll = max;

track.style.transform = `translateX(-${scroll}px)`;

}

setJourneyHeight();

window.addEventListener("resize", setJourneyHeight);
window.addEventListener("scroll", horizontalJourney);


const cards = document.querySelectorAll(".exp-card")

function revealCards(){

cards.forEach(card => {

const windowHeight = window.innerHeight
const cardTop = card.getBoundingClientRect().top
const revealPoint = 120

if(cardTop < windowHeight - revealPoint){
card.classList.add("active")
}

})

}

window.addEventListener("scroll", revealCards)
revealCards()

const floats = document.querySelectorAll(".float-img");
const gallery = document.querySelector(".floating-gallery");

function animateFloatingGallery(){

  const galleryTop = gallery.offsetTop;
  const scrollY = window.scrollY - galleryTop;

  const trigger = window.innerHeight * 0.85;

  floats.forEach(img => {

    const speed = parseFloat(img.dataset.speed) || 0.1;

    const move = scrollY * speed;

    const parallax = Math.max(-300, Math.min(move, 300));

    const rect = img.getBoundingClientRect();

    if(rect.top < trigger){
      img.classList.add("reveal");
    }

    const rotate = getComputedStyle(img).getPropertyValue("--rotate") || "0deg";

    if(img.classList.contains("reveal")){
      img.style.transform = `translateY(${parallax}px) scale(1) rotate(${rotate})`;
    } else {
      img.style.transform = `translateY(${parallax + 80}px) scale(.95) rotate(${rotate})`;
    }

  });

}

window.addEventListener("scroll", animateFloatingGallery);
window.addEventListener("load", animateFloatingGallery);