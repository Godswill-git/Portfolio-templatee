let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
}


let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
            });
        };
    });
    let header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 100);

    menuIcon.classList.remove("bx-x");
    navbar.classList.remove("active");
};
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});     
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Backend Developer', 'Fullstack Developer'],
    typeSpeed: 100,
   backSpeed: 100,
   backDelay: 1000,
   loop: true
});

// Get the button
let mybutton = document.getElementById("scroll-up-btn");
// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}
// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}   
AOS.init();
// Initialize and add the map
function initMap() {
    // The location of Uluru
    const uluru = { lat: -25.344, lng: 131.031 };
    // The map, centered at Uluru
    const map = new google.maps.Map(document.getElementById("map"), {
      zoom: 4,
      center: uluru,
    });
    // The marker, positioned at Uluru
    const marker = new google.maps.Marker({
      position: uluru,
      map: map,
    });
  }
window.initMap = initMap;
// function changeLanguage(lang) {
//     window.location.href = window.location.pathname + '#' + lang;
//     window.location.reload();
// }
// const hash = window.location.hash;
// const lang = hash ? hash.substring(1) : 'en';
// document.getElementById('language-select').value = lang;
// loadLanguage(lang);
// function loadLanguage(lang) {
//     const elements = document.querySelectorAll('[data-i18n]');
//     elements.forEach(el => {
//         const key = el.getAttribute('data-i18n');
//         el.textContent = translations[lang][key] || key;
//     });
// }
// const translations = {
//     en: {
//         home: 'Home',
//         about: 'About',
//         services: 'Services',
//         contact: 'Contact',
//     },
//     es: {
//         home: 'Inicio',
//         about: 'Acerca de',
//         services: 'Servicios',
//         contact: 'Contacto',
//     }
// };
// Add more languages and translations as needed
// document.getElementById('language-select').addEventListener('change', function() {
//     changeLanguage(this.value);
// });
// End of language switcher code
// function changeLanguage(lang) {
//     window.location.href = window.location.pathname + '#' + lang;
//     window.location.reload();
// }
// const hash = window.location.hash;
// const lang = hash ? hash.substring(1) : 'en';
// document.getElementById('language-select').value = lang;
// loadLanguage(lang);
// function loadLanguage(lang) {
//     const elements = document.querySelectorAll('[data-i18n]');
//     elements.forEach(el => {
//         const key = el.getAttribute('data-i18n');
//         el.textContent = translations[lang][key] || key;
//     });
// }        
// const translations = {
//     en: {
//         home: 'Home',
//         about: 'About',
//         services: 'Services',
//         contact: 'Contact',
//     },
//     fr: {
//         home: 'Accueil', 