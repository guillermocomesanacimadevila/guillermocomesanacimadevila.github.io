var root = document.documentElement;

// ===== light or dark mode: follows the system until the visitor chooses =====
var themeButton = document.getElementById("theme-button");

function currentTheme() {
  if (root.dataset.theme) {
    return root.dataset.theme;
  }
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function paintThemeIcon() {
  var icon = themeButton.querySelector("i");
  if (currentTheme() === "dark") {
    icon.className = "ri-sun-line";
  } else {
    icon.className = "ri-moon-line";
  }
}

// the dark palette lives under data-theme="dark", so set it when the system is dark
if (!root.dataset.theme && currentTheme() === "dark") {
  root.dataset.theme = "dark";
}
paintThemeIcon();

themeButton.addEventListener("click", function () {
  var next = "dark";
  if (currentTheme() === "dark") {
    next = "light";
  }
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
  paintThemeIcon();
});

// ===== header shadow and scroll-up button =====
var header = document.getElementById("header");
var scrollUp = document.getElementById("scroll-up");

function onScroll() {
  if (window.scrollY >= 80) {
    header.classList.add("scroll-header");
  } else {
    header.classList.remove("scroll-header");
  }
  if (window.scrollY >= 560) {
    scrollUp.classList.add("show-scroll");
  } else {
    scrollUp.classList.remove("show-scroll");
  }
}

// ===== highlight the nav link of the section in view =====
var sections = document.querySelectorAll("section[id]");

function markActiveLink() {
  var y = window.scrollY + 120;
  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    var link = document.querySelector('.nav-link[href="#' + section.id + '"]');
    if (!link) {
      continue;
    }
    if (y >= section.offsetTop && y < section.offsetTop + section.offsetHeight) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  }
}

window.addEventListener("scroll", function () {
  onScroll();
  markActiveLink();
});
onScroll();

// ===== footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== sections fade in as they scroll into view =====
root.classList.add("js");
var blocks = document.querySelectorAll(".section > .container, .section > .grid");
for (var b = 0; b < blocks.length; b++) {
  blocks[b].classList.add("reveal");
}
if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(function (entries) {
    for (var e = 0; e < entries.length; e++) {
      if (entries[e].isIntersecting) {
        entries[e].target.classList.add("shown");
        observer.unobserve(entries[e].target);
      }
    }
  }, { threshold: 0.1 });
  for (var k = 0; k < blocks.length; k++) {
    observer.observe(blocks[k]);
  }
} else {
  for (var m = 0; m < blocks.length; m++) {
    blocks[m].classList.add("shown");
  }
}
