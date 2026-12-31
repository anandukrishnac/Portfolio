/* =========================================================================
   ANANDU KRISHNA C — PORTFOLIO INTERACTIONS
   Live IST clock, cycling focus label, scroll reveals, SVG timeline progress,
   adaptive floating navbar, copy-to-clipboard, and case study modal.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------------------------------------
     0. Mount WebGL2 LightRays Background
     ----------------------------------------------------------------------- */
  if (typeof window.mountLightRays === "function") {
    window.mountLightRays(document.getElementById("lightRaysBg"), {
      raysOrigin: "top-center",
      raysColor: "#ffffff",
      raysSpeed: 1,
      lightSpread: 0.5,
      rayLength: 3,
      glow: 0.6,
      haze: 0.25,
      followMouse: true,
      mouseInfluence: 0.1,
      cursorShadow: true,
      clickPulse: true,
      intro: true,
    });
  }

  /* -----------------------------------------------------------------------
     0b. Mount WebGL2 CircularGallery for About Me Capabilities (#01–#12)
     ----------------------------------------------------------------------- */
  const galleryContainer = document.getElementById("stackCircularGallery");
  if (galleryContainer && typeof window.mountCircularGallery === "function" && typeof window.createSkillCardDataUrl === "function") {
    const skillCards = [
      {
        index: "#01",
        category: "SPREADSHEETS",
        title: "Advanced Excel",
        detail: "VLOOKUP / XLOOKUP / INDEX-MATCH",
        description: "Lookups, formulas, data cleaning, and dynamic spreadsheet modeling for business reporting.",
        motif: "grid",
      },
      {
        index: "#02",
        category: "REPORTING",
        title: "Pivot Tables & Charts",
        detail: "Slicers / Interactive Views",
        description: "Interactive Excel dashboards combining Pivot Tables, slicers, and charts for multi-dimensional analysis.",
        motif: "bars",
      },
      {
        index: "#03",
        category: "DATABASE",
        title: "PostgreSQL",
        detail: "Joins / CTEs / Window Functions",
        description: "Relational querying across normalized tables using JOINs, GROUP BY, HAVING, CTEs, subqueries, and window functions.",
        motif: "sql",
      },
      {
        index: "#04",
        category: "DATABASE",
        title: "MySQL",
        detail: "Subqueries / Aggregates / Filtering",
        description: "Structured SQL querying, data filtering, cleaning, and aggregate reporting for relational datasets.",
        motif: "sql",
      },
      {
        index: "#05",
        category: "PROGRAMMING",
        title: "Python",
        detail: "Pandas / NumPy",
        description: "Data cleaning, transformation, and numerical analysis using Pandas DataFrames and NumPy arrays.",
        motif: "scatter",
      },
      {
        index: "#06",
        category: "VISUALIZATION",
        title: "Matplotlib & Seaborn",
        detail: "Statistical Charts / EDA Plots",
        description: "Exploratory data visualization highlighting distributions, correlations, and business trends clearly.",
        motif: "curve",
      },
      {
        index: "#07",
        category: "INTERACTIVE VIZ",
        title: "Plotly",
        detail: "Dynamic Charts / Exploration",
        description: "Interactive, hover-enabled charts designed for deeper exploratory data analysis and storytelling.",
        motif: "wave",
      },
      {
        index: "#08",
        category: "BI PLATFORM",
        title: "Power BI",
        detail: "Interactive Dashboards / Visuals",
        description: "End-to-end interactive business intelligence dashboards with filters, drill-downs, and executive KPI views.",
        motif: "rings",
      },
      {
        index: "#09",
        category: "DATA PREP",
        title: "Power Query",
        detail: "Data Cleaning / Transformation",
        description: "Repeatable ETL steps for cleaning, shaping, and transforming raw datasets into analysis-ready tables.",
        motif: "pipeline",
      },
      {
        index: "#10",
        category: "MODELING",
        title: "DAX & Data Modeling",
        detail: "Calculated KPIs / Star Schema",
        description: "Calculated measures and relational data models driving accurate KPIs such as attendance, absence, and revenue.",
        motif: "rings",
      },
      {
        index: "#11",
        category: "ANALYSIS",
        title: "EDA & Trend Analysis",
        detail: "Pattern Discovery / Insights",
        description: "Systematic exploratory data analysis to uncover seasonal trends, customer patterns, and anomalies.",
        motif: "curve",
      },
      {
        index: "#12",
        category: "DECISION SUPPORT",
        title: "KPI Analysis",
        detail: "Metrics / Business Reporting",
        description: "Translating raw operational metrics into clear, actionable insights that support confident business decisions.",
        motif: "bars",
      },
    ];

    const initGallery = () => {
      const items = skillCards.map((card) => ({
        image: window.createSkillCardDataUrl(card),
        text: `${card.index} ${card.title}`,
        description: card.description,
        alt: `${card.title} — ${card.detail}`,
      }));

      window.mountCircularGallery(galleryContainer, {
        items,
        bend: 3,
        textColor: "#ffffff",
        borderRadius: 0.05,
        font: '500 24px "Inter", sans-serif',
        scrollSpeed: 2,
        scrollEase: 0.05,
        itemSize: 0.96,
        itemAspect: 0.78,
        gap: 0.24,
        wave: 1,
        fadeEdges: 0.12,
        shadow: 0.35,
        showTitles: true,
        snap: true,
        autoScroll: 0.45,
        openOnClick: true,
        intro: true,
      });
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initGallery);
    } else {
      initGallery();
    }
  }

  /* -----------------------------------------------------------------------
     0c. Attach StarBorder to All Project & Experience Cards
     ----------------------------------------------------------------------- */
  if (typeof window.attachStarBorder === "function") {
    document.querySelectorAll(".project-card, .milestone-card").forEach((card, idx) => {
      window.attachStarBorder(card, {
        color: "#ffffff",
        trailColor: "rgba(210, 226, 255, 0.92)",
        duration: 5,
        direction: "clockwise",
        stars: 1,
        trailLength: 0.3,
        thickness: 1,
        radius: 20,
        glow: 0.65,
        hover: "lap",
        sparkle: false,
        clickPulse: true,
        theme: "dark",
        initialPhase: idx * 240,
      });
    });
  }

  /* -----------------------------------------------------------------------
     1. Subtle Cycling Focus Label in Hero
     ----------------------------------------------------------------------- */
  const focusEl = document.getElementById("focusRole");
  const focusRoles = [
    "Data Analyst Trainee",
    "Power BI & DAX Reporting",
    "PostgreSQL & MySQL Analytics",
    "Excel & Python EDA",
  ];
  let roleIdx = 0;
  if (focusEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      focusEl.classList.add("is-switching");
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % focusRoles.length;
        focusEl.textContent = focusRoles[roleIdx];
        focusEl.classList.remove("is-switching");
      }, 340);
    }, 3200);
  }

  /* -----------------------------------------------------------------------
     3. Scroll-Reveal Observer + Guaranteed Scroll Fallback
     ----------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  function checkReveals() {
    const triggerY = window.innerHeight + 60;
    for (let i = revealEls.length - 1; i >= 0; i--) {
      const el = revealEls[i];
      if (el.getBoundingClientRect().top <= triggerY) {
        el.classList.add("is-visible");
        revealEls.splice(i, 1);
      }
    }
  }

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }

  let revealRaf = false;
  window.addEventListener("scroll", () => {
    if (revealRaf) return;
    revealRaf = true;
    requestAnimationFrame(() => {
      checkReveals();
      revealRaf = false;
    });
  }, { passive: true });
  checkReveals();

  /* -----------------------------------------------------------------------
     4. Static ANANDU Brand (Refresh + Scroll Top) + GooeyNav Links
     ----------------------------------------------------------------------- */
  const brandBtn = document.getElementById("brandHomeRefresh");
  brandBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    window.location.replace(window.location.pathname + window.location.search);
  });

  const gooeyEl = document.getElementById("gooeyNavLinks");
  const navSectionIds = ["top", "projects", "profile", "experience", "contact"];
  const trackedSections = navSectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  let manualNavLockUntil = 0;

  const gooeyNav =
    gooeyEl && typeof window.mountGooeyNav === "function"
      ? window.mountGooeyNav(gooeyEl, {
          items: [
            { label: "Home", href: "#top" },
            { label: "Work", href: "#projects" },
            { label: "About", href: "#profile" },
            { label: "Experience", href: "#experience" },
            { label: "Contact", href: "#contact" },
          ],
          initialActiveIndex: 0,
          theme: "dark",
          size: "md",
          frame: false,
          particleCount: 15,
          spread: 56,
          animationTime: 600,
          timeVariance: 300,
          gooeyness: 0.5,
          wobble: 0.5,
          hoverEffect: true,
          onChange: () => {
            manualNavLockUntil = performance.now() + 900;
          },
        })
      : null;

  function updateNavState() {
    if (!gooeyNav || performance.now() < manualNavLockUntil) return;
    const scrollMid = window.scrollY + 120;
    let activeIdx = 0;
    trackedSections.forEach((sec, idx) => {
      if (sec.offsetTop <= scrollMid) {
        activeIdx = idx;
      }
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeIdx = navSectionIds.length - 1;
    }
    gooeyNav.setActive(activeIdx);
  }

  window.addEventListener("scroll", updateNavState, { passive: true });
  updateNavState();

  /* -----------------------------------------------------------------------
     5. Dynamic Curved SVG Timeline Draw & Traveling Node
     ----------------------------------------------------------------------- */
  const timelineWrapper = document.getElementById("timelineWrapper");
  const timelinePath = document.getElementById("timelinePathActive");
  const timelineDot = document.getElementById("timelineDot");

  if (timelineWrapper && timelinePath && timelineDot) {
    const pathLen = timelinePath.getTotalLength();
    timelinePath.style.strokeDasharray = `${pathLen}`;
    timelinePath.style.strokeDashoffset = `${pathLen}`;

    function updateTimeline() {
      const rect = timelineWrapper.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.62;
      const raw = (viewportTrigger - rect.top) / Math.max(rect.height, 1);
      const progress = Math.max(0, Math.min(1, raw));

      timelinePath.style.strokeDashoffset = `${pathLen * (1 - progress)}`;

      const pt = timelinePath.getPointAtLength(pathLen * progress);
      const pctX = (pt.x / 80) * 100;
      const pctY = (pt.y / 860) * 100;
      timelineDot.style.left = `${pctX}%`;
      timelineDot.style.top = `${pctY}%`;
    }

    window.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline, { passive: true });
    updateTimeline();
  }

  /* -----------------------------------------------------------------------
     6. Copy Email to Clipboard
     ----------------------------------------------------------------------- */
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyToast = document.getElementById("copyToast");
  if (copyBtn && copyToast) {
    let toastTimer;
    copyBtn.addEventListener("click", async () => {
      const email = "anandukrishnacnandu@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const helper = document.createElement("textarea");
        helper.value = email;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
      }
      copyToast.classList.add("is-shown");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => copyToast.classList.remove("is-shown"), 2400);
    });
  }

  /* -----------------------------------------------------------------------
     7. Project Case Study Modal (grounded strictly in resume details)
     ----------------------------------------------------------------------- */
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const projectData = {
    sales: {
      eyebrow: "CASE STUDY 01  ·  EXCEL ANALYTICS",
      title: "Sales Analysis Dashboard",
      summary:
        "An interactive Microsoft Excel reporting solution built around 1,000 orders to surface revenue drivers, seasonal sales trends, and customer spending behavior.",
      tags: ["EXCEL", "PIVOT TABLES", "POWER QUERY", "DAX", "CHARTS", "SLICERS"],
      highlights: [
        "Analyzed 1,000 orders to identify revenue, sales trends, and customer spending patterns.",
        "Built an interactive dashboard with Pivot Tables, charts, and slicers to visualize key business metrics.",
        "Evaluated revenue by occasion, category, product, month, and city, identifying top-performing products and cities.",
      ],
      previewTitle: "ANALYSIS DIMENSIONS & DASHBOARD STRUCTURE",
      previewHtml: `
        <div class="modal-dimensions-grid">
          <div class="dim-card"><div class="dim-label">DATASET SCOPE</div><div class="dim-value">1,000 Orders</div></div>
          <div class="dim-card"><div class="dim-label">DIMENSION 01</div><div class="dim-value">Revenue by Occasion</div></div>
          <div class="dim-card"><div class="dim-label">DIMENSION 02</div><div class="dim-value">Category &amp; Product</div></div>
          <div class="dim-card"><div class="dim-label">DIMENSION 03</div><div class="dim-value">Monthly Sales Trend</div></div>
          <div class="dim-card"><div class="dim-label">DIMENSION 04</div><div class="dim-value">City Performance</div></div>
          <div class="dim-card"><div class="dim-label">INTERACTIVITY</div><div class="dim-value">Pivot Tables &amp; Slicers</div></div>
        </div>
        <p class="modal-note">Structural breakdown derived from Anandu Krishna C's resume summary.</p>
      `,
    },
    attendance: {
      eyebrow: "CASE STUDY 02  ·  POWER BI & DAX",
      title: "Employee Attendance Dashboard",
      summary:
        "A workforce analytics dashboard engineered in Power BI using Power Query for ETL and DAX measures to monitor attendance health, punctuality, and working-hour trends.",
      tags: ["POWER BI", "POWER QUERY", "DAX", "DATA MODELING", "KPI TRACKING"],
      highlights: [
        "Cleaned and transformed employee attendance data using Power Query for accurate analysis.",
        "Developed KPI dashboards using DAX to track attendance rate, absence rate, late check-ins, average check-in/check-out times, and work hours.",
        "Created monthly attendance trend charts, Present vs Absent comparisons, and date/status filters to support data-driven decisions.",
      ],
      previewTitle: "TRACKED DAX KPIs & VISUALS",
      previewHtml: `
        <div class="modal-dimensions-grid">
          <div class="dim-card"><div class="dim-label">KPI 01</div><div class="dim-value">Attendance Rate</div></div>
          <div class="dim-card"><div class="dim-label">KPI 02</div><div class="dim-value">Absence Rate</div></div>
          <div class="dim-card"><div class="dim-label">KPI 03</div><div class="dim-value">Late Check-Ins</div></div>
          <div class="dim-card"><div class="dim-label">KPI 04</div><div class="dim-value">Avg Check-In / Out</div></div>
          <div class="dim-card"><div class="dim-label">KPI 05</div><div class="dim-value">Average Work Hours</div></div>
          <div class="dim-card"><div class="dim-label">FILTERS</div><div class="dim-value">Date &amp; Status Slicers</div></div>
        </div>
        <p class="modal-note">KPI schema and dashboard components based strictly on project resume description.</p>
      `,
    },
    bookstore: {
      eyebrow: "CASE STUDY 03  ·  POSTGRESQL ANALYTICS",
      title: "Online Bookstore Data Analysis",
      summary:
        "Relational SQL analysis querying normalized Books, Customers, and Orders tables in PostgreSQL to uncover revenue trends, genre popularity, customer behavior, and stock health.",
      tags: ["POSTGRESQL", "JOINS", "GROUP BY", "HAVING", "SUBQUERIES", "AGGREGATES"],
      highlights: [
        "Queried Books, Customers, and Orders tables using JOINs, GROUP BY, HAVING, aggregate functions, and subqueries.",
        "Evaluated sales revenue, customer purchasing behavior, book popularity, genre-wise sales, and inventory levels.",
        "Applied sorting, filtering, and date-based analysis to extract business insights.",
      ],
      previewTitle: "REPRESENTATIVE POSTGRESQL QUERY PATTERN",
      previewHtml: `
        <pre class="modal-code">-- Genre-wise revenue &amp; order volume (illustrative pattern)
SELECT
  b.genre,
  COUNT(o.order_id)       AS total_orders,
  SUM(o.total_amount)     AS total_revenue
FROM orders o
JOIN books b      ON o.book_id = b.book_id
JOIN customers c  ON o.customer_id = c.customer_id
GROUP BY b.genre
HAVING SUM(o.total_amount) &gt; 0
ORDER BY total_revenue DESC;</pre>
        <p class="modal-note">Illustrative SQL structure demonstrating the JOIN, GROUP BY, HAVING, and aggregate techniques applied to Books, Customers, and Orders.</p>
      `,
    },
  };

  function openModal(key) {
    const data = projectData[key];
    if (!data || !modal || !modalBody) return;
    modalBody.innerHTML = `
      <p class="modal-eyebrow">${data.eyebrow}</p>
      <h2 class="modal-title" id="modalTitle">${data.title}</h2>
      <p class="modal-summary">${data.summary}</p>
      <div class="pill-row">
        ${data.tags.map((tag) => `<span class="tech-pill">${tag}</span>`).join("")}
      </div>
      <p class="modal-section-title">KEY WORK &amp; METHODOLOGY</p>
      <ul class="modal-highlights">
        ${data.highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <p class="modal-section-title">${data.previewTitle}</p>
      <div class="modal-preview-box">${data.previewHtml}</div>
    `;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("is-open")) {
      closeModal();
    }
  });

  /* -----------------------------------------------------------------------
     7b. Send Message Modal (opens pre-filled mailto + Copy Message fallback)
     ----------------------------------------------------------------------- */
  const messageModal = document.getElementById("messageModal");
  const openMessageBtn = document.getElementById("openMessageBtn");
  const messageModalClose = document.getElementById("messageModalClose");
  const messageForm = document.getElementById("contactMessageForm");
  const messageStatus = document.getElementById("messageFormStatus");
  const copyDraftBtn = document.getElementById("copyMessageDraftBtn");

  function openMessageModal() {
    if (!messageModal) return;
    if (messageStatus) messageStatus.textContent = "";
    messageModal.classList.add("is-open");
    messageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("msgName")?.focus();
  }

  function closeMessageModal() {
    if (!messageModal) return;
    messageModal.classList.remove("is-open");
    messageModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function buildDraftText() {
    const name = document.getElementById("msgName")?.value.trim() || "";
    const email = document.getElementById("msgEmail")?.value.trim() || "";
    const subject = document.getElementById("msgSubject")?.value.trim() || (name ? `Portfolio Inquiry from ${name}` : "Portfolio Inquiry");
    const body = document.getElementById("msgBody")?.value.trim() || "";
    const fullBody = [
      body,
      "",
      name || email ? "---" : "",
      name ? `Name: ${name}` : "",
      email ? `Reply-To: ${email}` : "",
    ]
      .filter((line, i, arr) => !(line === "" && i > 0 && arr[i - 1] === ""))
      .join("\n")
      .trim();
    return { name, email, subject, fullBody };
  }

  openMessageBtn?.addEventListener("click", openMessageModal);
  messageModalClose?.addEventListener("click", closeMessageModal);
  messageModal?.addEventListener("click", (e) => {
    if (e.target === messageModal) closeMessageModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && messageModal?.classList.contains("is-open")) {
      closeMessageModal();
    }
  });

  messageForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { subject, fullBody } = buildDraftText();
    const mailtoUrl = `mailto:anandukrishnacnandu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailtoUrl;
    if (messageStatus) {
      messageStatus.textContent = "Opening your email app addressed to anandukrishnacnandu@gmail.com…";
    }
  });

  copyDraftBtn?.addEventListener("click", async () => {
    const { subject, fullBody } = buildDraftText();
    const text = `To: anandukrishnacnandu@gmail.com\nSubject: ${subject}\n\n${fullBody}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    if (messageStatus) {
      messageStatus.textContent = "Message draft copied to clipboard!";
    }
  });

  /* -----------------------------------------------------------------------
     8. Subtle Custom Cursor Follower (Desktop Only)
     ----------------------------------------------------------------------- */
  const cursorDot = document.querySelector(".cursor-dot");
  if (cursorDot && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let moved = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!moved) {
        moved = true;
        curX = mouseX;
        curY = mouseY;
        cursorDot.classList.add("is-visible");
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursorDot.classList.remove("is-visible");
    });
    document.addEventListener("mouseenter", () => {
      if (moved) cursorDot.classList.add("is-visible");
    });

    const interactiveSelector = "a, button, [role='button'], .stack-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.add("is-hovering");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.remove("is-hovering");
      }
    });

    function animateCursor() {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      cursorDot.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }
});
