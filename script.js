
const canvas = document.getElementById("artCanvas");
const ctx = canvas.getContext("2d");

let W, H, startTime = null;

const TAU = Math.PI * 2;

function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    W = window.innerWidth;
    H = window.innerHeight;

    canvas.width = W * dpr;
    canvas.height = H * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resize);
resize();

function rand(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
}

function smooth(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
}

function dot(x, y, color, size, alpha = 1, glow = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowBlur = glow;
    ctx.shadowColor = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TAU);
    ctx.fill();
    ctx.restore();
}

// NIGHT SKY

function drawSky(time) {
    const bg = ctx.createRadialGradient(
        W * 0.58, H * 0.5, 10,
        W * 0.5, H * 0.5, Math.max(W, H) * 0.8
    );

    bg.addColorStop(0, "#171024");
    bg.addColorStop(0.55, "#090711");
    bg.addColorStop(1, "#010104");

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 260; i++) {
        const x = rand(i + 100) * W;
        const y = rand(i + 500) * H;
        const twinkle = 0.25 + 0.65 *
            (0.5 + 0.5 * Math.sin(time / 700 + i));

        dot(
            x, y,
            i % 4 === 0 ? "#bda4ed" : "#d6cce5",
            i % 8 === 0 ? 1.5 : 0.7,
            twinkle
        );
    }
}

// ECLIPSE

function drawEclipse(time) {
    const x = W * 0.79;
    const y = H * 0.25;
    const r = Math.min(W, H) * 0.065;

    ctx.save();

    ctx.shadowBlur = 35;
    ctx.shadowColor = "#a51e3d";
    ctx.fillStyle = "#9c2444";

    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#090710";

    ctx.beginPath();
    ctx.arc(x + r * 0.4, y - r * 0.22, r * 0.93, 0, TAU);
    ctx.fill();

    ctx.restore();
}

// THE OLD TREE

function drawTree(time) {
    const trunkX = W * 0.29;
    const groundY = H * 0.81;
    const treeScale = Math.min(W / 1100, H / 800);

    ctx.save();

    // Main trunk
    const bark = ctx.createLinearGradient(
        trunkX - 55 * treeScale, 0,
        trunkX + 65 * treeScale, 0
    );

    bark.addColorStop(0, "#100d13");
    bark.addColorStop(0.45, "#352a31");
    bark.addColorStop(0.7, "#211923");
    bark.addColorStop(1, "#09080d");

    ctx.fillStyle = bark;
    ctx.beginPath();
    ctx.moveTo(trunkX - 48 * treeScale, groundY);
    ctx.bezierCurveTo(
        trunkX - 35 * treeScale, H * 0.55,
        trunkX - 55 * treeScale, H * 0.28,
        trunkX - 12 * treeScale, H * 0.09
    );
    ctx.lineTo(trunkX + 42 * treeScale, H * 0.08);
    ctx.bezierCurveTo(
        trunkX + 25 * treeScale, H * 0.35,
        trunkX + 42 * treeScale, H * 0.6,
        trunkX + 65 * treeScale, groundY
    );
    ctx.closePath();
    ctx.fill();

    // Bark texture
    ctx.strokeStyle = "#59444a";
    ctx.lineWidth = 2 * treeScale;
    ctx.globalAlpha = 0.45;

    for (let i = 0; i < 24; i++) {
        const x = trunkX + (rand(i + 800) - 0.5) * 75 * treeScale;
        const y = H * (0.15 + rand(i + 900) * 0.58);

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(
            x - 12 * treeScale, y + 25 * treeScale,
            x + 5 * treeScale, y + 52 * treeScale
        );
        ctx.stroke();
    }

    ctx.globalAlpha = 1;

    // Large branches
    const branches = [
        [-10, 0, -170, -100],
        [20, 0, 150, -120],
        [-5, 0, -210, -25],
        [25, 0, 220, -45],
        [0, 0, -90, -175],
        [10, 0, 100, -190]
    ];

    ctx.lineCap = "round";

    for (const b of branches) {
        ctx.strokeStyle = "#211923";
        ctx.lineWidth = 19 * treeScale;

        ctx.beginPath();
        ctx.moveTo(
            trunkX + b[0] * treeScale,
            H * 0.18 + b[1] * treeScale
        );
        ctx.quadraticCurveTo(
            trunkX + b[2] * treeScale,
            H * 0.1 + b[3] * treeScale,
            trunkX + b[2] * treeScale,
            H * 0.1 + b[3] * treeScale
        );
        ctx.stroke();
    }

    // Dark leafy canopy
    const canopy = [
        [-190, 60, 105], [-120, 0, 125],
        [-40, -55, 130], [55, -55, 125],
        [145, 0, 125], [220, 65, 105],
        [-240, 115, 85], [220, 125, 90]
    ];

    for (let i = 0; i < canopy.length; i++) {
        const [ox, oy, radius] = canopy[i];

        const sway = Math.sin(time / 1800 + i) * 3;

        const x = trunkX + ox * treeScale + sway;
        const y = H * 0.12 + oy * treeScale;

        const gradient = ctx.createRadialGradient(
            x - radius * treeScale * 0.25,
            y - radius * treeScale * 0.25,
            2,
            x, y, radius * treeScale
        );

        gradient.addColorStop(0, "#302438");
        gradient.addColorStop(0.7, "#17131e");
        gradient.addColorStop(1, "#08070d");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius * treeScale, 0, TAU);
        ctx.fill();
    }

    // Roots spreading across the ground
    ctx.strokeStyle = "#211923";
    ctx.lineWidth = 15 * treeScale;

    for (let i = 0; i < 5; i++) {
        const side = i % 2 === 0 ? 1 : -1;

        ctx.beginPath();
        ctx.moveTo(trunkX, groundY - 15 * treeScale);
        ctx.quadraticCurveTo(
            trunkX + side * 35 * treeScale,
            groundY + 5 * treeScale,
            trunkX + side * (90 + i * 9) * treeScale,
            groundY + 12 * treeScale
        );
        ctx.stroke();
    }

    ctx.restore();

    return { trunkX, groundY, treeScale };
}

// DRAGONSLAYER - WIDE, HEAVY SWORD

function drawDragonslayer(x, y, scale) {
    ctx.save();

    // The sword leans against the tree.
    ctx.translate(x, y);
    ctx.rotate(-0.43);
    ctx.scale(scale, scale);

    // Blade shadow
    ctx.fillStyle = "#08070b";
    ctx.beginPath();
    ctx.moveTo(-35, 4);
    ctx.lineTo(35, 4);
    ctx.lineTo(43, 370);
    ctx.lineTo(0, 420);
    ctx.lineTo(-43, 370);
    ctx.closePath();
    ctx.fill();

    // Massive blade
    const steel = ctx.createLinearGradient(-36, 0, 36, 0);
    steel.addColorStop(0, "#25232b");
    steel.addColorStop(0.16, "#77717b");
    steel.addColorStop(0.32, "#34313a");
    steel.addColorStop(0.52, "#17151b");
    steel.addColorStop(0.83, "#5e5964");
    steel.addColorStop(1, "#211f27");

    ctx.fillStyle = steel;

    ctx.beginPath();
    ctx.moveTo(-32, 0);
    ctx.lineTo(32, 0);
    ctx.lineTo(38, 365);
    ctx.lineTo(0, 407);
    ctx.lineTo(-38, 365);
    ctx.closePath();
    ctx.fill();

    // Blade edge highlights
    ctx.strokeStyle = "#99929b";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(-29, 12);
    ctx.lineTo(-33, 360);
    ctx.lineTo(0, 397);
    ctx.stroke();

    ctx.strokeStyle = "#504b56";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(29, 12);
    ctx.lineTo(33, 360);
    ctx.stroke();

    // Dark central groove
    ctx.fillStyle = "#111016";
    ctx.beginPath();
    ctx.moveTo(-10, 15);
    ctx.lineTo(10, 15);
    ctx.lineTo(13, 355);
    ctx.lineTo(0, 380);
    ctx.lineTo(-13, 355);
    ctx.closePath();
    ctx.fill();

    // Crossguard
    ctx.fillStyle = "#28242d";
    ctx.fillRect(-52, -8, 104, 17);

    ctx.strokeStyle = "#817783";
    ctx.lineWidth = 2;
    ctx.strokeRect(-52, -8, 104, 17);

    // Large handle
    const handle = ctx.createLinearGradient(-10, 0, 10, 0);
    handle.addColorStop(0, "#332b2b");
    handle.addColorStop(0.5, "#9a8872");
    handle.addColorStop(1, "#30272a");

    ctx.fillStyle = handle;
    ctx.fillRect(-9, -100, 18, 94);

    // Handle wrapping
    ctx.strokeStyle = "#514344";
    ctx.lineWidth = 3;

    for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(-9, -95 + i * 11);
        ctx.lineTo(9, -85 + i * 11);
        ctx.stroke();
    }

    // Pommel
    ctx.fillStyle = "#1b1920";
    ctx.beginPath();
    ctx.arc(0, -105, 15, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = "#79717c";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
}

// GROUND

function drawGround(cx, groundY, time) {
    const gradient = ctx.createLinearGradient(
        0, groundY - 35, 0, H
    );

    gradient.addColorStop(0, "#21182b");
    gradient.addColorStop(1, "#030207");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, groundY - 20, W, H - groundY + 20);

    for (let i = 0; i < 1600; i++) {
        const x = rand(i + 3000) * W;
        const y = groundY + (rand(i + 4000) - 0.5) * 45;

        const shimmer = 0.3 + 0.7 *
            (0.5 + 0.5 * Math.sin(time / 500 + i));

        dot(
            x, y,
            i % 4 === 0 ? "#987bc0" : "#aaa0bd",
            0.5 + rand(i + 5000),
            shimmer * 0.6
        );
    }
}

// HELLEBORE

function drawStem(cx, baseY, flowerY, time, scale) {
    ctx.save();

    ctx.strokeStyle = "#668c8c";
    ctx.lineWidth = 5 * scale;

    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.quadraticCurveTo(
        cx - 18 * scale,
        (baseY + flowerY) / 2,
        cx,
        flowerY + 35 * scale
    );
    ctx.stroke();

    ctx.strokeStyle = "#a4b4a0";
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();

    ctx.restore();
}

function drawLeaf(cx, cy, angle, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    const gradient = ctx.createLinearGradient(0, -15, 0, 15);
    gradient.addColorStop(0, "#a0b0a0");
    gradient.addColorStop(0.5, "#567c79");
    gradient.addColorStop(1, "#263d43");

    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(35, -30, 85, 0);
    ctx.quadraticCurveTo(35, 28, 0, 0);
    ctx.fill();

    ctx.strokeStyle = "#b1b3a2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(82, 0);
    ctx.stroke();

    ctx.restore();
}

function drawPetal(cx, cy, angle, progress, index, time, scale) {
    const length = 125 * scale * progress;
    const maxWidth = 49 * scale * progress;

    const rotation = angle + 0.34;

    for (let i = 0; i < 1800; i++) {
        const t = rand(i + index * 7000);
        const across = rand(i + index * 9000) * 2 - 1;

        const shape = Math.pow(Math.sin(Math.PI * t), 0.7);

        const px = t * length;
        const py = across * maxWidth * shape;

        const x = cx + px * Math.cos(rotation) -
            py * Math.sin(rotation);

        const y = cy + px * Math.sin(rotation) +
            py * Math.cos(rotation);

        const colorChoice = rand(i + index * 11000);

        let color;

        if (colorChoice < 0.3) color = "#5145ad";
        else if (colorChoice < 0.58) color = "#7161d4";
        else if (colorChoice < 0.82) color = "#9581e8";
        else color = "#c1a4e8";

        const sparkle = 0.5 + 0.5 *
            Math.sin(time / 450 + i * 0.03);

        dot(
            x, y,
            color,
            0.6 + colorChoice * 1.1,
            0.45 + sparkle * 0.5,
            colorChoice > 0.97 ? 7 : 0
        );
    }
}

function drawFlower(cx, cy, progress, time, scale) {
    for (let i = 0; i < 5; i++) {
        const angle = -Math.PI / 2 + i * TAU / 5;

        drawPetal(cx, cy, angle, progress, i, time, scale);
    }

    for (let i = 0; i < 5; i++) {
        const angle = -Math.PI / 2 + i * TAU / 5 + 0.32;

        drawPetal(
            cx, cy, angle,
            progress * 0.88,
            i + 10,
            time,
            scale * 0.72
        );
    }

    // Glowing center
    for (let i = 0; i < 260; i++) {
        const angle = rand(i + 60000) * TAU;
        const radius = rand(i + 61000) * 23 * progress * scale;

        dot(
            cx + Math.cos(angle) * radius,
            cy + Math.sin(angle) * radius,
            i % 3 === 0 ? "#f1c5e7" : "#e1a9d9",
            1 + rand(i + 62000),
            0.9,
            5
        );
    }
}

// SACRIFICE SYMBOL

function drawSacrifice(x, y, size, time) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);

    ctx.strokeStyle = "#a52b4d";
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.45 + Math.sin(time / 800) * 0.15;
    ctx.shadowBlur = 14;
    ctx.shadowColor = "#c1264e";

    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(-14, -12);
    ctx.lineTo(-26, 0);
    ctx.lineTo(-9, 7);
    ctx.lineTo(-17, 28);
    ctx.lineTo(0, 15);
    ctx.lineTo(17, 28);
    ctx.lineTo(9, 7);
    ctx.lineTo(26, 0);
    ctx.lineTo(14, -12);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
}

// FLOATING FEATHERS

function drawFeathers(time) {
    for (let i = 0; i < 14; i++) {
        const cycle = (time / 9000 + i / 14) % 1;

        const x = rand(i + 70000) * W +
            Math.sin(time / 1000 + i) * 25;

        const y = cycle * H;
        const size = 8 + rand(i + 71000) * 12;

        ctx.save();
        ctx.translate(x % W, y);
        ctx.rotate(Math.sin(time / 900 + i) * 0.7);
        ctx.globalAlpha = Math.sin(cycle * Math.PI) * 0.65;

        ctx.fillStyle = "#17121e";
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.quadraticCurveTo(
            size, 0, 0, size
        );
        ctx.quadraticCurveTo(
            -size, 0, 0, -size
        );
        ctx.fill();

        ctx.strokeStyle = "#75638c";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(0, size);
        ctx.stroke();

        ctx.restore();
    }
}

// THORNY VINES

function drawVines(time) {
    ctx.save();

    const corners = [
        [0, 0, 1, 1],
        [W, 0, -1, 1],
        [0, H, 1, -1],
        [W, H, -1, -1]
    ];

    for (const [x, y, dx, dy] of corners) {
        ctx.strokeStyle = "#33243d";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(
            x + dx * W * 0.06,
            y + dy * H * 0.08,
            x + dx * W * 0.1,
            y + dy * H * 0.18,
            x + dx * W * 0.17,
            y + dy * H * 0.23
        );
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const t = i / 8;
            const px = x + dx * W * 0.17 * t;
            const py = y + dy * H * 0.23 * t;

            ctx.fillStyle = "#59405f";
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px + dx * 12, py + dy * 12);
            ctx.lineTo(px + dx * 3, py + dy * 3);
            ctx.fill();
        }
    }

    ctx.restore();
}

// BUTTERFLY

function drawButterfly(x, y, time) {
    const flap = Math.sin(time / 90) * 5;

    ctx.save();
    ctx.fillStyle = "#c6a5ed";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#bda2ff";

    ctx.beginPath();
    ctx.ellipse(x - 7, y - flap, 7, 10, -0.4, 0, TAU);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(x + 7, y + flap, 7, 10, 0.4, 0, TAU);
    ctx.fill();

    ctx.restore();
}

// MAIN SCENE

function drawScene(time) {
    ctx.clearRect(0, 0, W, H);

    drawSky(time);
    drawEclipse(time);

    const tree = drawTree(time);

    const groundY = H * 0.81;

    drawGround(W * 0.55, groundY, time);

    // Flower is large and sits beneath the tree.
    const flowerX = W * 0.63;
    const flowerY = H * 0.59;

    const scale = Math.min(W / 1000, H / 760);
    const bloom = smooth(Math.min(1, time / 5200));

    // Symbol behind the flower
    drawSacrifice(
        flowerX,
        flowerY - 5 * scale,
        scale * 1.8,
        time
    );

    // Plant stem and leaves
    drawStem(
        flowerX,
        groundY,
        flowerY,
        time,
        scale
    );

    drawLeaf(
        flowerX - 5 * scale,
        H * 0.71,
        -0.5,
        scale
    );

    drawLeaf(
        flowerX + 4 * scale,
        H * 0.74,
        0.35,
        scale
    );

    drawLeaf(
        flowerX - 3 * scale,
        H * 0.77,
        -0.25,
        scale * 0.8
    );

    // Flower
    drawFlower(
        flowerX,
        flowerY,
        bloom,
        time,
        scale
    );

    // Sword rests beside the flower, leaning toward the tree.
    drawDragonslayer(
        tree.trunkX + 115 * scale,
        H * 0.48,
        scale * 0.88
    );

    drawButterfly(
        flowerX - 135 * scale + Math.sin(time / 800) * 20,
        flowerY - 120 * scale + Math.cos(time / 500) * 12,
        time
    );

    drawFeathers(time);
    drawVines(time);
}

function animate(timestamp) {
    if (startTime === null) startTime = timestamp;

    const elapsed = timestamp - startTime;

    drawScene(elapsed);

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);