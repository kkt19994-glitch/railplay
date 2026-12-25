const translations = {
  en: {
    pageTitle: "RailPlay — fun for the journey",
    changeLanguage: "Change language",
    soundOn: "Sound on",
    soundOff: "Sound off",
    soundStateOn: "On",
    soundStateOff: "Off",
    turnSoundOn: "Turn sound on",
    turnSoundOff: "Turn sound off",
    eyebrow: "YOUR JOURNEY, A LITTLE BRIGHTER",
    title: "Make the miles|more playful.",
    description: "A pocketful of puzzles for the whole family. Settle in, look out the window, and enjoy the ride.",
    journey: "Made for little moments between stations",
    scene: "NEXT STOP: FUN",
    choose: "PICK YOUR CREW",
    who: "Who’s playing?",
    stars: "stars",
    starsAria: "Total stars",
    homeLabel: "RailPlay home",
    adultTag: "FOR GROWN-UPS",
    adults: "Adults",
    adultDescription: "A satisfying little brain-break, at your own pace.",
    puzzlesSoon: "Puzzles arriving soon",
    adultButton: "Explore adult puzzles",
    kidsTag: "AGES 4–8",
    kids: "Kids",
    kidsDescription: "Big, cheerful games made for curious little travelers.",
    kidsButton: "Explore kids puzzles",
    footer: "No rush. No rush-hour scores. Just play.",
    languageEyebrow: "LET’S GET STARTED",
    languageTitle: "Choose your language",
    languageDescription: "You can change this anytime.",
    comingToast: "These puzzles are on their way. Check back soon!"
  },
  hi: {
    pageTitle: "रेलप्ले — सफ़र का मज़ा",
    changeLanguage: "भाषा बदलें",
    soundOn: "आवाज़ चालू",
    soundOff: "आवाज़ बंद",
    soundStateOn: "चालू",
    soundStateOff: "बंद",
    turnSoundOn: "आवाज़ चालू करें",
    turnSoundOff: "आवाज़ बंद करें",
    eyebrow: "आपका सफ़र, थोड़ा और खुशनुमा",
    title: "सफ़र को बनाइए|और मज़ेदार।",
    description: "पूरे परिवार के लिए ढेर सारी पहेलियाँ। आराम से बैठें, खिड़की से बाहर देखें और सफ़र का आनंद लें।",
    journey: "स्टेशनों के बीच के छोटे-छोटे पलों के लिए",
    scene: "अगला स्टेशन: मज़ा",
    choose: "अपनी टोली चुनें",
    who: "कौन खेलेगा?",
    stars: "सितारे",
    starsAria: "कुल सितारे",
    homeLabel: "रेलप्ले का मुख्य पृष्ठ",
    adultTag: "बड़ों के लिए",
    adults: "बड़े",
    adultDescription: "अपनी रफ़्तार से दिमाग़ को थोड़ा तरोताज़ा करें।",
    puzzlesSoon: "पहेलियाँ जल्द आ रही हैं",
    adultButton: "बड़ों की पहेलियाँ देखें",
    kidsTag: "उम्र ४–८ साल",
    kids: "बच्चे",
    kidsDescription: "नन्हे जिज्ञासु यात्रियों के लिए मज़ेदार खेल।",
    kidsButton: "बच्चों के खेल देखें",
    footer: "कोई जल्दी नहीं। बस खेलें और सफ़र का मज़ा लें।",
    languageEyebrow: "चलिए शुरू करें",
    languageTitle: "अपनी भाषा चुनें",
    languageDescription: "आप इसे कभी भी बदल सकते हैं।",
    comingToast: "ये पहेलियाँ जल्द आ रही हैं। फिर से ज़रूर देखें!"
  }
};

const languageKey = "railplay-language";
const soundKey = "railplay-sound";
const starsKey = "railplay-stars";
const languageToggle = document.querySelector("#language-toggle");
const soundToggle = document.querySelector("#sound-toggle");
const soundState = document.querySelector("#sound-state");
const languageDialog = document.querySelector("#language-dialog");
const toast = document.querySelector("#toast");
let currentLanguage = localStorage.getItem(languageKey);
let soundEnabled = localStorage.getItem(soundKey) !== "false";
let toastTimer;

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function applyLanguage(language) {
  currentLanguage = language;
  localStorage.setItem(languageKey, language);
  const text = translations[language];
  const [titleFirst, titleSecond] = text.title.split("|");
  document.documentElement.lang = language;
  document.documentElement.dir = "ltr";
  document.title = text.pageTitle;
  setText("welcome-eyebrow", text.eyebrow);
  document.querySelector("#welcome-title").innerHTML = `${titleFirst}<br /><span>${titleSecond}</span>`;
  setText("welcome-description", text.description);
  setText("journey-note", text.journey);
  setText("scene-caption", text.scene);
  setText("choose-eyebrow", text.choose);
  setText("play-title", text.who);
  setText("stars-label", text.stars);
  document.querySelector(".stars-pill").setAttribute("aria-label", text.starsAria);
  document.querySelector(".brand").setAttribute("aria-label", text.homeLabel);
  setText("adult-tag", text.adultTag);
  setText("adult-title", text.adults);
  setText("adult-description", text.adultDescription);
  setText("adult-coming", text.puzzlesSoon);
  setText("kids-tag", text.kidsTag);
  setText("kids-title", text.kids);
  setText("kids-description", text.kidsDescription);
  setText("kids-coming", text.puzzlesSoon);
  setText("footer-copy", text.footer);
  setText("language-eyebrow", text.languageEyebrow);
  setText("language-title", text.languageTitle);
  setText("language-description", text.languageDescription);
  languageToggle.textContent = language === "en" ? "हिंदी" : "English";
  languageToggle.setAttribute("aria-label", text.changeLanguage);
  languageToggle.title = text.changeLanguage;
  document.querySelector('[data-game="adults"]').setAttribute("aria-label", text.adultButton);
  document.querySelector('[data-game="kids"]').setAttribute("aria-label", text.kidsButton);
  updateSoundControl();
}

function updateSoundControl() {
  const text = translations[currentLanguage || "en"];
  soundToggle.classList.toggle("is-muted", !soundEnabled);
  soundState.textContent = soundEnabled ? text.soundStateOn : text.soundStateOff;
  soundToggle.setAttribute("aria-label", soundEnabled ? text.turnSoundOff : text.turnSoundOn);
  soundToggle.title = soundEnabled ? text.soundOn : text.soundOff;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    languageDialog.close();
  });
});

languageToggle.addEventListener("click", () => languageDialog.showModal());

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem(soundKey, String(soundEnabled));
  updateSoundControl();
});

document.querySelectorAll("[data-game]").forEach((button) => {
  button.addEventListener("click", () => showToast(translations[currentLanguage || "en"].comingToast));
});

const savedStars = Number.parseInt(localStorage.getItem(starsKey) || "0", 10);
document.querySelector("#star-count").textContent = Number.isFinite(savedStars) ? String(Math.max(0, savedStars)) : "0";

if (currentLanguage === "en" || currentLanguage === "hi") {
  applyLanguage(currentLanguage);
} else {
  applyLanguage("en");
  languageDialog.showModal();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The home screen still works when offline caching is unavailable.
    });
  });
}
