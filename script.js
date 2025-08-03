const startDate = new Date("July 4, 2025 23:03:00").getTime();
const counterElement = document.getElementById("counter");

if (counterElement) {
    setInterval(() => {
        const now = new Date().getTime();
        const distance = now - startDate;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        counterElement.textContent = `${days} gün, ${hours} saat, ${minutes} dakika, ${seconds} saniye geçti.`;
    }, 1000);
}