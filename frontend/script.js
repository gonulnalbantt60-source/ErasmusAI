const chatBox = document.getElementById("chatBox");

let conversationHistory = [];

let studentProfile = {
    country: "",
    city: "",
    duration: ""
};

function refreshProfilePanel() {
    document.getElementById("profileCountry").textContent =
        studentProfile.country || "Unknown";

    document.getElementById("profileCity").textContent =
        studentProfile.city || "Unknown";

    document.getElementById("profileDuration").textContent =
        studentProfile.duration || "Unknown";
}

function formatMessage(message) {
    return message
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/\*/g, "•");
}

function addMessage(message, sender) {
    const messageWrapper = document.createElement("div");
    messageWrapper.classList.add("message-row");
    messageWrapper.classList.add(sender === "user" ? "user-row" : "bot-row");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.textContent = sender === "user" ? "👤" : "🤖";

    const messageDiv = document.createElement("div");
    messageDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
    messageDiv.textContent = formatMessage(message);

    if (sender === "user") {
        messageWrapper.appendChild(messageDiv);
        messageWrapper.appendChild(avatar);
    } else {
        messageWrapper.appendChild(avatar);
        messageWrapper.appendChild(messageDiv);
    }

    chatBox.appendChild(messageWrapper);
    chatBox.scrollTop = chatBox.scrollHeight;

    return messageDiv;
}

function updateAgentBadge(message) {
    const badge = document.getElementById("agentBadge");
    const lowerMessage = message.toLowerCase();

    if (
        lowerMessage.includes("grant") ||
        lowerMessage.includes("money") ||
        lowerMessage.includes("scholarship") ||
        lowerMessage.includes("payment")
    ) {
        badge.innerHTML = "<span></span> 💰 Grant Advisor";
    } else if (
        lowerMessage.includes("accommodation") ||
        lowerMessage.includes("dorm") ||
        lowerMessage.includes("housing") ||
        lowerMessage.includes("apartment") ||
        lowerMessage.includes("room")
    ) {
        badge.innerHTML = "<span></span> 🏠 Accommodation Advisor";
    } else if (
        lowerMessage.includes("emergency") ||
        lowerMessage.includes("lost passport") ||
        lowerMessage.includes("accident") ||
        lowerMessage.includes("hospital") ||
        lowerMessage.includes("police")
    ) {
        badge.innerHTML = "<span></span> 🆘 Emergency Support";
    } else if (
        lowerMessage.includes("learning agreement") ||
        lowerMessage.includes("certificate") ||
        lowerMessage.includes("transcript") ||
        lowerMessage.includes("document")
    ) {
        badge.innerHTML = "<span></span> 📄 Document Assistant";
    } else if (
        lowerMessage.includes("course") ||
        lowerMessage.includes("ects") ||
        lowerMessage.includes("academic")
    ) {
        badge.innerHTML = "<span></span> 🎓 Academic Advisor";
    } else if (
        lowerMessage.includes("poland") ||
        lowerMessage.includes("spain") ||
        lowerMessage.includes("germany") ||
        lowerMessage.includes("italy") ||
        lowerMessage.includes("france")
    ) {
        badge.innerHTML = "<span></span> 🌍 Country Guide";
    } else {
        badge.innerHTML = "<span></span> Mini-RAG Agent";
    }
}

function updateStudentProfile(message) {
    const lowerMessage = message.toLowerCase();

    const countries = {
        "poland": "Poland",
        "germany": "Germany",
        "france": "France",
        "italy": "Italy",
        "spain": "Spain",
        "portugal": "Portugal",
        "netherlands": "Netherlands",
        "belgium": "Belgium",
        "czech republic": "Czech Republic",
        "czechia": "Czech Republic",
        "austria": "Austria",
        "hungary": "Hungary",
        "romania": "Romania",
        "bulgaria": "Bulgaria",
        "greece": "Greece",
        "croatia": "Croatia",
        "slovenia": "Slovenia",
        "slovakia": "Slovakia",
        "lithuania": "Lithuania",
        "latvia": "Latvia",
        "estonia": "Estonia",
        "finland": "Finland",
        "sweden": "Sweden",
        "norway": "Norway",
        "denmark": "Denmark",
        "ireland": "Ireland",
        "turkey": "Turkey"
    };

    const cities = {
        "warsaw": ["Warsaw", "Poland"],
        "krakow": ["Krakow", "Poland"],
        "krakoe": ["Krakow", "Poland"],
        "cracow": ["Krakow", "Poland"],
        "wroclaw": ["Wroclaw", "Poland"],
        "bydgoszcz": ["Bydgoszcz", "Poland"],
        "bydgoszczz": ["Bydgoszcz", "Poland"],
        "bidgoszcz": ["Bydgoszcz", "Poland"],
        "poznan": ["Poznan", "Poland"],
        "gdansk": ["Gdansk", "Poland"],
        "lodz": ["Lodz", "Poland"],

        "berlin": ["Berlin", "Germany"],
        "munich": ["Munich", "Germany"],
        "hamburg": ["Hamburg", "Germany"],
        "cologne": ["Cologne", "Germany"],
        "frankfurt": ["Frankfurt", "Germany"],

        "paris": ["Paris", "France"],
        "lyon": ["Lyon", "France"],
        "marseille": ["Marseille", "France"],
        "lille": ["Lille", "France"],

        "rome": ["Rome", "Italy"],
        "milan": ["Milan", "Italy"],
        "bologna": ["Bologna", "Italy"],
        "florence": ["Florence", "Italy"],
        "turin": ["Turin", "Italy"],

        "madrid": ["Madrid", "Spain"],
        "barcelona": ["Barcelona", "Spain"],
        "valencia": ["Valencia", "Spain"],
        "seville": ["Seville", "Spain"],
        "granada": ["Granada", "Spain"],

        "lisbon": ["Lisbon", "Portugal"],
        "porto": ["Porto", "Portugal"],
        "coimbra": ["Coimbra", "Portugal"],

        "amsterdam": ["Amsterdam", "Netherlands"],
        "rotterdam": ["Rotterdam", "Netherlands"],
        "utrecht": ["Utrecht", "Netherlands"],

        "brussels": ["Brussels", "Belgium"],
        "ghent": ["Ghent", "Belgium"],
        "leuven": ["Leuven", "Belgium"],

        "prague": ["Prague", "Czech Republic"],
        "brno": ["Brno", "Czech Republic"],

        "vienna": ["Vienna", "Austria"],
        "graz": ["Graz", "Austria"],

        "budapest": ["Budapest", "Hungary"],
        "debrecen": ["Debrecen", "Hungary"],

        "bucharest": ["Bucharest", "Romania"],
        "cluj": ["Cluj-Napoca", "Romania"],

        "sofia": ["Sofia", "Bulgaria"],
        "athens": ["Athens", "Greece"],
        "thessaloniki": ["Thessaloniki", "Greece"],

        "zagreb": ["Zagreb", "Croatia"],
        "ljubljana": ["Ljubljana", "Slovenia"],
        "bratislava": ["Bratislava", "Slovakia"],

        "vilnius": ["Vilnius", "Lithuania"],
        "riga": ["Riga", "Latvia"],
        "tallinn": ["Tallinn", "Estonia"],

        "helsinki": ["Helsinki", "Finland"],
        "stockholm": ["Stockholm", "Sweden"],
        "oslo": ["Oslo", "Norway"],
        "copenhagen": ["Copenhagen", "Denmark"],

        "dublin": ["Dublin", "Ireland"],
        "istanbul": ["Istanbul", "Turkey"],
        "ankara": ["Ankara", "Turkey"]
    };

    for (const countryKey in countries) {
        if (lowerMessage.includes(countryKey)) {
            studentProfile.country = countries[countryKey];
        }
    }

    for (const cityKey in cities) {
        if (lowerMessage.includes(cityKey)) {
            studentProfile.city = cities[cityKey][0];
            studentProfile.country = cities[cityKey][1];
        }
    }

    const durationMatch = lowerMessage.match(/(\d+)\s*(month|months)/);
    if (durationMatch) {
        studentProfile.duration = `${durationMatch[1]} months`;
    }

    if (lowerMessage.includes("one semester")) {
        studentProfile.duration = "one semester";
    }

    if (lowerMessage.includes("full year")) {
        studentProfile.duration = "full year";
    }
}

async function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();

    if (!message) return;

    addMessage(message, "user");

    updateStudentProfile(message);
    refreshProfilePanel();
    updateAgentBadge(message);

    input.value = "";

    const thinkingMessage = addMessage("ErasmusAI is thinking...", "bot");

    try {
        const response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory,
                profile: studentProfile
            })
        });

        const data = await response.json();

        thinkingMessage.textContent = formatMessage(data.answer);

        conversationHistory.push({
            sender: "Student",
            message: message
        });

        conversationHistory.push({
            sender: "ErasmusAI",
            message: data.answer
        });

    } catch (error) {
        thinkingMessage.textContent =
            "Sorry, ErasmusAI is currently unavailable.";

        console.error(error);
    }
}

function askSuggestedQuestion(question) {
    const input = document.getElementById("userInput");
    input.value = question;
    sendMessage();
}

document.getElementById("userInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});