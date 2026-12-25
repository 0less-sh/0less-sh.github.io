/* 0less — small progressive enhancements. Everything on the page works without JS. */
(() => {
  document.documentElement.classList.add("js");

  /* ---------- Spend meter: MORE -> ZERO -> LESS ---------- */
  const meter = document.querySelector("[data-meter]");
  if (meter) {
    const input = meter.querySelector("#spend");
    const word = meter.querySelector("[data-meter-word]");
    const desc = meter.querySelector("[data-meter-desc]");
    const output = meter.querySelector("[data-meter-output]");
    const stops = Array.from(meter.querySelectorAll("[data-meter-stop]"));
    const states = [
      {
        word: "More",
        out: "Spend: more",
        desc: "More setup, more boilerplate, more moving parts to build and maintain.",
        speak: "More cost",
      },
      {
        word: "Zero",
        out: "Spend: zero",
        desc: "No extra layers. Plain objects, plain data, nothing in the way.",
        speak: "Zero cost",
      },
      {
        word: "Less",
        out: "Spend: less",
        desc: "The cheapest part is the part you never build. Reuse what already runs.",
        speak: "Zero or less",
      },
    ];

    const apply = (raw, animate) => {
      const value = Math.max(0, Math.min(2, Number(raw) || 0));
      const state = states[value];

      meter.style.setProperty("--pos", String(value));

      if (word.textContent !== state.word) {
        word.textContent = state.word;
        if (animate) {
          word.classList.remove("is-swap");
          void word.offsetWidth;
          word.classList.add("is-swap");
        }
      }

      desc.textContent = state.desc;
      output.textContent = state.out;
      input.setAttribute("aria-valuetext", state.speak);

      stops.forEach((stop) => {
        stop.classList.toggle("is-active", Number(stop.dataset.meterStop) === value);
      });
    };

    apply(input.value, false);
    input.addEventListener("input", () => apply(input.value, true));

    stops.forEach((stop) => {
      stop.addEventListener("click", () => {
        input.value = stop.dataset.meterStop;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- Header state + current section in the nav ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const navLinks = new Map(
    Array.from(document.querySelectorAll("[data-nav]")).map((link) => [link.dataset.nav, link])
  );

  if (navLinks.size && "IntersectionObserver" in window) {
    const setCurrent = (id) => {
      navLinks.forEach((link, key) => {
        const current = key === id;
        link.classList.toggle("is-current", current);
        if (current) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    ["work", "manifesto"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    // Once the reader scrolls back above Work, clear the highlight.
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < window.innerHeight * 0.55) setCurrent(null);
      },
      { passive: true }
    );
  }
})();
