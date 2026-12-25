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
    eyebrow: "ALL ABOARD FOR PLAY",
    title: "Turn train time|into play time.",
    description: "Quick brain-teasers for grown-ups, big-hearted games for kids, and a happier ride for everyone.",
    journey: "OFFLINE READY · NO ADS · NO LOGIN",
    heroGame: "SLIDE PUZZLE",
    heroStar: "READY, SET, PLAY!",
    choose: "PICK YOUR PLAY STYLE",
    who: "Choose your kind of fun",
    stars: "stars",
    starsAria: "Total stars",
    homeLabel: "RailPlay home",
    adultTag: "FOR GROWN-UPS",
    adults: "Adults",
    adultDescription: "Sudoku and number slides for a satisfying brain-break.",
    adultSampleOne: "Sudoku",
    adultSampleTwo: "Slide puzzle",
    adultNote: "A quick brain-break",
    adultButton: "Try the sample challenge",
    kidsTag: "AGES 4–8",
    kids: "Kids",
    kidsDescription: "Count, tap, match, and explore letters together.",
    kidsSampleOne: "Count & Tap",
    kidsSampleTwo: "Letter & Picture",
    sampleLetter: "A",
    sampleWord: "Apple",
    kidsNote: "Big, joyful little games",
    kidsButton: "Try a kids game sample",
    sampleEyebrow: "TRY A QUICK ROUND",
    sampleTitle: "Count & Tap",
    noTimer: "No timer, just fun",
    challengeKicker: "LITTLE TRAVELER CHALLENGE",
    countQuestion: "How many apples can you spot?",
    countHint: "Tap the number that matches.",
    fruitLabel: "Five apples",
    answerLabel: "Pick your answer",
    tryAgain: "Try again",
    earnedStar: "Great job! You earned a star!",
    alreadySolved: "Nicely done! This sample is complete.",
    footer: "No ads. No accounts. Just play.",
    languageEyebrow: "LET’S GET STARTED",
    languageTitle: "Choose your language",
    languageDescription: "You can change this anytime."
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
    eyebrow: "खेल का सफ़र शुरू",
    title: "ट्रेन का सफ़र|बने खेल का समय।",
    description: "बड़ों के लिए दिमाग़ी पहेलियाँ और बच्चों के लिए मज़ेदार खेल—सबके सफ़र को खुशहाल बनाने के लिए।",
    journey: "बिना इंटरनेट · बिना विज्ञापन · बिना लॉगिन",
    heroGame: "नंबर स्लाइड",
    heroStar: "तैयार? चलो खेलें!",
    choose: "अपना खेल चुनें",
    who: "किस तरह का मज़ा चाहिए?",
    stars: "सितारे",
    starsAria: "कुल सितारे",
    homeLabel: "रेलप्ले का मुख्य पृष्ठ",
    adultTag: "बड़ों के लिए",
    adults: "बड़े",
    adultDescription: "सुडोकू और नंबर स्लाइड से दिमाग़ को दें छोटा-सा ब्रेक।",
    adultSampleOne: "सुडोकू",
    adultSampleTwo: "नंबर स्लाइड",
    adultNote: "दिमाग़ी कसरत का छोटा ब्रेक",
    adultButton: "खेल का छोटा नमूना आज़माएँ",
    kidsTag: "उम्र ४–८ साल",
    kids: "बच्चे",
    kidsDescription: "गिनें, टैप करें और अक्षरों को तस्वीरों से जोड़ें।",
    kidsSampleOne: "गिनो और टैप करो",
    kidsSampleTwo: "अक्षर और तस्वीर",
    sampleLetter: "अ",
    sampleWord: "अनार",
    kidsNote: "नन्हों के लिए मज़ेदार खेल",
    kidsButton: "बच्चों का खेल आज़माएँ",
    sampleEyebrow: "एक छोटा खेल खेलें",
    sampleTitle: "गिनो और टैप करो",
    noTimer: "कोई टाइमर नहीं, बस मज़ा",
    challengeKicker: "नन्हे यात्री की चुनौती",
    countQuestion: "आपको कितने सेब दिख रहे हैं?",
    countHint: "सही संख्या पर टैप करें।",
    fruitLabel: "पाँच सेब",
    answerLabel: "अपना जवाब चुनें",
    tryAgain: "फिर से कोशिश करें",
    earnedStar: "शाबाश! आपने एक सितारा जीता!",
    alreadySolved: "बहुत बढ़िया! आपने यह नमूना पूरा कर लिया।",
    footer: "न विज्ञापन। न खाते। बस खेलें।",
    languageEyebrow: "चलिए शुरू करें",
    languageTitle: "अपनी भाषा चुनें",
    languageDescription: "आप इसे कभी भी बदल सकते हैं।"
  }
};

const languageKey = "railplay-language";
const soundKey = "railplay-sound";
const starsKey = "railplay-stars";
const sampleKey = "railplay-count-sample";
const languageToggle = document.querySelector("#language-toggle");
const soundToggle = document.querySelector("#sound-toggle");
const soundState = document.querySelector("#sound-state");
const languageDialog = document.querySelector("#language-dialog");
const starCount = document.querySelector("#star-count");
const countFeedback = document.querySelector("#count-feedback");
let currentLanguage = localStorage.getItem(languageKey);
let soundEnabled = localStorage.getItem(soundKey) !== "false";
let sampleSolved = localStorage.getItem(sampleKey) === "true";
let sampleState = sampleSolved ? "done" : "idle";

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function renderCountFeedback() {
  const text = translations[currentLanguage || "en"];
  countFeedback.textContent = sampleState === "wrong" ? text.tryAgain : sampleState === "solved" ? text.earnedStar : sampleState === "done" ? text.alreadySolved : "";
  document.querySelectorAll(".answer-button").forEach((button) => {
    button.disabled = sampleSolved;
  });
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
  setText("hero-game-label", text.heroGame);
  setText("hero-star-label", text.heroStar);
  setText("choose-eyebrow", text.choose);
  setText("play-title", text.who);
  setText("stars-label", text.stars);
  document.querySelector(".stars-pill").setAttribute("aria-label", text.starsAria);
  document.querySelector(".brand").setAttribute("aria-label", text.homeLabel);
  setText("adult-tag", text.adultTag);
  setText("adult-title", text.adults);
  setText("adult-description", text.adultDescription);
  setText("adult-sample-one", text.adultSampleOne);
  setText("adult-sample-two", text.adultSampleTwo);
  setText("adult-note", text.adultNote);
  setText("kids-tag", text.kidsTag);
  setText("kids-title", text.kids);
  setText("kids-description", text.kidsDescription);
  setText("kids-sample-one", text.kidsSampleOne);
  setText("kids-sample-two", text.kidsSampleTwo);
  setText("sample-letter", text.sampleLetter);
  setText("sample-word", text.sampleWord);
  document.querySelector("#sample-fruit").classList.toggle("pomegranate", language === "hi");
  document.querySelector("#sample-fruit").textContent = language === "hi" ? "" : "🍎";
  setText("kids-note", text.kidsNote);
  setText("sample-eyebrow", text.sampleEyebrow);
  setText("sample-heading", text.sampleTitle);
  setText("no-timer-label", text.noTimer);
  setText("challenge-kicker", text.challengeKicker);
  setText("count-question", text.countQuestion);
  setText("count-hint", text.countHint);
  setText("answer-label", text.answerLabel);
  document.querySelector("#fruit-row").setAttribute("aria-label", text.fruitLabel);
  setText("footer-copy", text.footer);
  setText("language-eyebrow", text.languageEyebrow);
  setText("language-title", text.languageTitle);
  setText("language-description", text.languageDescription);
  languageToggle.textContent = language === "en" ? "हिंदी" : "English";
  languageToggle.setAttribute("aria-label", text.changeLanguage);
  languageToggle.title = text.changeLanguage;
  document.querySelector('[data-jump="sample-games"]').setAttribute("aria-label", text.adultButton);
  document.querySelector('[data-jump="count-challenge"]').setAttribute("aria-label", text.kidsButton);
  updateSoundControl();
  renderCountFeedback();
}

function updateSoundControl() {
  const text = translations[currentLanguage || "en"];
  soundToggle.classList.toggle("is-muted", !soundEnabled);
  soundState.textContent = soundEnabled ? text.soundStateOn : text.soundStateOff;
  soundToggle.setAttribute("aria-label", soundEnabled ? text.turnSoundOff : text.turnSoundOn);
  soundToggle.title = soundEnabled ? text.soundOn : text.soundOff;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
}

function readStars() {
  const storedStars = Number.parseInt(localStorage.getItem(starsKey) || "0", 10);
  return Number.isFinite(storedStars) ? Math.max(0, storedStars) : 0;
}

function chooseAnswer(event) {
  if (sampleSolved) return;
  const answer = Number(event.currentTarget.dataset.answer);
  if (answer !== 5) {
    sampleState = "wrong";
    renderCountFeedback();
    event.currentTarget.classList.add("is-wrong");
    setTimeout(() => event.currentTarget.classList.remove("is-wrong"), 450);
    return;
  }

  sampleSolved = true;
  sampleState = "solved";
  localStorage.setItem(sampleKey, "true");
  const totalStars = readStars() + 1;
  localStorage.setItem(starsKey, String(totalStars));
  starCount.textContent = String(totalStars);
  document.querySelector(".stars-pill").classList.add("star-pop");
  setTimeout(() => document.querySelector(".stars-pill").classList.remove("star-pop"), 500);
  renderCountFeedback();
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

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.jump).scrollIntoView({ behavior: "smooth", block: "center" }));
});

document.querySelectorAll(".answer-button").forEach((button) => button.addEventListener("click", chooseAnswer));

starCount.textContent = String(readStars());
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
