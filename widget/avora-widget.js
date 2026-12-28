/**
 * AvoraAI embeddable web-voice widget.
 *
 * Usage:
 *   <script src="https://your-avoraai-host/widget/avora-widget.js"
 *           data-avora-agent="YOUR_AGENT_ID"
 *           data-avora-api="https://your-avoraai-host/api"></script>
 *
 * Adds a "Talk to us" button. Uses the browser Web Speech APIs for
 * recognition/synthesis with a text fallback, auto-detects the caller's
 * language per turn, and sends each turn to the AvoraAI API, which replies
 * in the same language from the business knowledge pack.
 */
(function () {
  var script = document.currentScript;
  var agentId = script.getAttribute("data-avora-agent");
  var apiBase = (script.getAttribute("data-avora-api") || "").replace(/\/$/, "");
  if (!agentId || !apiBase) return;

  var callId = null;
  var listening = false;

  function detectLanguage(text) {
    if (/[\u0C00-\u0C7F]/.test(text)) return "te"; // Telugu
    if (/[\u0900-\u097F]/.test(text)) return "hi"; // Hindi (Devanagari)
    if (/[\u0B80-\u0BFF]/.test(text)) return "ta"; // Tamil
    if (/\b(enti|kavali|repu|cheppandi|namaste|meeru)\b/i.test(text)) return "te-en";
    if (/\b(chahiye|kal|kitna|batao|namaste)\b/i.test(text)) return "hi-en";
    return "en";
  }

  function speak(text, lang) {
    if (!("speechSynthesis" in window)) return;
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = { te: "te-IN", hi: "hi-IN", ta: "ta-IN" }[lang] || "en-IN";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  function sendTurn(text) {
    var lang = detectLanguage(text);
    return fetch(apiBase + "/calls/" + (callId || "new") + "/turns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agentId: agentId, text: text, language: lang }),
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        callId = data.callId || callId;
        if (data.reply) speak(data.reply, data.language || lang);
        return data;
      });
  }

  function startListening() {
    var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      var typed = window.prompt("Type your message — any language:");
      if (typed) sendTurn(typed);
      return;
    }
    var recognition = new Recognition();
    recognition.interimResults = false;
    recognition.onresult = function (event) {
      var transcript = event.results[0][0].transcript;
      sendTurn(transcript);
    };
    recognition.onend = function () { listening = false; render(); };
    listening = true;
    render();
    recognition.start();
  }

  var button = document.createElement("button");
  button.type = "button";
  button.style.cssText =
    "position:fixed;right:20px;bottom:20px;z-index:9999;padding:14px 20px;" +
    "border:none;border-radius:999px;background:#6d28d9;color:#fff;" +
    "font:600 15px system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)";
  function render() {
    button.textContent = listening ? "Listening… speak now" : "🎙 Talk to us";
  }
  button.addEventListener("click", startListening);
  render();
  document.body.appendChild(button);

  // Exposed for host-page integrations and tests.
  window.AvoraAI = { sendTurn: sendTurn, detectLanguage: detectLanguage };
})();
