"use strict";

document.documentElement.classList.add("js-ready");

const CERTIFICATIONS = [
  {
    title: "Pingat Emas Peringkat Antarabangsa (K-InovAT' 26)",
    issuer: "PBL Digital Excellence Award, Karnival K-SEMANIS 2026 (PPD Klang, MBI Selangor & OUM)",
    category: "anugerah",
    level: "Antarabangsa",
    year: "2026"
  },
  {
    title: "Anugerah Emas Kebangsaan Ignite Learning with Engaging Digital Books using iPad",
    issuer: "Kolaborasi Apple Education, KPM, DELIMa & UKM (Buku Cerita Digital 'Surat Dari Masa Depan')",
    category: "anugerah",
    level: "Kebangsaan",
    year: "2026"
  },
  {
    title: "Pingat Perak Pertandingan Inovasi Peringkat Negeri Selangor",
    issuer: "Karnival Inovasi Pendidikan MADANI PPD Kuala Selangor & MBI Selangor (Mulut Ajaib Digital)",
    category: "anugerah",
    level: "Negeri",
    year: "2026"
  },
  {
    title: "Anugerah Ikon Guru Digital, Guru Inovasi Digital & Guru Pembimbing Cemerlang",
    issuer: "Digital Utilisation and Technology Awards (DUTA) PPD Hulu Selangor",
    category: "anugerah",
    level: "Daerah",
    year: "2025 - 2026"
  },
  {
    title: "Top 4 Best Presenter: Designing Purposeful Lesson Design",
    issuer: "Apple Education Malaysia (Institut Aminuddin Baki, Bandar Enstek)",
    category: "apple",
    level: "Kebangsaan",
    year: "2025"
  },
  {
    title: "Apple Learning Coach (ALC)",
    issuer: "Apple Education (termasuk bimbingan jarak jauh Mentee ALC, SK Bukit Rambai, Melaka)",
    category: "apple",
    level: "Antarabangsa",
    year: "2025 - 2026"
  },
  {
    title: "Apple Teacher & App Development with Swift",
    issuer: "Apple Education Learning Center (Pages, Keynote, Reality Composer & Swift Playgrounds)",
    category: "apple",
    level: "Antarabangsa",
    year: "2025"
  },
  {
    title: "Google Certified Educator Level 1 & Level 2",
    issuer: "Google for Education (DELIMa 3.0 & Google Workspace)",
    category: "google-ai",
    level: "Antarabangsa",
    year: "2025 - 2026"
  },
  {
    title: "Google Gemini Certified Educator",
    issuer: "Google for Education (termasuk bimbingan pensijilan rakan guru SJK(C) Choong Chee)",
    category: "google-ai",
    level: "Antarabangsa",
    year: "2026"
  },
  {
    title: "Mentor AI Comic Craft Challenge (AI Ready ASEAN Hackathon)",
    issuer: "ASEAN Foundation & Program AI Ready ASEAN",
    category: "google-ai",
    level: "Antarabangsa",
    year: "2026"
  },
  {
    title: "MagicSchool AI Certified Educator (Level 1 hingga Level 4 & Image Generator)",
    issuer: "MagicSchool AI for Educators",
    category: "google-ai",
    level: "Antarabangsa",
    year: "2025 - 2026"
  },
  {
    title: "AI Untuk Rakyat (Certified Level 1 & Level 2)",
    issuer: "MyDIGITAL & Kementerian Ekonomi Malaysia",
    category: "google-ai",
    level: "Kebangsaan",
    year: "2025"
  },
  {
    title: "Canva for Education: AI in the Classroom & Teacher Essentials",
    issuer: "Canva Design School",
    category: "canva",
    level: "Antarabangsa",
    year: "2025 - 2026"
  },
  {
    title: "Canva Essentials, Graphic Design 101, Marketing with Canva & Canva for Work",
    issuer: "Canva Design School (6 pensijilan rasmi Canva)",
    category: "canva",
    level: "Antarabangsa",
    year: "2025 - 2026"
  },
  {
    title: "Microsoft Innovative Educator Expert (MIEE / MEEE 2026)",
    issuer: "Microsoft Education Global Program",
    category: "microsoft",
    level: "Antarabangsa",
    year: "2026"
  },
  {
    title: "Microsoft Learn: 48 Lencana & 14 Trofi Pembelajaran Kendiri",
    issuer: "Microsoft Learn Educator Center",
    category: "microsoft",
    level: "Antarabangsa",
    year: "2025 - 2026"
  }
];

const OTHER_VOICES = [
  {
    name: "Pn. Goh Yean Siok",
    role: "Guru Besar, SJK(C) Choong Chee",
    group: "sekolah",
    quote: "Cikgu Puteri merupakan seorang guru inspirasi saya. Daripada Cikgu Puteri saya belajar banyak perkara seperti cara mengajar dan cara memberi inspirasi kepada murid. Tidak kira di mana Cikgu Puteri berada, kita akan nampak inspirasi dan inovasi di situ. Jadi berusahalah, Cikgu Puteri!"
  },
  {
    name: "Pn. Lau Yinfarn",
    role: "Penolong Kanan Pentadbiran (PKP), SJK(C) Choong Chee",
    group: "sekolah",
    quote: "Tahniah kepada Cikgu Puteri atas kecemerlangan dan dedikasi yang ditunjukkan. Cikgu bijak, berkemahiran tinggi dalam ICT dan menghasilkan kerja yang bagus. Keupayaan cikgu menghasilkan video bertaraf world class serta menguasai Bahasa Cina dengan lancar merupakan nilai tambah yang sangat mengagumkan."
  },
  {
    name: "Cikgu Peck Sook Ping",
    role: "Penerima APC 2025, SJK(C) Choong Chee",
    group: "sekolah",
    quote: "Cikgu Puteri merupakan seorang yang cemerlang, berpotensi tinggi, mempunyai aspirasi yang tinggi serta visi yang sangat jelas. Beliau bukan sekadar seorang guru yang mendidik hari ini, tetapi seorang pendidik yang berpotensi untuk membentuk masa depan yang lebih cerah."
  },
  {
    name: "En. Shahrul Riza",
    role: "Pegawai Unit Sumber & Teknologi Pendidikan (USTP), PPD Hulu Selangor",
    group: "ppd",
    quote: "Sepanjang penglibatan dalam pelbagai program pendigitalan pendidikan, Cikgu Puteri menunjukkan komitmen dan semangat yang tinggi untuk meneroka serta berkongsi ilmu AI dan aplikasi digital melalui bengkel serta latihan. Perkongsian yang disampaikan mudah difahami dan praktikal untuk diaplikasikan dalam PdP."
  },
  {
    name: "En. Muhammad Amir bin Abdul Rahim",
    role: "Penolong Pegawai Unit Pemulihan Khas, PPD Hulu Selangor",
    group: "ppd",
    quote: "Cikgu Puteri seorang guru yang sangat suka cabaran, tidak pernah berhenti belajar sesuatu yang baharu serta bermotivasi tinggi untuk melangkah ke arah kecemerlangan. Karakternya sangat resilien, namun amat mudah didekati oleh pembimbing, rakan sejawat mahupun anak muridnya."
  },
  {
    name: "Cikgu Anis",
    role: "Guru Cemerlang Matematik, Daerah Sabak Bernam",
    group: "daerah",
    quote: "Saya mengenali individu bernama Puteri. Cikgu Puteri merupakan seorang guru yang sangat cemerlang yang boleh menjadi contoh dan memberi tambah nilai yang baik untuk PPD Hulu Selangor. Good luck, Cikgu Puteri!"
  },
  {
    name: "Cikgu Yusoff",
    role: "Guru Pemulihan Khas, Daerah Sabak Bernam",
    group: "daerah",
    quote: "Cikgu Puteri terbaik! Teruskan usaha anda dan tambah baik lagi."
  }
];

function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-toggle-label");
  if (!btn || !label) return;

  const saved = localStorage.getItem("bcs-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");

  function applyTheme(mode) {
    const isDark = mode === "dark";
    document.documentElement.setAttribute("data-theme", mode);
    btn.setAttribute("aria-pressed", String(isDark));
    label.textContent = isDark ? "Mod Cerah" : "Mod Gelap";
  }

  applyTheme(initial);

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("bcs-theme", next);
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  function setOpen(open) {
    drawer.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("span").textContent = open ? "Tutup" : "Menu";
  }

  toggle.addEventListener("click", () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initCertifications() {
  const listEl = document.getElementById("cert-list");
  const statusEl = document.getElementById("cert-status");
  const emptyEl = document.getElementById("cert-empty");
  const emptyMsg = document.getElementById("cert-empty-msg");
  const resetBtn = document.getElementById("cert-reset");
  const searchInput = document.getElementById("cert-search");
  const filterBtns = Array.from(document.querySelectorAll("[data-cert-filter]"));

  if (!listEl || !statusEl || !emptyEl || !searchInput) return;

  let activeCategory = "semua";
  let query = "";

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = CERTIFICATIONS.filter((item) => {
      const catMatch = activeCategory === "semua" || item.category === activeCategory;
      const textMatch = !q ||
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q) ||
        item.year.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    listEl.innerHTML = "";

    if (filtered.length === 0) {
      listEl.hidden = true;
      emptyEl.hidden = false;
      emptyMsg.textContent = q
        ? `Tiada rekod sepadan dengan "${query.trim()}". Cuba kata kunci lain atau set semula penapis.`
        : "Tiada rekod dalam kategori ini.";
      statusEl.textContent = "0 rekod dipaparkan daripada " + CERTIFICATIONS.length + " rekod utama.";
      return;
    }

    listEl.hidden = false;
    emptyEl.hidden = true;
    statusEl.textContent = `Memaparkan ${filtered.length} daripada ${CERTIFICATIONS.length} rekod pensijilan dan anugerah utama.`;

    const frag = document.createDocumentFragment();
    filtered.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cert-row";
      row.setAttribute("role", "listitem");

      const title = document.createElement("p");
      title.className = "cert-title";
      title.textContent = item.title;

      const issuer = document.createElement("p");
      issuer.className = "cert-issuer";
      issuer.textContent = item.issuer;

      const meta = document.createElement("div");
      meta.className = "cert-meta";

      const level = document.createElement("span");
      level.className = "cert-level";
      level.textContent = item.level;

      const year = document.createElement("span");
      year.textContent = item.year;

      meta.append(level, year);
      row.append(title, issuer, meta);
      frag.appendChild(row);
    });

    listEl.appendChild(frag);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-cert-filter") || "semua";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  searchInput.addEventListener("input", (event) => {
    query = event.target.value;
    render();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategory = "semua";
      query = "";
      searchInput.value = "";
      filterBtns.forEach((b) => {
        const active = b.getAttribute("data-cert-filter") === "semua";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
      searchInput.focus();
    });
  }

  render();
}

function initTestimonials() {
  const grid = document.getElementById("voice-grid");
  const tabs = Array.from(document.querySelectorAll("[data-voice-filter]"));
  if (!grid || tabs.length === 0) return;

  let activeGroup = "semua";

  function render() {
    const items = OTHER_VOICES.filter((v) => activeGroup === "semua" || v.group === activeGroup);
    grid.innerHTML = "";
    const frag = document.createDocumentFragment();

    items.forEach((v) => {
      const card = document.createElement("article");
      card.className = "voice-card";

      const quote = document.createElement("blockquote");
      quote.textContent = `"${v.quote}"`;

      const author = document.createElement("div");
      author.className = "voice-author";

      const name = document.createElement("strong");
      name.textContent = v.name;

      const role = document.createElement("span");
      role.textContent = v.role;

      author.append(name, role);
      card.append(quote, author);
      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeGroup = tab.getAttribute("data-voice-filter") || "semua";
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      grid.setAttribute("aria-labelledby", tab.id);
      render();
    });
  });

  render();
}

function initLightbox() {
  const dialog = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const closeBtn = document.getElementById("lightbox-close");
  if (!dialog || !img || !title || !closeBtn) return;

  let lastTrigger = null;

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      lastTrigger = trigger;
      img.src = trigger.getAttribute("data-lightbox-src") || "";
      img.alt = trigger.getAttribute("data-lightbox-alt") || "";
      title.textContent = trigger.getAttribute("data-lightbox-title") || "Paparan Gambar";
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      closeBtn.focus();
    });
  });

  function closeLightbox() {
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    if (lastTrigger) lastTrigger.focus();
  }

  closeBtn.addEventListener("click", closeLightbox);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeLightbox();
  });
  dialog.addEventListener("close", () => {
    if (lastTrigger) lastTrigger.focus();
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const copyBtn = document.getElementById("copy-invite-btn");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const nameInput = document.getElementById("sender-name");
  const orgInput = document.getElementById("sender-org");
  const topicInput = document.getElementById("sender-topic");
  const msgInput = document.getElementById("sender-msg");

  const errName = document.getElementById("err-name");
  const errOrg = document.getElementById("err-org");
  const errMsg = document.getElementById("err-msg");

  function setError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = !msg;
  }

  function validate() {
    let firstInvalid = null;
    const nameVal = nameInput.value.trim();
    const orgVal = orgInput.value.trim();
    const msgVal = msgInput.value.trim();

    if (!nameVal) {
      setError(errName, "Sila masukkan nama anda.");
      firstInvalid = firstInvalid || nameInput;
    } else {
      setError(errName, "");
    }

    if (!orgVal) {
      setError(errOrg, "Sila nyatakan sekolah, PPD atau organisasi.");
      firstInvalid = firstInvalid || orgInput;
    } else {
      setError(errOrg, "");
    }

    if (msgVal.length < 10) {
      setError(errMsg, "Sila tulis sekurang-kurangnya 10 aksara mengenai cadangan program atau pertanyaan.");
      firstInvalid = firstInvalid || msgInput;
    } else {
      setError(errMsg, "");
    }

    if (firstInvalid) {
      firstInvalid.focus();
      statusEl.textContent = "Sila lengkapkan ruangan yang bertanda sebelum meneruskan.";
      return null;
    }

    return {
      name: nameVal,
      org: orgVal,
      topic: topicInput.value,
      message: msgVal
    };
  }

  function buildBody(data) {
    return [
      "Assalamualaikum / Salam Sejahtera Cikgu Puteri,",
      "",
      `Nama: ${data.name}`,
      `Organisasi: ${data.org}`,
      `Topik: ${data.topic}`,
      "",
      "Butiran Jemputan / Pertanyaan:",
      data.message,
      "",
      "Terima kasih."
    ].join("\n");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = validate();
    if (!data) return;

    const subject = encodeURIComponent(`[Jemputan / Kolaborasi] ${data.topic} (${data.org})`);
    const body = encodeURIComponent(buildBody(data));
    window.location.href = `mailto:g-80538194@moe-dl.edu.my?subject=${subject}&body=${body}`;
    statusEl.textContent = "Draf e-mel dibuka dalam aplikasi mel anda (g-80538194@moe-dl.edu.my).";
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const data = validate();
      if (!data) return;
      const text = `Kepada: g-80538194@moe-dl.edu.my\nSubjek: [Jemputan / Kolaborasi] ${data.topic} (${data.org})\n\n${buildBody(data)}`;

      try {
        await navigator.clipboard.writeText(text);
        statusEl.textContent = "Teks jemputan disalin ke papan keratan. Anda boleh tampal terus ke e-mel atau WhatsApp.";
      } catch (_err) {
        statusEl.textContent = "Akses papan keratan tidak tersedia di pelayar ini. Gunakan butang Buka Draf E-mel.";
      }
    });
  }
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initCertifications();
  initTestimonials();
  initLightbox();
  initContactForm();
  initScrollReveal();
});
