const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
const STAR_COUNT = 1000;

let mouse = { x: -1000, y: -1000 };

const phrases = [
    "TE AMO",
    "MI NIÑA",
    "GRACIAS",
    "POR",
    "EXISTIR",
    "❤"
];

let phraseIndex = -1;
let started = false;

/* ⭐ Crear estrellas */
for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        tx: Math.random() * canvas.width,
        ty: Math.random() * canvas.height,
        r: Math.random() * 1 + 0.4,
        glow: Math.random() * 18 + 15
    });
}

/* ⭐ Texto a puntos */
function getTextPoints(text) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.font = "bold 120px Arial";
    ctx.textAlign = "center";
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let points = [];

    for (let y = 0; y < canvas.height; y += 6) {
        for (let x = 0; x < canvas.width; x += 6) {
            const i = (y * canvas.width + x) * 4;
            if (data[i + 3] > 150) points.push({ x, y });
        }
    }
    return points;
}

/* ⭐ Formar texto */
function formText(text) {
    const points = getTextPoints(text);
    stars.forEach((s, i) => {
        if (points[i]) {
            s.tx = points[i].x;
            s.ty = points[i].y;
        } else {
            s.tx = Math.random() * canvas.width;
            s.ty = Math.random() * canvas.height;
        }
    });
}

/* ⭐ Dispersar */
function disperse() {
    stars.forEach(s => {
        s.tx = Math.random() * canvas.width;
        s.ty = Math.random() * canvas.height;
    });
}

/* ⭐ Animación */
function animate() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(s => {
        s.x += (s.tx - s.x) * 0.05;
        s.y += (s.ty - s.y) * 0.05;

        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);

        if (d < 80) {
            s.x += dx * 0.05;
            s.y += dy * 0.05;
        }

        ctx.shadowBlur = s.glow;
        ctx.shadowColor = "rgba(255,60,90,0.9)";
        ctx.fillStyle = "rgb(255,80,100)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animate);
}
animate();

/* ⭐ Mouse */
window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

/* ⭐ Botón inicia */
const btn = document.getElementById("btn");
btn.onclick = (e) => {
    e.stopPropagation(); // 👈 evita el doble clic
    started = true;
    btn.style.opacity = 0;
    phraseIndex = 0;
    formText(phrases[phraseIndex]); // TE AMO
};

/* ⭐ Clic en pantalla */
window.addEventListener("click", () => {
    if (!started) return;

    phraseIndex++;
    if (phraseIndex < phrases.length) {
        formText(phrases[phraseIndex]);
    } else {
        disperse();
        phraseIndex = -1;
        started = false;
        btn.style.opacity = 1;
    }
});

/* ⭐ Resize */
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});