function revealCard() {
    const introScreen = document.getElementById('intro-screen');
    const cardDisplay = document.getElementById('card-display');

    introScreen.style.opacity = '0';
    introScreen.style.transform = 'scale(0.95)';

    setTimeout(() => {
        introScreen.style.display = 'none';
        cardDisplay.classList.add('visible');
    }, 600);
}