// @ts-nocheck
const input = document.getElementById("userInput");
const messages = document.getElementById("messages");

function openChat() {
  const chatSection = document.getElementById("chatSection");

  if (chatSection) {
    chatSection.scrollIntoView({
      behavior: "smooth"
    });
  }

  if (input) {
    setTimeout(() => input.focus(), 500);
  }
}

function addMessage(text, type) {
  const message = document.createElement("div");

  if (type === "user") {
    message.className = "user-message";
  } else {
    message.className = "bot-message";
  }

  message.innerHTML = text;

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
  const text = input.value.trim();

  if (!text) return;

  addMessage(text, "user");

  input.value = "";

  const typing = document.createElement("div");
  typing.className = "bot-message";
  typing.textContent = "Christ Care is typing... 💜";

  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  setTimeout(function () {
    typing.remove();

    const response = getResponse(text);

    addMessage(response, "bot");
  }, 800);
}

function getResponse(text) {
  const message = text.toLowerCase();

  if (
    message.includes("sad") ||
    message.includes("depressed") ||
    message.includes("ተስፋ") ||
    message.includes("አዝኛለሁ") ||
    message.includes("አዝኛለው")
  ) {
    return `
      ❤️ ብቻሽን እንዳለሽ አይሰማሽ።
      እግዚአብሔር ከአንቺ ጋር ነው።
      <br><br>
      📖 <b>መዝሙር 34:18</b>
      <br>
      “እግዚአብሔር ለተሰበረ ልብ ቅርብ ነው።”
      <br><br>
      🙏 ስሜትሽን በጸሎት ለእግዚአብሔር ንገሪው።
    `;
  }

  if (
    message.includes("pray") ||
    message.includes("prayer") ||
    message.includes("ጸሎት") ||
    message.includes("ጸልይ")
  ) {
    return `
      🙏 <b>እንጸልይ፦</b>
      <br><br>
      “አቤቱ፣ ልቤን አረጋጋ፣ ጥበብን ስጠኝ፣
      በሁኔታዬም እንዳምንህ እርዳኝ።
      ፈቃድህን እንድከተል ምራኝ።
      አሜን።” ❤️
    `;
  }

  if (
    message.includes("bible") ||
    message.includes("verse") ||
    message.includes("መጽሐፍ") ||
    message.includes("ቃል")
  ) {
    return `
      📖 <b>የዛሬ ቃል</b>
      <br><br>
      “እግዚአብሔር እረኛዬ ነው፤
      የሚያሳጣኝም የለም።”
      <br>
      — መዝሙር 23:1
      <br><br>
      ❤️ እግዚአብሔርን ታምኚ።
    `;
  }

  if (
    message.includes("love") ||
    message.includes("relationship") ||
    message.includes("ፍቅር") ||
    message.includes("ግንኙነት")
  ) {
    return `
      ❤️ በግንኙነት ውስጥ ፍቅር፣ እውነት፣
      ክብር እና ትዕግስት አስፈላጊ ናቸው።
      <br><br>
      📖 <b>1 ቆሮንቶስ 13:4</b>
      <br>
      “ፍቅር ይታገሣል፣ ቸርም ነው።”
    `;
  }

  if (
    message.includes("fear") ||
    message.includes("afraid") ||
    message.includes("ፍርሃት") ||
    message.includes("ፈራሁ")
  ) {
    return `
      ❤️ አትፍሪ። እግዚአብሔር ከአንቺ ጋር ነው።
      <br><br>
      📖 <b>ኢሳይያስ 41:10</b>
      <br>
      “አትፍራ፤ እኔ ከአንተ ጋር ነኝ።”
      <br><br>
      🙏 በጸሎት ልብሽን ለእርሱ አሳልፊ።
    `;
  }

  if (
    message.includes("hello") ||
    message.includes("hi") ||
    message.includes("ሰላም")
  ) {
    return `
      👋 ሰላም! ❤️
      <br><br>
      እንኳን ወደ <b>Christ Care</b> በደህና መጣሽ።
      <br><br>
      💬 ምን እንድንነጋገር ትፈልጊያለሽ?
    `;
  }

  return `
    ❤️ እሰማሻለሁ።
    <br><br>
    ስለሚያስጨንቅሽ ነገር ትንሽ ተጨማሪ ንገሪኝ።
    <br><br>
    🙏 በመጽሐፍ ቅዱስ መርሆች መሠረት
    ለመርዳት እሞክራለሁ።
  `;
}

function quickMessage(text) {
  input.value = text;
  sendMessage();
}

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});