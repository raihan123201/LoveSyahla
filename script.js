let messageIndex = 0;

const messages = [
    "Aku tahu jawabanmu akan iya!",
    "Ayo, jawab iya dong!",
    "Tolong... 🥺",
    "Aku serius, aku tanya!",
    "Bilang iya untuk aku!",
    "Kenapa kamu gini? 😭",
    "Aku cinta kamu, jawab dong!",
    "Jangan malu... IYA?",
    "Hati aku menunggu jawabanmu!",
    "Kamu tahu aku sayang kamu, kan?"
];

const noButton = document.getElementById('noButton');
const yesButton = document.getElementById('yesButton');
const messageElement = document.querySelector('.message');

function handleNoClick() {
    messageIndex = (messageIndex + 1) % messages.length;
    messageElement.textContent = messages[messageIndex];
    
    // Random position for No button
    const randomX = Math.random() * (window.innerWidth - 100);
    const randomY = Math.random() * (window.innerHeight - 100);
    
    noButton.style.position = 'fixed';
    noButton.style.left = randomX + 'px';
    noButton.style.top = randomY + 'px';
    
    // Sedikit memperbesar Yes button
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = (currentSize * 1.2) + 'px';
    yesButton.style.padding = (12 * 1.2) + 'px ' + (30 * 1.2) + 'px';
}

function handleYesClick() {
    window.location.href = 'yes_page.html';
}

noButton.addEventListener('click', handleNoClick);
yesButton.addEventListener('click', handleYesClick);
