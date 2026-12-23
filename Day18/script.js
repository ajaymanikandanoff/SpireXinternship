const MAX_LIMIT = 100;

let textInput = document.getElementById("textInput");
let charCountEl = document.getElementById("charCount");
let wordCountEl = document.getElementById("wordCount");
let remainingCountEl = document.getElementById("remainingCount");
let warningMsgEl = document.getElementById("warningMsg");

function updateCounts() {
    if (textInput.value.length > MAX_LIMIT) {
        textInput.value = textInput.value.slice(0, MAX_LIMIT);
    }

    let text = textInput.value;
    let charLength = text.length;
    let remaining = MAX_LIMIT - charLength;

    let trimmed = text.trim();
    let wordCount = trimmed === "" ? 0 : trimmed.split(/\s+/).length;

    charCountEl.textContent = charLength + " / " + MAX_LIMIT;
    wordCountEl.textContent = wordCount;
    remainingCountEl.textContent = remaining;

    charCountEl.className = "";
    remainingCountEl.className = "";

    if (charLength >= MAX_LIMIT) {
        charCountEl.className = "at-limit";
        remainingCountEl.className = "at-limit";
        warningMsgEl.style.color = "#dc2626";
        warningMsgEl.textContent = "Character limit of 100 reached!";
    } else if (charLength >= 80) {
        charCountEl.className = "near-limit";
        remainingCountEl.className = "near-limit";
        warningMsgEl.style.color = "#d97706";
        warningMsgEl.textContent = "Warning: You are close to the 100-character limit.";
    } else {
        warningMsgEl.textContent = "";
    }
}

function clearText() {
    textInput.value = "";
    updateCounts();
    textInput.focus();
}

textInput.addEventListener("input", updateCounts);
