
const canvas = document.getElementById("flowerCanvas");
const ctx = canvas.getContext("2d");

let W, H;
let flowers = [];
let bloomStart = null;
let stars = [];

function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    createGarden();
    createStars();
}

function createGarden() {
    flowers = [];

    for (let i = 0; i < 32; i++) {
        const depth = Math.random();

        flowers.push({
            x: Math.random() * W,
            y: H * (0.48 + Math.random() * 0.23),
            base: H * (0.96 + Math.random() * 0.04),
            size: 0.32 + depth * 0.38,
            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 0.5
        });
    }

    flowers.sort((a, b) => a.size - b.size);
}

// YILDIZLAR
function createStars() {
    stars = [];

    for (let i = 0; i < 65; i++) {
        stars.push({
            x: Math.random() * W,
            y: Math.random() * H * 0.43,
            size: 0.5 + Math.random() * 1.5,
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 1.5
        });
    }
}

function drawStars(t) {
    stars.forEach(star => {
        const glow = 0.35 + (Math.sin(t * star.speed + star.phase) + 1) * 0.3;

        ctx.save();
        ctx.globalAlpha = glow;
        ctx.fillStyle = "#fff3fa";
        ctx.shadowColor = "#ffd9ec";
        ctx.shadowBlur = 8;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    });
}

// HİLAL
function drawMoon(t) {
    const x = W * 0.78;
    const y = H * 0.16;
    const pulse = 0.9 + Math.sin(t * 0.8) * 0.1;

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(pulse, pulse);

    ctx.shadowColor = "#fff0d0";
    ctx.shadowBlur = 22;

    ctx.beginPath();
    ctx.arc(0, 0, 25, 0, Math.PI * 2);

    ctx.fillStyle = "#fff2d9";
    ctx.fill();

    ctx.shadowBlur = 0;

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.arc(12, -10, 23, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = "source-over";

    ctx.restore();
}

// KIRMIZI SPIDER LILY
function drawStem(f, t) {
    const sway = Math.sin(t * f.speed + f.phase) * 4 * f.size;

    ctx.beginPath();
    ctx.moveTo(f.x, f.base);

    ctx.bezierCurveTo(
        f.x + sway, f.base - 70 * f.size,
        f.x - sway, f.y + 60 * f.size,
        f.x + sway, f.y
    );

    ctx.strokeStyle = "#344b36";
    ctx.lineWidth = 3 * f.size;
    ctx.stroke();

    ctx.strokeStyle = "#71805a";
    ctx.lineWidth = 0.8;
    ctx.stroke();
}

function drawLeaf(x, y, angle, size, t, phase) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + Math.sin(t + phase) * 0.035);
    ctx.scale(size, size);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(25, -25, 65, -65, 110, -78);
    ctx.bezierCurveTo(80, -35, 35, 5, 0, 0);

    ctx.fillStyle = "#263d2e";
    ctx.fill();

    ctx.strokeStyle = "#71815b";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(55, -38, 110, -78);

    ctx.strokeStyle = "#87946b";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
}

function drawPetal(t, phase, index) {
    ctx.save();
    ctx.rotate(index * Math.PI / 3);

    const curl = Math.sin(t * 1.2 + phase + index) * 4;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-10, -22, -27 + curl, -58, -8 + curl, -100);
    ctx.bezierCurveTo(5, -115, 16, -100, 8, -87);
    ctx.bezierCurveTo(0, -65, 13, -40, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, 0, -110);
    gradient.addColorStop(0, "#970c25");
    gradient.addColorStop(0.5, "#e92b48");
    gradient.addColorStop(1, "#ff7185");

    ctx.fillStyle = gradient;
    ctx.shadowColor = "#e90025";
    ctx.shadowBlur = 7;
    ctx.fill();

    ctx.strokeStyle = "#ff8995";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
}

function drawStamen(t, phase, index) {
    ctx.save();
    ctx.rotate(index * Math.PI / 3);

    const sway = Math.sin(t * 1.5 + phase + index) * 4;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(12, -25, 35 + sway, -65, 45 + sway, -105);

    ctx.strokeStyle = "#f15b70";
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(45 + sway, -105, 2, 4, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = "#ffb09c";
    ctx.fill();

    ctx.restore();
}

function drawSpiderLily(f, t) {
    const sway = Math.sin(t * f.speed + f.phase) * 0.045;

    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(sway);
    ctx.scale(f.size, f.size);

    for (let i = 0; i < 6; i++) {
        drawPetal(t, f.phase, i);
    }

    for (let i = 0; i < 6; i++) {
        drawStamen(t, f.phase, i);
    }

    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#ffc0a0";
    ctx.shadowColor = "#ff526d";
    ctx.shadowBlur = 10;
    ctx.fill();

    ctx.restore();
}

// BEYAZ ZAMBAK
function drawWhitePetal(index, progress, t) {
    ctx.save();

    ctx.rotate(index * Math.PI / 3);
    ctx.scale(progress, progress);

    const wave = Math.sin(t * 1.1 + index) * 1.5;

    ctx.beginPath();
    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(-13, -20, -34 + wave, -55, -12, -91);
    ctx.bezierCurveTo(-5, -105, 9, -105, 16, -88);
    ctx.bezierCurveTo(33, -53, 12, -20, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, 0, -105);
    gradient.addColorStop(0, "#d9b8d5");
    gradient.addColorStop(0.35, "#fff5fa");
    gradient.addColorStop(0.8, "#ffffff");
    gradient.addColorStop(1, "#f7dce9");

    ctx.fillStyle = gradient;
    ctx.shadowColor = "#f9d9ef";
    ctx.shadowBlur = 12;
    ctx.fill();

    ctx.strokeStyle = "#f1d4e8";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(-2, -45, 1, -88);
    ctx.strokeStyle = "rgba(213, 145, 181, 0.65)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
}

function drawWhiteLily(t) {
    if (bloomStart === null) {
        bloomStart = t;
    }

    const elapsed = t - bloomStart;
    const rawProgress = Math.min(elapsed / 2, 1);
    const progress = 1 - Math.pow(1 - rawProgress, 3);

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(Math.sin(t * 0.7) * 0.015);

    for (let i = 0; i < 6; i++) {
        drawWhitePetal(i, progress, t);
    }

    for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 3);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(8, -18, 12, -32);
        ctx.strokeStyle = "#e8c47b";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(12, -32, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ffe4a0";
        ctx.fill();

        ctx.restore();
    }

    ctx.restore();
}

function drawLightOrb(t) {
    const x = W / 2;
    const y = H / 2;
    const pulse = 1 + Math.sin(t * 1.5) * 0.08;
    const radius = 13 * pulse;

    ctx.save();

    const glow = ctx.createRadialGradient(x, y, 2, x, y, 100 * pulse);
    glow.addColorStop(0, "rgba(255, 225, 235, 0.35)");
    glow.addColorStop(0.35, "rgba(255, 150, 190, 0.12)");
    glow.addColorStop(1, "rgba(255, 100, 160, 0)");

    ctx.fillStyle = glow;
    ctx.fillRect(x - 110, y - 110, 220, 220);

    const orb = ctx.createRadialGradient(x - 4, y - 5, 1, x, y, radius);
    orb.addColorStop(0, "#ffffff");
    orb.addColorStop(0.4, "#ffe7f0");
    orb.addColorStop(0.75, "#ff9fbd");
    orb.addColorStop(1, "rgba(255, 120, 170, 0)");

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = orb;
    ctx.shadowColor = "#ffb4d0";
    ctx.shadowBlur = 35;
    ctx.fill();

    ctx.restore();
}

function drawGarden(t) {
    ctx.fillStyle = "#050307";
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(
        W / 2, H * 0.72, 5,
        W / 2, H * 0.72, H * 0.55
    );

    glow.addColorStop(0, "rgba(100, 0, 15, 0.16)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    drawStars(t);
    drawMoon(t);

    flowers.forEach(f => drawStem(f, t));

    flowers.forEach(f => {
        if (f.size > 0.48) {
            drawLeaf(
                f.x, f.base - 35 * f.size,
                -0.7, f.size * 0.8, t, f.phase
            );

            drawLeaf(
                f.x, f.base - 60 * f.size,
                2.8, f.size * 0.65, t, f.phase
            );
        }
    });

    flowers.forEach(f => drawSpiderLily(f, t));

    drawWhiteLily(t);
    drawLightOrb(t);

    // Vintage ekran çizgileri
    ctx.globalAlpha = 0.07;
    ctx.fillStyle = "#ffd4d4";

    for (let y = 0; y < H; y += 4) {
        ctx.fillRect(0, y, W, 1);
    }

    ctx.globalAlpha = 1;
}

function animate(time) {
    drawGarden(time / 1000);
    requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
requestAnimationFrame(animate);