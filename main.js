const sections = document.querySelectorAll(".section");
const sectBtns = document.querySelectorAll(".controlls");
const sectBtn = document.querySelectorAll(".control");
const allSections = document.querySelector(".main-content");
const iconHome = document.getElementById("fas");
const iconFas = document.getElementById("fasAbout");
const home = document.getElementById("home");
const about = document.getElementById("about");

// iconFas.onclick = function () {
//      about.style.opacity = 1
//      if (about.style.opacity == 1) {
//           about.style.opacity = .1
//      }
// }

// iconHome.onclick = function () {
//   home.style.height = "100vh";
// };

function pageTransition() {
  // click btn active class
  for (let i = 0; i < sectBtn.length; i++) {
    sectBtn[i].addEventListener("click", function () {
      let currentBtn = document.querySelectorAll(".active-btn");
      currentBtn[0].className = currentBtn[0].className.replace(
        "active-btn",
        ""
      );
      this.className += " active-btn";
    });
  }

  // section Active
  allSections.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    if (id) {
      // remove selected from the other btns
      sectBtns.forEach((btn) => {
        btn.classList.remove("active");
      });
      e.target.classList.add("active");

      // hide other sections
      sections.forEach((section) => {
        section.classList.remove("active");
      });
      const element = document.getElementById(id);
      element.classList.add("active");
    }
  });

  // toggle theme
  const themeBtn = document.querySelector(".theme-btn");
  themeBtn.addEventListener("click", () => {
    let element = document.body;
    element.classList.toggle("light-mode");
  });
}

pageTransition();

// let secHome = document.getElementById("about")
// let btnIcon = document.getElementById("fasAbout")

// btnIcon.onclick = function () {
// secHome.style.opacity = 0;
// secHome.style.opacity = 0.1;
// secHome.style.opacity = 0.2;
// secHome.style.opacity = 0.3;
// secHome.style.opacity = 0.4;
// secHome.style.opacity = 0.5;
// secHome.style.opacity = 0.6;
// secHome.style.opacity = 0.7;
// secHome.style.opacity = 0.8;
// secHome.style.opacity = 0.9;
// secHome.style.opacity = 1;
// for (let i = 0; i <= 1; i += .1) {
//      secHome.style.opacity = 0;
//      secHome.style.opacity = i;
//      console.log(8)
// secHome.style.opacity = 0.1;
// secHome.style.opacity = 0.2;
// secHome.style.opacity = 0.3;
// secHome.style.opacity = 0.4;
// secHome.style.opacity = 0.5;
// secHome.style.opacity = 0.6;
// secHome.style.opacity = 0.7;
// secHome.style.opacity = 0.8;
// secHome.style.opacity = 0.9;
// secHome.style.opacity = 1;
// }
// }

// btnIcon.onclick = function () {
// let x = 0;
// secHome.style.opacity = 1
// do {
//      x += 0.1

//      console.log(x)
//      secHome.style.opacity = x;
// } while (x < .9);

// for (let i = 0; i <= 1; i += 100) {
//      secHome.scrollY = i
// }

// }

// btnIcon.onclick = function () {
//      let x = 0;
//      do {

//           secHome.style.opacity = x
//           console.log(x)
//           x += 0.1
//      } while (x < .9);
// }
