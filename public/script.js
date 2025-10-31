const voiceSelect = document.querySelector("#voiceSelect");
const playButton = document.querySelector("#playButton");
const textInput = document.querySelector("textarea");
const languageSelect = document.querySelector("#languageSelect");

// Array of supported languages with their ISO codes
const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" }
];

// Populate languages select box
languages.forEach(({ code, name }) => {
  const option = document.createElement("option");
  option.value = code;
  option.text = name;
  languageSelect.appendChild(option);
});

// Load available voices
let voices = [];
function loadVoices() {
  voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = voices
    .map(
      (voice, index) =>
        `<option value="${index}">${voice.name} (${voice.lang})</option>`
    )
    .join("");
}

// Trigger voice load when they become available
speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

// Translate text using serverless function
async function translateText(text, targetLang) {
  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        target: targetLang,
      }),
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${await response.text()}`);
    }

    const data = await response.json();
    return data.data.translations[0].translatedText;
  } catch (error) {
    console.error("Translation Error: ", error);
    alert("Failed to translate text");
    return text;
  }
}

// TTS
function playText(text, voiceIndex) {
  const utterance = new SpeechSynthesisUtterance(text);
  if (voices[voiceIndex]) {
    utterance.voice = voices[voiceIndex];
  }
  speechSynthesis.speak(utterance);
}

// Play TTS
playButton.addEventListener("click", async () => {
  const text = textInput.value.trim();
  const targetLang = languageSelect.value;
  const selectedVoiceIndex = voiceSelect.value;

  // To use the free tier access of Google cloud translation API
  if (text.length > 50) {
    alert('Text should have less than 50 characters')
    return;
  }

  if (!text) {
    alert("Please enter some text");
    return;
  }

  try {
    // Translate text
    const translatedText = await translateText(text, targetLang);
    // Play text
    playText(translatedText, selectedVoiceIndex);
  } catch (error) {
    console.error("Error during processing:", error);
    alert("An error occurred");
  }
});
