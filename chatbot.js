
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBody = document.getElementById("chat-body");
const chatHistoryKey = "workhubChatHistory";

const clearBtn = document.getElementById("clear-btn"); 


function loadHistory() {
    const history = JSON.parse(localStorage.getItem(chatHistoryKey)) || [];
    history.forEach(item => {
        appendMessage(item.text, item.className, false); 
    });
    if (history.length === 0) {
        appendMessage("Hello! I'm the WorkHub Career Assistant. How can I help you today?", "bot-message", false);
    }
}

function appendMessage(text, className, save = true) {
    const msg = document.createElement("div");
    msg.classList.add("message", className);
    
    const textNode = document.createElement("p");
    textNode.textContent = text;
    msg.appendChild(textNode);
    
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight; 
    if (save) {
        const history = JSON.parse(localStorage.getItem(chatHistoryKey)) || [];
        history.push({ text, className });
        localStorage.setItem(chatHistoryKey, JSON.stringify(history));
    }
}

function sendMessage() {
    const message = userInput.value.trim();
    if (message === "") return;

    appendMessage(message, "user-message"); 
    userInput.value = "";

    setTimeout(() => {
        const reply = getBotReply(message);
        appendMessage(reply, "bot-message"); 
    }, 800);
}

function clearHistory() {
    localStorage.removeItem(chatHistoryKey);
    
    chatBody.innerHTML = '';
    
    loadHistory();
}

function getBotReply(message) {
  message = message.toLowerCase();
  if (message.includes("job"))
    return "You can view available job listings on the Jobs page.";
  if (message.includes("apply"))
    return "To apply, please sign in and click 'Apply' on the job post.";
  if (message.includes("hello") || message.includes("hi"))
    return "Hi there! How can I help you with your career search?";
  if (message.includes("thank you") || message.includes("thanks"))
    return "You're welcome, click the back button to continue searching";

}


document.addEventListener("DOMContentLoaded", () => {
    loadHistory();

    if (sendBtn) {
        sendBtn.addEventListener("click", sendMessage);
    }
    if (clearBtn) {
        clearBtn.addEventListener("click", clearHistory);
    }

    if (userInput) {
        userInput.addEventListener("keypress", (e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        });
    }
});