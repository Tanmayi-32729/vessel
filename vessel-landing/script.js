(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobile nav ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- hero reveal panel: cursor tracks a CSS mask ---------- */
  const revealPanel = document.getElementById("revealPanel");

  if (revealPanel && !prefersReducedMotion) {
    const setPosition = (clientX, clientY) => {
      const rect = revealPanel.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      revealPanel.style.setProperty("--mx", `${Math.min(100, Math.max(0, x))}%`);
      revealPanel.style.setProperty("--my", `${Math.min(100, Math.max(0, y))}%`);
    };

    revealPanel.addEventListener("pointermove", (e) => {
      setPosition(e.clientX, e.clientY);
    });

    revealPanel.addEventListener("pointerleave", () => {
      revealPanel.style.setProperty("--mx", "50%");
      revealPanel.style.setProperty("--my", "42%");
    });
  }

  /* ---------- scroll-triggered glitch on stat numbers ---------- */
  const statNums = document.querySelectorAll(".stat-num");
  const glitchChars = "!<>-_\\/[]{}—=+*^?#0123456789";

  function runGlitch(el) {
    const finalText = el.dataset.glitch || el.textContent;
    if (prefersReducedMotion) {
      el.textContent = finalText;
      return;
    }
    let frame = 0;
    const totalFrames = 14;
    const interval = setInterval(() => {
      frame++;
      if (frame >= totalFrames) {
        el.textContent = finalText;
        clearInterval(interval);
        return;
      }
      const revealCount = Math.floor((frame / totalFrames) * finalText.length);
      let out = "";
      for (let i = 0; i < finalText.length; i++) {
        if (i < revealCount) {
          out += finalText[i];
        } else if (finalText[i] === " " || finalText[i] === ",") {
          out += finalText[i];
        } else {
          out += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }
      }
      el.textContent = out;
    }, 40);
  }

  if ("IntersectionObserver" in window && statNums.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runGlitch(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    statNums.forEach((el) => observer.observe(el));
  }

  /* ---------- terminal access form (front-end only demo) ---------- */
  const accessForm = document.getElementById("accessForm");
  const terminalResponse = document.getElementById("terminalResponse");

  if (accessForm && terminalResponse) {
    accessForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("txid");
      const value = input ? input.value.trim() : "";
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      if (!isValid) {
        terminalResponse.style.color = "#ff6a3d";
        terminalResponse.textContent = "> TRANSMISSION REJECTED — enter a valid address.";
        return;
      }

      terminalResponse.style.color = "#5fe3a0";
      terminalResponse.textContent = "> TRANSMISSION RECEIVED — a specialist will make contact.";
      accessForm.reset();
    });
  }
})();
