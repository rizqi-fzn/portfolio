document.addEventListener('DOMContentLoaded', () => {
  // ================= DOM ELEMENTS =================
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navbar = document.querySelector('.navbar');
  const links = document.querySelectorAll('.nav-links a');

  // ================= NAVBAR & MOBILE MENU =================
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    hamburger.classList.toggle('toggle'); 
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('toggle');
    });
  });

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ================= DARK MODE =================
  const themeBtn = document.createElement('button');
  themeBtn.className = 'dark-toggle';
  themeBtn.setAttribute('aria-label', 'Toggle Dark Mode'); 
  const currentTheme = localStorage.getItem('theme');
  
  const updateIcon = (isDark) => {
    themeBtn.innerHTML = isDark 
      ? '<i class="fas fa-sun"></i>' 
      : '<i class="fas fa-moon"></i>';
  };

  if (currentTheme === 'dark') {
    document.body.classList.add('dark');
    updateIcon(true);
  } else {
    updateIcon(false);
  }

  document.body.appendChild(themeBtn);

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    
    updateIcon(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // ================= SCROLL REVEAL (INTERSECTION OBSERVER) =================
  const observerOptions = {
    threshold: 0.15, 
    rootMargin: "0px 0px -50px 0px" 
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
       
        observer.unobserve(entry.target); 
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll('.section, .card, .hero h1, .hero p, .skills span');
  
  revealElements.forEach(el => {
    el.classList.add('reveal'); 
    observer.observe(el); 
  });
});

// ================= IMAGE ZOOM =================
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".img-modal-close");

document.querySelectorAll(".zoomable").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
    document.body.style.overflow = "hidden";
  });
});

closeBtn.onclick = () => closeModal();
modal.onclick = (e) => { if (e.target === modal) closeModal(); };

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}
