// 1. Переключение тем оформления
function setTheme(themeName, btnElement) {
    if (themeName === 'dark') {
        document.documentElement.removeAttribute('data-theme');
    } else {
        document.documentElement.setAttribute('data-theme', themeName);
    }

    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (btnElement) {
        btnElement.classList.add('active');
    }
}

// 2. Эффект 3D-наклона карточек при движении мыши
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    });
});

// 3. Логика интерактивного калькулятора стоимости
let basePrice = 2500;
const typeChips = document.querySelectorAll('#site-type .calc-chip');
const addonChips = document.querySelectorAll('#addons .calc-chip');
const totalDisplay = document.getElementById('total-display');

function updateTotal() {
    let addonsTotal = 0;
    addonChips.forEach(chip => {
        if (chip.classList.contains('selected')) {
            addonsTotal += parseInt(chip.getAttribute('data-price'), 10);
        }
    });
    const finalSum = basePrice + addonsTotal;
    if (totalDisplay) {
        totalDisplay.textContent = finalSum.toLocaleString('ru-RU') + ' ₽';
    }
}

typeChips.forEach(chip => {
    chip.addEventListener('click', () => {
        typeChips.forEach(c => c.classList.remove('selected'));
        chip.classList.add('selected');
        basePrice = parseInt(chip.getAttribute('data-price'), 10);
        updateTotal();
    });
});

addonChips.forEach(chip => {
    chip.addEventListener('click', () => {
        chip.classList.toggle('selected');
        updateTotal();
    });
});

// 4. Анимация падающего снега на фоне
const canvas = document.getElementById('snow-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const flakesCount = 65;
    const flakes = Array.from({ length: flakesCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.5 + 1,
        speedY: Math.random() * 1 + 0.4,
        speedX: Math.random() * 0.6 - 0.3
    }));

    function drawSnow() {
        ctx.clearRect(0, 0, width, height);
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.fillStyle = isLight ? 'rgba(15, 118, 110, 0.35)' : 'rgba(255, 255, 255, 0.65)';

        flakes.forEach(flake => {
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
            ctx.fill();

            flake.y += flake.speedY;
            flake.x += flake.speedX;

            if (flake.y > height) {
                flake.y = -5;
                flake.x = Math.random() * width;
            }
            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;
        });

        requestAnimationFrame(drawSnow);
    }

    drawSnow();
}

 // 5. Автоматическая смена фоновых фотографий под разные ниши
const ambientBg = document.getElementById('ambient-bg');
const nicheBadge = document.getElementById('niche-badge');

const niches = [
    { name: 'Ниша: Офис и IT-бизнес', img: 'office.jpg' },
    { name: 'Ниша: Салон красоты и Бьюти', img: 'beauty.jpg' },
        { name: 'Ниша: Кофейня и Ресторан', img: 'coffe.jpg' },
    { name: 'Ниша: Автосервис и Детейлинг', img: 'avto.jpg' },
    { name: 'Ниша: Барбершоп и Студия', img: 'barber.jpg' }
];

let currentNiche = 0;

function updateNicheBg() {
    if (!ambientBg || !nicheBadge) return;
    const item = niches[currentNiche];
    ambientBg.style.backgroundImage = `url("${item.img}")`;
    ambientBg.style.backgroundSize = 'cover';
    ambientBg.style.backgroundPosition = 'center';
    ambientBg.style.opacity = '0.28';

    nicheBadge.style.opacity = '0';
    setTimeout(() => {
        nicheBadge.textContent = item.name;
        nicheBadge.style.opacity = '1';
    }, 300);

    currentNiche = (currentNiche + 1) % niches.length;
}

updateNicheBg();
setInterval(updateNicheBg, 4000);
