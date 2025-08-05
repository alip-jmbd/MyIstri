document.addEventListener('DOMContentLoaded', () => {

    const animatedTextElement = document.getElementById('animated-text');
    
    const waifus = [
        { name: 'Elaina', color: 'var(--color-elaina)' },
        { name: 'Alya', color: 'var(--color-alya)' },
        { name: 'Arisu', color: 'var(--color-arisu)' },
        { name: 'Ninym', color: 'var(--color-ninym)' }
    ];

    let currentIndex = 0;

    const changeWaifu = () => {
        animatedTextElement.style.opacity = '0';

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % waifus.length;
            const currentWaifu = waifus[currentIndex];
            
            animatedTextElement.textContent = currentWaifu.name;
            animatedTextElement.style.color = currentWaifu.color;

            animatedTextElement.style.opacity = '1';
        }, 500);
    };

    animatedTextElement.style.transition = 'opacity 0.5s ease-in-out, color 0.7s ease-in-out';

    setInterval(changeWaifu, 1800);

    const scrollButton = document.getElementById('scroll-button');
    const firstWaifuSection = document.getElementById('elaina-section');

    scrollButton.addEventListener('click', () => {
        firstWaifuSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

});