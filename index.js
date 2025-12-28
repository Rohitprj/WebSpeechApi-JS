const text = document.getElementById("textToConvert");
const convertBtn = document.getElementById("convertBtn");
const error = document.querySelector(".error-para");

let voices = [];

function loadVoices() {
  voices = speechSynthesis.getVoices();
}

speechSynthesis.onvoiceschanged = loadVoices;

convertBtn.addEventListener("click", () => {
  const enteredText = text.value.trim();

  if (!enteredText) {
    error.textContent = "Nothing to Convert! Enter text first.";
    return;
  }

  error.textContent = "";

  // Cancel any previous speech (important for iOS)
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(enteredText);

  // Optional but helps Safari
  utterance.voice = voices[0];
  utterance.rate = 1;
  utterance.pitch = 1;

  utterance.onstart = () => {
    convertBtn.textContent = "Sound is Playing...";
  };

  utterance.onend = () => {
    convertBtn.textContent = "Play Converted Sound";
  };

  // MUST be directly inside click handler
  speechSynthesis.speak(utterance);
});

// const text = document.getElementById("textToConvert");
// const convertBtn = document.getElementById("convertBtn");

// convertBtn.addEventListener("click", function () {
//   const speechSynth = window.speechSynthesis;
//   const enteredText = text.value;
//   const error = document.querySelector(".error-para");

//   if (!speechSynth.speaking && !enteredText.trim().length) {
//     error.textContent = `Nothing to Convert!
//         Enter text in the text area.`;
//   }

//   if (!speechSynth.speaking && enteredText.trim().length) {
//     error.textContent = "";
//     const newUtter = new SpeechSynthesisUtterance(enteredText);
//     speechSynth.speak(newUtter);
//     convertBtn.textContent = "Sound is Playing...";
//   }

//   setTimeout(() => {
//     convertBtn.textContent = "Play Converted Sound";
//   }, 5000);
// });
