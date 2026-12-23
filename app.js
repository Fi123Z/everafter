const TEMPLATES = [
  {
    id: "royal-emerald",
    title: "Royal Emerald & Gold",
    category: "Khmer Traditional",
    badge: "KHMER",
    palette: ["#153e32", "#c5a15b", "#f0ecdf"],
    fonts: ["Noto Serif Khmer", "Cinzel"],
    layout: "ornate-formal",
    features: ["Envelope Reveal", "Music", "Ceremony Contract"],
    decoration: "✧",
    sample: {
      en: { groom: "David", bride: "Sophea", date: "November 14, 2027", kicker: "TOGETHER WITH THEIR FAMILIES", intro: "With joyful hearts, we invite you to witness the beginning of our forever.", schedule: [["4:00 PM", "Family blessing"], ["5:30 PM", "Wedding ceremony"]] },
      km: { groom: "ដាវីដ", bride: "សុភា", date: "១៤ វិច្ឆិកា ២០២៧", kicker: "ដោយមានការអញ្ជើញពីក្រុមគ្រួសារទាំងសងខាង", intro: "សូមគោរពអញ្ជើញចូលរួមជាសាក្សីក្នុងថ្ងៃដ៏មានអត្ថន័យរបស់យើងខ្ញុំ។", schedule: [["ម៉ោង ៤:០០", "ពិធីជូនពរ"], ["ម៉ោង ៥:៣០", "ពិធីមង្គលការ"]] }
    }
  },
  {
    id: "angkor-ivory",
    title: "Angkor Ivory Silk",
    category: "Khmer Traditional",
    badge: "KHMER",
    palette: ["#eee8d8", "#aa8f5b", "#9d7657"],
    fonts: ["Noto Serif Khmer", "Cormorant Garamond"],
    layout: "silk-bilingual",
    features: ["Silk Reveal", "Bilingual Timeline", "Lotus Motif"],
    decoration: "❀",
    sample: {
      en: { groom: "David", bride: "Sophea", date: "November 14, 2027", kicker: "WITH THE BLESSING OF OUR FAMILIES", intro: "Please join us for a day of tradition, laughter and a lifetime of love.", schedule: [["3:00 PM", "Traditional ceremony"], ["6:00 PM", "Dinner & celebration"]] },
      km: { groom: "ដាវីដ", bride: "សុភា", date: "១៤ វិច្ឆិកា ២០២៧", kicker: "ដោយមានពរជ័យពីក្រុមគ្រួសារ", intro: "សូមអញ្ជើញចូលរួមអបអរសាទរថ្ងៃដ៏ស្រស់ស្អាតរបស់យើងខ្ញុំ។", schedule: [["ម៉ោង ៣:០០", "ពិធីប្រពៃណី"], ["ម៉ោង ៦:០០", "ពិសាភោជនាហារ"]] }
    }
  },
  {
    id: "crimson-champagne",
    title: "Crimson & Champagne",
    category: "Khmer Traditional",
    badge: "KHMER",
    palette: ["#6d2332", "#d0ad70", "#f0e7dc"],
    fonts: ["Battambang", "Cinzel"],
    layout: "blessing-ceremony",
    features: ["Monogram Seal", "Family Blessing", "Schedule Cards"],
    decoration: "✦",
    sample: {
      en: { groom: "David", bride: "Sophea", date: "November 14, 2027", kicker: "WITH THE LOVE AND BLESSING OF OUR PARENTS", intro: "Two families, one joyful day. We would be honored by your presence.", schedule: [["8:00 AM", "Blessing ceremony"], ["6:00 PM", "Reception dinner"]] },
      km: { groom: "ដាវីដ", bride: "សុភា", date: "១៤ វិច្ឆិកា ២០២៧", kicker: "ដោយមានពរជ័យពីមាតាបិតា", intro: "គ្រួសារពីរ រួមជាថ្ងៃដ៏រីករាយមួយ។ សូមអញ្ជើញចូលរួមជាមួយយើងខ្ញុំ។", schedule: [["ម៉ោង ៨:០០", "ពិធីសូត្រមន្ត"], ["ម៉ោង ៦:០០", "ពិធីពិសាភោជនាហារ"]] }
    }
  },
  {
    id: "editorial-minimalist",
    title: "Editorial Minimalist",
    category: "International Modern",
    badge: "INTERNATIONAL",
    palette: ["#f5f3ed", "#353731", "#b2aa98"],
    fonts: ["Playfair Display", "Plus Jakarta Sans"],
    layout: "editorial-photo",
    features: ["Full-bleed Portrait", "Clean Timeline", "Minimal RSVP"],
    decoration: "—",
    sample: {
      en: { groom: "David", bride: "Sophea", date: "November 14, 2027", kicker: "THE WEDDING OF", intro: "A new chapter begins. Join us for a day filled with good people, good food and all our love.", schedule: [["4:30 PM", "Ceremony"], ["6:00 PM", "Dinner & dancing"]] },
      km: { groom: "ដាវីដ", bride: "សុភា", date: "១៤ វិច្ឆិកា ២០២៧", kicker: "ពិធីមង្គលការរបស់", intro: "ជំពូកថ្មីចាប់ផ្តើម។ សូមអញ្ជើញចូលរួមក្នុងថ្ងៃដ៏រីករាយរបស់យើងខ្ញុំ។", schedule: [["ម៉ោង ៤:៣០", "ពិធីមង្គលការ"], ["ម៉ោង ៦:០០", "ពិសាភោជនាហារ"]] }
    }
  },
  {
    id: "botanical-garden",
    title: "Botanical Garden",
    category: "International Modern",
    badge: "INTERNATIONAL",
    palette: ["#aeb89f", "#c79283", "#f0eadf"],
    fonts: ["Cormorant Garamond", "Plus Jakarta Sans"],
    layout: "garden-romance",
    features: ["Garden Map", "Dress-code Colors", "Soft Reveal"],
    decoration: "❀",
    sample: {
      en: { groom: "David", bride: "Sophea", date: "November 14, 2027", kicker: "A GARDEN CELEBRATION", intro: "Under open skies and among our favorite people, we promise forever.", schedule: [["3:30 PM", "Garden ceremony"], ["5:00 PM", "Cocktails & dinner"]] },
      km: { groom: "ដាវីដ", bride: "សុភា", date: "១៤ វិច្ឆិកា ២០២៧", kicker: "ពិធីអបអរសាទរក្នុងសួនច្បារ", intro: "ក្រោមមេឃដ៏ស្រស់ស្អាត ជាមួយមនុស្សជាទីស្រឡាញ់ យើងសន្យានឹងស្រឡាញ់គ្នាជារៀងរហូត។", schedule: [["ម៉ោង ៣:៣០", "ពិធីក្នុងសួន"], ["ម៉ោង ៥:០០", "អាហារពេលល្ងាច"]] }
    }
  },
  {
    id: "midnight-gatsby",
    title: "Midnight Gatsby",
    category: "International Modern",
    badge: "INTERNATIONAL",
    palette: ["#202724", "#cfb56e", "#efe4c8"],
    fonts: ["Cinzel", "Cormorant Garamond"],
    layout: "art-deco-night",
    features: ["Curtain Reveal", "Countdown", "Dark RSVP"],
    decoration: "✦",
    sample: {
      en: { groom: "David", bride: "Sophea", date: "November 14, 2027", kicker: "AN EVENING TO REMEMBER", intro: "Join us beneath the stars for champagne, dancing and our next great adventure.", schedule: [["6:30 PM", "The ceremony"], ["8:00 PM", "Dinner & dancing"]] },
      km: { groom: "ដាវីដ", bride: "សុភា", date: "១៤ វិច្ឆិកា ២០២៧", kicker: "រាត្រីដ៏គួរឱ្យចងចាំ", intro: "សូមអញ្ជើញចូលរួមអបអរសាទរ និងរាំកម្សាន្តជាមួយយើងខ្ញុំ។", schedule: [["ម៉ោង ៦:៣០", "ពិធីមង្គលការ"], ["ម៉ោង ៨:០០", "ពិសាភោជនាហារ"]] }
    }
  }
];

const state = { filter: "All", query: "", language: "en", selected: null, preview: null, view: "desktop", opened: false };
const grid = document.querySelector("#templateGrid");
const emptyState = document.querySelector("#emptyState");
const previewDialog = document.querySelector("#previewDialog");
const orderDialog = document.querySelector("#orderDialog");
const languageSelect = document.querySelector("#languageSelect");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function displayedText(template) {
  if (state.language === "km") return template.sample.km;
  if (state.language === "bi") {
    return {
      groom: template.sample.en.groom,
      bride: template.sample.en.bride,
      date: `${template.sample.en.date} · ${template.sample.km.date}`,
      kicker: template.sample.en.kicker,
      intro: `${template.sample.en.intro} ${template.sample.km.intro}`,
      schedule: template.sample.en.schedule.map(([time, event], index) => [
        `${time} · ${template.sample.km.schedule[index][0]}`,
        `${event} · ${template.sample.km.schedule[index][1]}`
      ])
    };
  }
  return template.sample.en;
}

function renderCatalog() {
  const search = state.query.trim().toLowerCase();
  const matches = TEMPLATES.filter((template) => {
    const categoryMatches = state.filter === "All"
      || (state.filter === "Minimalist" && template.id === "editorial-minimalist")
      || (state.filter === "Luxury Floral" && template.id === "botanical-garden")
      || template.category === state.filter;
    const searchMatches = !search || [template.title, template.category, ...template.features].join(" ").toLowerCase().includes(search);
    return categoryMatches && searchMatches;
  });

  grid.innerHTML = matches.map((template) => {
    const text = displayedText(template);
    return `
      <article class="template-card" data-id="${template.id}">
        <div class="card-art art-${template.id.split("-")[0]}" aria-label="${escapeHtml(template.title)} invitation design preview">
          <div class="mini-invite">
            <span class="mini-kicker">${escapeHtml(text.kicker)}</span>
            <span class="mini-names">${escapeHtml(text.bride)}<span class="mini-and">&</span>${escapeHtml(text.groom)}</span>
            <span class="mini-divider"></span>
            <span class="mini-date">${escapeHtml(text.date)}</span>
            <span class="mini-ornament" aria-hidden="true">${template.decoration}</span>
          </div>
        </div>
        <div class="card-info">
          <div><h3 class="card-title">${escapeHtml(template.title)}</h3><p class="card-category">${escapeHtml(template.category)}</p></div>
          <span class="category-badge">${template.badge}</span>
        </div>
        <div class="card-palette" aria-label="Color palette">${template.palette.map((color) => `<span class="palette-dot" style="background:${color}"></span>`).join("")}</div>
        <div class="feature-list">${template.features.map((feature) => `<span class="feature-pill">${escapeHtml(feature)}</span>`).join("")}</div>
        <div class="card-actions">
          <button type="button" class="live-button" data-action="preview" data-id="${template.id}">Live Preview</button>
          <button type="button" class="choose-button" data-action="choose" data-id="${template.id}">Choose Template</button>
        </div>
      </article>`;
  }).join("");

  document.querySelector("#resultsCount").textContent = `${String(matches.length).padStart(2, "0")} ${matches.length === 1 ? "design" : "designs"}`;
  emptyState.hidden = matches.length > 0;
}

function previewNameText(template) {
  const language = state.language === "km" ? "km" : "en";
  const defaults = template.sample[language];
  return {
    groom: document.querySelector("#tryGroom").value || defaults.groom,
    bride: document.querySelector("#tryBride").value || defaults.bride,
    date: document.querySelector("#tryDate").value || defaults.date,
    guest: document.querySelector("#tryGuest").value.trim()
  };
}

function buildPreview(template) {
  const text = displayedText(template);
  const names = previewNameText(template);
  const frame = document.createElement("div");
  const parsedDate = new Date(names.date);
  const daysUntil = Number.isNaN(parsedDate.getTime())
    ? "—"
    : Math.max(0, Math.ceil((parsedDate.setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000));
  const templateDetails = template.id === "botanical-garden"
    ? `<div class="garden-details"><div class="garden-map">CEREMONY GARDEN MAP<span>Find us beneath the trees</span></div><div class="dress-swatches" aria-label="Suggested dress-code colors"><i style="background:#87947d"></i><i style="background:#d9aaa0"></i><i style="background:#e8dfce"></i></div></div>`
    : template.id === "midnight-gatsby"
      ? `<div class="countdown-row">${daysUntil}<span>DAYS<br>TO FOREVER</span></div>`
      : "";
  frame.className = `invitation-frame theme-${template.id}${state.view === "mobile" ? " mobile" : ""}${state.opened ? " is-open" : ""}`;
  frame.innerHTML = `
    <div class="frame-decoration" aria-hidden="true"></div>
    <div class="envelope-screen">
      <div class="envelope-card">
        <span class="envelope-overline">${escapeHtml(text.kicker)}</span>
        <div class="envelope-names">${escapeHtml(names.bride)}<span> & </span>${escapeHtml(names.groom)}</div>
        <span class="envelope-date">${escapeHtml(names.date)}</span>
        <span class="envelope-seal" aria-hidden="true">${template.decoration}</span>
      </div>
      <button class="open-invitation" type="button">Open your invitation <span aria-hidden="true">↗</span></button>
    </div>
    <section class="invitation-content">
      ${names.guest ? `<p class="guest-line">Dear ${escapeHtml(names.guest)},</p>` : ""}
      <span class="invitation-kicker">${escapeHtml(text.kicker)}</span>
      <h3 class="invitation-names">${escapeHtml(names.bride)} <span style="color:var(--preview-accent);font-style:italic">&</span> ${escapeHtml(names.groom)}</h3>
      <p class="invitation-date">${escapeHtml(names.date)}</p>
      <div class="invitation-divider" aria-hidden="true">${template.decoration}</div>
      <div class="invitation-photo" role="img" aria-label="${template.id === "editorial-minimalist" ? "Couple wedding photograph" : "Illustrated couple portrait"}"></div>
      <p class="invitation-copy">${escapeHtml(text.intro)}</p>
      <div class="invitation-program">${text.schedule.map(([time, event]) => `<div class="program-item"><strong>${escapeHtml(time)}</strong><span>${escapeHtml(event)}</span></div>`).join("")}</div>
      ${templateDetails}
      <button class="invitation-rsvp" type="button">KINDLY RSVP</button>
    </section>`;
  frame.querySelector(".open-invitation").addEventListener("click", () => {
    state.opened = true;
    frame.classList.add("is-open");
  });
  frame.querySelector(".invitation-rsvp").addEventListener("click", () => {
    const rsvpDialog = document.querySelector("#rsvpDialog");
    const rsvpForm = document.querySelector("#rsvpForm");
    rsvpForm.reset();
    document.querySelector("#rsvpFeedback").textContent = "";
    document.querySelector("#rsvpDescription").textContent = `Please reply for ${names.bride} & ${names.groom} by sharing your response below.`;
    rsvpDialog.classList.toggle("midnight", template.id === "midnight-gatsby");
    rsvpDialog.showModal();
  });
  return frame;
}

function updatePreview() {
  if (!state.preview || !previewDialog.open) return;
  document.querySelector("#previewTitle").textContent = state.preview.title;
  const stage = document.querySelector("#previewStage");
  stage.replaceChildren(buildPreview(state.preview));
  const guestName = document.querySelector("#tryGuest").value.trim();
  const guestPreview = document.querySelector("#guestPreview");
  guestPreview.textContent = guestName ? `Personal note: Dear ${guestName},` : "";
  guestPreview.hidden = !guestName;
}

function openPreview(template) {
  state.preview = template;
  state.opened = false;
  const language = state.language === "km" ? "km" : "en";
  document.querySelector("#tryGroom").value = template.sample[language].groom;
  document.querySelector("#tryBride").value = template.sample[language].bride;
  document.querySelector("#tryDate").value = template.sample[language].date;
  document.querySelector("#tryGuest").value = new URLSearchParams(location.search).get("to") || "";
  document.querySelector("#quickTryBody").classList.remove("collapsed");
  document.querySelector("#quickTryToggle").setAttribute("aria-expanded", "true");
  previewDialog.showModal();
  updatePreview();
}

function openOrder(template) {
  state.selected = template;
  const swatch = template.palette[0];
  const langLabel = { en: "English", km: "Khmer", bi: "Bilingual" }[state.language];
  document.querySelector("#chosenDesign").innerHTML = `
    <span class="chosen-swatch" style="--chosen-color:${swatch};--chosen-accent:${template.palette[1]}"></span>
    <div><strong>${escapeHtml(template.title)}</strong><span>${escapeHtml(template.category)} · ${langLabel} preview</span></div>`;
  document.querySelector("#copyFeedback").textContent = "";
  document.querySelector("#orderForm").reset();
  orderDialog.showModal();
}

function chooseTemplate(id) {
  const template = TEMPLATES.find((item) => item.id === id);
  if (template) openOrder(template);
}

document.querySelector(".filter-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderCatalog();
});

document.querySelector("#searchInput").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderCatalog();
});

languageSelect.addEventListener("change", (event) => {
  state.language = event.target.value;
  renderCatalog();
  updatePreview();
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const template = TEMPLATES.find((item) => item.id === button.dataset.id);
  if (!template) return;
  if (button.dataset.action === "preview") openPreview(template);
  if (button.dataset.action === "choose") openOrder(template);
});

document.querySelectorAll("#tryGroom, #tryBride, #tryDate, #tryGuest").forEach((input) => {
  input.addEventListener("input", updatePreview);
});

document.querySelectorAll(".view-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    document.querySelectorAll(".view-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updatePreview();
  });
});

document.querySelector("#quickTryToggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  document.querySelector("#quickTryBody").classList.toggle("collapsed", expanded);
});

document.querySelector(".close-preview").addEventListener("click", () => previewDialog.close());
document.querySelector(".close-order").addEventListener("click", () => orderDialog.close());
document.querySelector(".close-rsvp").addEventListener("click", () => document.querySelector("#rsvpDialog").close());
document.querySelector("#previewChoose").addEventListener("click", () => {
  if (!state.preview) return;
  const chosen = state.preview;
  previewDialog.close();
  openOrder(chosen);
});

document.querySelector("#clearFilters").addEventListener("click", () => {
  state.filter = "All";
  state.query = "";
  document.querySelector("#searchInput").value = "";
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab.dataset.filter === "All";
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderCatalog();
});

previewDialog.addEventListener("click", (event) => {
  if (event.target === previewDialog) previewDialog.close();
});
orderDialog.addEventListener("click", (event) => {
  if (event.target === orderDialog) orderDialog.close();
});
document.querySelector("#rsvpDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

document.querySelector("#rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  document.querySelector("#rsvpFeedback").textContent = `Thank you, ${formData.get("guestName")} — your reply is noted in this preview.`;
});

document.querySelector("#orderForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!state.selected) return;
  const formData = new FormData(event.currentTarget);
  const language = { en: "English", km: "Khmer", bi: "Bilingual" }[state.language];
  const summary = [
    "WEDDING INVITATION INQUIRY",
    `Design: ${state.selected.title}`,
    `Style: ${state.selected.category}`,
    `Preview language: ${language}`,
    `Couple: ${formData.get("coupleNames")}`,
    `Wedding date: ${formData.get("weddingDate") || "Not specified"}`,
    `Contact: ${formData.get("contact")}`,
    `Notes: ${formData.get("notes") || "None"}`
  ].join("\n");
  const feedback = document.querySelector("#copyFeedback");
  try {
    await navigator.clipboard.writeText(summary);
    feedback.textContent = "Inquiry copied — ready to share with your designer.";
  } catch (error) {
    const textArea = document.createElement("textarea");
    textArea.value = summary;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.append(textArea);
    textArea.select();
    const copied = document.execCommand("copy");
    textArea.remove();
    if (!copied) {
      feedback.textContent = "Could not copy automatically. Please select and copy your inquiry details.";
      return;
    }
    feedback.textContent = "Inquiry copied — ready to share with your designer.";
  }
});

renderCatalog();
