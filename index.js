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

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(enteredText);

  utterance.voice = voices[0];
  utterance.rate = 1;
  utterance.pitch = 1;

  utterance.onstart = () => {
    convertBtn.textContent = "Sound is Playing...";
  };

  utterance.onend = () => {
    convertBtn.textContent = "Play Converted Sound";
  };

  speechSynthesis.speak(utterance);
});
