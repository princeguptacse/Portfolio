(() => {
  const THEME_KEY = "portfolio-theme";
  const body = document.body;
  const themeBtn = document.getElementById("theme-btn");
  const menuBtn = document.getElementById("menu-btn");
  const navList = document.getElementById("nav-list");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  function applyTheme(theme) {
    const isDark = theme === "dark";
    body.classList.toggle("dark", isDark);
    if (themeBtn) {
      themeBtn.textContent = isDark ? "Light" : "Dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = body.classList.contains("dark") ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  if (menuBtn && navList) {
    menuBtn.addEventListener("click", () => {
      const open = navList.classList.toggle("show");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let currentId = sections[0] ? sections[0].id : "";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollY) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", matches);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const more = card ? card.querySelector(".more") : null;
      if (!more) return;
      const expanded = more.classList.toggle("open");
      btn.textContent = expanded ? "Hide Details" : "View Details";
      btn.setAttribute("aria-expanded", String(expanded));
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const nameErr = document.getElementById("name-error");
    const emailErr = document.getElementById("email-error");
    const messageErr = document.getElementById("message-error");
    const successEl = document.getElementById("success");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      nameErr.textContent = "";
      emailErr.textContent = "";
      messageErr.textContent = "";
      successEl.textContent = "";

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        nameErr.textContent = "Please enter at least 2 characters for your name.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailErr.textContent = "Please enter a valid email address.";
        valid = false;
      }
      if (msgVal.length < 10) {
        messageErr.textContent = "Please write a message of at least 10 characters.";
        valid = false;
      }

      if (valid) {
        successEl.textContent = `Thanks, ${nameVal}! Your message has been validated locally—feel free to reach me directly at princeguptauser@gmail.com.`;
        form.reset();
      }
    });
  }
})();
