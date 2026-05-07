// ----------------------------
// DEBUG
// ----------------------------
console.log("JS cargado");

// ----------------------------
// Cargar navbar y footer
// ----------------------------
fetch('navbar.html')
  .then(res => res.text())
  .then(html => {
    const navbarContainer = document.getElementById('main-navbar');
    if (navbarContainer) {
      navbarContainer.innerHTML = html;

      const menuToggle = document.getElementById('menu-toggle');
      const navLinks = document.getElementById('nav-links');

      if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
          navLinks.classList.toggle('active');
        });
      }

      document.querySelectorAll('.submenu > a').forEach(link => {
        link.addEventListener('click', e => {
          if (window.innerWidth <= 767) {
            e.preventDefault();

            document.querySelectorAll('.submenu').forEach(sub => {
              if (sub !== link.parentElement) {
                sub.classList.remove('active');
              }
            });

            link.parentElement.classList.toggle('active');
          }
        });
      });
    }
  });

fetch('footer.html')
  .then(res => res.text())
  .then(html => {
    const footerContainer = document.getElementById('main-footer');
    if (footerContainer) {
      footerContainer.innerHTML = html;
    }
  });

// ----------------------------
// BOTÓN SUBIR
// ----------------------------
document.addEventListener('click', e => {
  if (e.target.closest('#scrollTopBtn')) {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
});

// ----------------------------
// GALERÍA Y MODAL (PROTEGIDO)
// ----------------------------
const fullImgBox = document.getElementById("full_img_box");
const img_Element = document.getElementById("img_element");
const rightBtn = document.getElementById("right_btn");
const leftBtn = document.getElementById("left_btn");
const close_img = document.getElementById("close_img");

let listaImg = [];
let indexImg = 0;

if (fullImgBox && img_Element && rightBtn && leftBtn && close_img) {

  const gallery = document.getElementById("gallery");

  if (gallery) {
    fetch("galleries.json")
      .then(res => res.json())
      .then(data => {
        const galleryName = gallery.dataset.gallery;
        const images = data[galleryName];
        const columns = gallery.querySelectorAll(".column");

        images.forEach((img, index) => {
          const image = document.createElement("img");
          image.src = `/multimedia/${galleryName}/${img}`;
          image.classList.add("img");

          listaImg.push(image);

          image.addEventListener("click", () => {
            indexImg = listaImg.indexOf(image);
            img_Element.src = image.src;
            fullImgBox.style.display = "flex";
          });

          columns[index % columns.length].appendChild(image);
        });
      });
  }

  rightBtn.addEventListener("click", () => {
    indexImg = (indexImg + 1) % listaImg.length;
    img_Element.src = listaImg[indexImg].src;
  });

  leftBtn.addEventListener("click", () => {
    indexImg = (indexImg - 1 + listaImg.length) % listaImg.length;
    img_Element.src = listaImg[indexImg].src;
  });

  close_img.addEventListener("click", () => {
    fullImgBox.style.display = "none";
  });

  fullImgBox.addEventListener("click", e => {
    if (e.target === fullImgBox) {
      fullImgBox.style.display = "none";
    }
  });

  document.addEventListener("keydown", e => {
    if (fullImgBox.style.display === "flex") {
      if (e.key === "ArrowLeft") leftBtn.click();
      if (e.key === "ArrowRight") rightBtn.click();
      if (e.key === "Escape") close_img.click();
    }
  });
}

// ----------------------------
// POSTS (VER MÁS / VER MENOS)
// ----------------------------
window.addEventListener("load", () => {

  const botones = document.querySelectorAll(".ver-mas-btn");

  botones.forEach(btn => {

    btn.addEventListener("click", () => {

      const post = btn.closest(".post");
      const content = post.querySelector(".extra-content");
      const fade = post.querySelector(".fade-overlay");

      if (!content) return;

      const abierto = content.classList.contains("show");

      content.classList.toggle("show");
      btn.textContent = abierto ? "Ver más" : "Ver menos";

      if (fade) {
        fade.style.display = abierto ? "block" : "none";
      }

    });

  });

});

