let messageContainer;
let sendBtn;
let userInput;
let userId = crypto.randomUUID();

document.addEventListener("DOMContentLoaded", () => {
    messageContainer = document.getElementById("message-container");
    sendBtn = document.getElementById("send");
    userInput = document.getElementById("user-input");

    async function send() {
        const message = userInput.value;
        if (!message) {
            return;
        }

        addMessage(message, "User");
        userInput.value = "";
        loadingScreen();
        await sendMessage(message);
    }
    sendBtn.addEventListener("click", send);
    userInput.addEventListener("keydown", (event) => {
        if (event.key == "Enter") {
            send();
        }
    })
})

async function sendMessage(myMessage) {
    try {
        const response = await fetch("http://localhost:3000/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message: myMessage, userId: userId })
            })
        if (!response.ok) {
            throw new Error()
        }
        const data = await response.json();
        addMessage(data.response, "AI");
    }
    catch (error) {
        addMessage("Sorry, something went wrong! Please refresh.", "AI");
    }
    finally {
        removeLoading();
    }
}

async function addMessage(message, sender) {
    const messageBox = document.createElement("div");
    if (sender === "AI") {
        messageBox.className = "bot-message";
    }
    else {
        messageBox.className = "user-message"
    }
    messageBox.innerHTML = `<strong>${sender}</strong>: ${message}`
    messageContainer.appendChild(messageBox);
    messageContainer.scrollTop = messageContainer.scrollHeight;
}

function loadingScreen() {
    const loading = document.createElement("div");
    loading.id = "loading";
    loading.innerHTML = `<strong>AI: </strong>Thinking, please wait....`;
    messageContainer.appendChild(loading);
    messageContainer.scrollTop = messageContainer.scrollHeight;
}

function removeLoading() {
    const loading = document.getElementById("loading");
    loading.remove();
}
