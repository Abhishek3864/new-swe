const SLIDE_INTERVAL_MS = 3500;
let currentSlideIndex = 0;
let slideTimer = null;

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function renderList(containerId, items, renderer) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  items.forEach((item) => container.appendChild(renderer(item)));
}

function createElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (content) {
    element.textContent = content;
  }
  return element;
}

function stopSlider() {
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }
}

function showSlide(index) {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".slider-dot"));
  if (!slides.length) {
    return;
  }
  currentSlideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === currentSlideIndex));
  dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === currentSlideIndex));
}

function startSlider() {
  stopSlider();
  const slides = document.querySelectorAll(".slide");
  if (slides.length <= 1) {
    return;
  }
  slideTimer = setInterval(() => showSlide(currentSlideIndex + 1), SLIDE_INTERVAL_MS);
}

function renderSlider(gallery) {
  const stage = document.getElementById("sliderStage");
  const dots = document.getElementById("sliderDots");
  stage.innerHTML = "";
  dots.innerHTML = "";

  gallery.forEach((item, index) => {
    const slide = createElement("article", "slide");
    const image = document.createElement("img");
    image.src = item.imageUrl;
    image.alt = item.title;

    const overlay = createElement("div", "slide-overlay");
    overlay.appendChild(createElement("h4", "", item.title));
    overlay.appendChild(createElement("p", "", item.description));

    slide.appendChild(image);
    slide.appendChild(overlay);
    stage.appendChild(slide);

    const dot = createElement("button", "slider-dot");
    dot.type = "button";
    dot.addEventListener("click", () => {
      showSlide(index);
      startSlider();
    });
    dots.appendChild(dot);
  });

  showSlide(0);
  startSlider();
}

function renderContent(content) {
  setText("schoolName", content.meta.schoolName);
  setText("syncStatus", "Hosted on InfinityFree");
  setText("heroBadge", content.hero.badge);
  setText("heroTitle", content.hero.title);
  setText("heroDescription", content.hero.description);
  setText("primaryAction", content.hero.primaryAction);
  setText("secondaryAction", content.hero.secondaryAction);
  setText("aboutTitle", content.about.title);
  setText("aboutDescription", content.about.description);
  setText("contactAddress", content.contact.address);
  setText("contactPhone", content.contact.phone);
  setText("contactEmail", content.contact.email);
  renderSlider(content.gallery || []);

  renderList("statsGrid", content.stats, (item) => {
    const card = createElement("article", "stat-card");
    card.appendChild(createElement("strong", "", item.value));
    card.appendChild(createElement("span", "", item.label));
    return card;
  });

  renderList("announcementList", content.announcements, (item) => createElement("li", "", item));

  renderList("featureGrid", content.features, (item) => {
    const card = createElement("article", "feature-card");
    card.appendChild(createElement("h3", "", item.title));
    card.appendChild(createElement("p", "", item.description));
    return card;
  });

  renderList("courseList", content.courses, (item) => {
    const card = createElement("article", "course-card");
    card.appendChild(createElement("h3", "", item.name));
    card.appendChild(createElement("p", "", item.description));
    return card;
  });
}

document.getElementById("prevSlide").addEventListener("click", () => {
  showSlide(currentSlideIndex - 1);
  startSlider();
});

document.getElementById("nextSlide").addEventListener("click", () => {
  showSlide(currentSlideIndex + 1);
  startSlider();
});

renderContent(window.SCHOOL_CONTENT);
