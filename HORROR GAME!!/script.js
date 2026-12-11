const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let width, height;
let cameraX = 0;
const keys = {};
let doorOpen = false;
let doorOpenAmount = 0;
let jumpscareActive = false;
let jumpscareTriggered = false;
let jumpscareTimer = 0;
const jumpscareImage = new Image();
jumpscareImage.src = "spooky.jpg";


const player = {
    x: 0,
    y: 0,
    speed: 220,
    moving: false,
    facing: 1
};
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    if (player.x === 0) {
        player.x = width / 2;
        player.y = height * 0.83;
    } else {
        player.x = Math.max(25, Math.min(width - 25, player.x));
        player.y = height * 0.83;
    }
}
window.addEventListener("resize", resize);
resize();

window.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e => {
    keys[e.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {
    Object.keys(keys).forEach(k => keys[k] = false);
});

function drawHallway() {
    ctx.fillStyle = "#111414";
    ctx.fillRect(0, 0, width, height);

    const ceiling = ctx.createLinearGradient(0, 0, 0, height * 0.25);
    ceiling.addColorStop(0, "#080a0a");
    ceiling.addColorStop(1, "#303333");

    ctx.fillStyle = ceiling;
    ctx.fillRect(0, 0, width, height * 0.25);

    const wall = ctx.createLinearGradient(0, 0, 0, height * 0.75);
    wall.addColorStop(0, "#393d3c");
    wall.addColorStop(1, "#171a1a");

    ctx.fillStyle = wall;
    ctx.fillRect(0, height * 0.25, width, height * 0.5);

    const floor = ctx.createLinearGradient(0, height * 0.65, 0, height);
    floor.addColorStop(0, "#444746");
    floor.addColorStop(1, "#101212");

    ctx.fillStyle = floor;
    ctx.fillRect(0, height * 0.65, width, height * 0.35);

    
    ctx.strokeStyle = "rgba(0,0,0,0.65)";
    ctx.lineWidth = 5;

    ctx.beginPath();
    ctx.moveTo(0, height * 0.25);
    ctx.lineTo(width * 0.5, height * 0.43);
    ctx.lineTo(width, height * 0.25);

    ctx.moveTo(0, height * 0.85);
    ctx.lineTo(width * 0.5, height * 0.62);
    ctx.lineTo(width, height * 0.85);
    ctx.stroke();

   
    for (let x = -100; x < width + 100; x += 180) {
        ctx.strokeStyle = "#202424";
        ctx.lineWidth = 4;

        ctx.strokeRect(
            x - cameraX % 180,
            height * 0.3,
            145,
            height * 0.34
        );
    }

    
const doorWidth = width * 0.19;
const doorHeight = height * 0.39;
const doorX = width / 2 - doorWidth / 2;
const doorY = height * 0.25;

ctx.fillStyle = "#020303";
ctx.fillRect(doorX, doorY, doorWidth, doorHeight);

ctx.strokeStyle = "#494b48";
ctx.lineWidth = 8;
ctx.strokeRect(doorX, doorY, doorWidth, doorHeight);

const remainingWidth = doorWidth * (1 - doorOpenAmount);

ctx.fillStyle = "#343936";
ctx.fillRect(
    doorX,
    doorY,
    remainingWidth,
    doorHeight
);

if (doorOpenAmount < 0.85) {
    ctx.fillStyle = "#a5a18e";
    ctx.beginPath();
    ctx.arc(
        doorX + remainingWidth - 15,
        doorY + doorHeight * 0.55,
        4,
        0,
        Math.PI * 2
    );
    ctx.fill();
}


   
    const light = ctx.createRadialGradient(
        width / 2,
        height * 0.42,
        5,
        width / 2,
        height * 0.42,
        width * 0.5
    );

    light.addColorStop(0, "rgba(165,175,165,0.13)");
    light.addColorStop(1, "rgba(165,175,165,0)");

    ctx.fillStyle = light;
    ctx.fillRect(0, 0, width, height);
}

function drawHospitalDetails(time) {

    
    const shift = ((cameraX * 0.2) % 180 + 180) % 180;

    for (let side of [0, 1]) {

        const baseX = side === 0
            ? width * 0.10 - shift
            : width * 0.80 - shift;

        const y = height * 0.49;

        ctx.fillStyle = "#202625";
        ctx.fillRect(baseX - 18, height * 0.27, 7, height * 0.37);

        ctx.fillStyle = "#555b57";
        ctx.fillRect(baseX - 16, height * 0.27, 2, height * 0.37);

        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = "#111515";
            ctx.fillRect(
                baseX - 22,
                height * 0.32 + i * height * 0.085,
                15,
                5
            );
        }

        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(baseX - 3, y + 5, 95, 58);

        const radiator = ctx.createLinearGradient(
            baseX, y, baseX + 90, y
        );

        radiator.addColorStop(0, "#343b38");
        radiator.addColorStop(0.5, "#656a64");
        radiator.addColorStop(1, "#252a28");

        ctx.fillStyle = radiator;
        ctx.fillRect(baseX, y, 90, 52);

        ctx.strokeStyle = "#171c1a";
        ctx.lineWidth = 3;
        ctx.strokeRect(baseX, y, 90, 52);

        for (let i = 1; i < 8; i++) {
            const finX = baseX + i * 11;

            ctx.strokeStyle = "#252b28";
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.moveTo(finX, y + 4);
            ctx.lineTo(finX, y + 48);
            ctx.stroke();

            ctx.strokeStyle = "rgba(170,175,165,0.15)";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(finX + 3, y + 5);
            ctx.lineTo(finX + 3, y + 46);
            ctx.stroke();
        }

        ctx.fillStyle = "#353c38";
        ctx.fillRect(baseX + 5, y + 52, 7, 17);
        ctx.fillRect(baseX + 78, y + 52, 7, 17);

        ctx.fillStyle = "#171c1b";
        ctx.fillRect(baseX + 5, y - 52, 78, 30);

        ctx.strokeStyle = "#62665f";
        ctx.lineWidth = 2;
        ctx.strokeRect(baseX + 5, y - 52, 78, 30);

        ctx.fillStyle = "#a0a49a";
        ctx.font = "10px Arial";
        ctx.textAlign = "center";
        ctx.fillText("WARD 04", baseX + 44, y - 33);
    }

    const flicker = Math.random() > 0.99 ? 0.02 : 0.08;

    for (let i = 0; i < 3; i++) {
        const lightX = width * (0.2 + i * 0.3);

        ctx.fillStyle = "#242a28";
        ctx.fillRect(lightX - 45, height * 0.08, 90, 9);

        ctx.fillStyle = `rgba(190,200,185,${flicker})`;
        ctx.fillRect(lightX - 38, height * 0.085, 76, 4);
    }
}

function drawWallDamage(time) {
    for (let i = 0; i < 35; i++) {

        const x = (i * 97 + 35) % width;
        const y = height * 0.27 + (i * 43) % (height * 0.31);

        const stainHeight = 15 + (i % 6) * 12;

        const gradient = ctx.createLinearGradient(
            x, y, x, y + stainHeight
        );

        gradient.addColorStop(0, "rgba(15,22,19,0.25)");
        gradient.addColorStop(1, "rgba(15,22,19,0)");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            x,
            y,
            3 + (i % 4),
            stainHeight
        );
    }
    for (let i = 0; i < 45; i++) {

        const x = (i * 139 + 70) % width;
        const y = height * 0.29 + (i * 53) % (height * 0.30);

        ctx.fillStyle = `rgba(135,140,130,${0.035 + (i % 4) * 0.015})`;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 12 + i % 12, y - 4);
        ctx.lineTo(x + 20 + i % 9, y + 5);
        ctx.lineTo(x + 8, y + 12 + i % 8);
        ctx.closePath();
        ctx.fill();
    }

    const mould = ctx.createLinearGradient(
        0,
        height * 0.52,
        0,
        height * 0.65
    );

    mould.addColorStop(0, "rgba(10,16,13,0)");
    mould.addColorStop(1, "rgba(5,10,8,0.55)");

    ctx.fillStyle = mould;
    ctx.fillRect(
        0,
        height * 0.52,
        width,
        height * 0.13
    );

    ctx.strokeStyle = "rgba(8,12,11,0.55)";
    ctx.lineWidth = 1.5;

    for (let i = 0; i < 16; i++) {

        const x = (i * 113 + 20) % width;
        const y = height * 0.31 + (i * 37) % (height * 0.25);

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 4, y + 9);
        ctx.lineTo(x + 3, y + 17);
        ctx.lineTo(x - 2, y + 25);
        ctx.stroke();
    }
}

function drawFog(time) {
    for (let i = 0; i < 8; i++) {
        const x = width / 2 + Math.sin(time * 0.0003 + i) * width * 0.35;
        const y = height * (0.42 + i * 0.055);

        const fog = ctx.createRadialGradient(x, y, 5, x, y, 260);

        fog.addColorStop(0, "rgba(190,195,192,0.15)");
        fog.addColorStop(1, "rgba(190,195,192,0)");

        ctx.fillStyle = fog;
        ctx.fillRect(x - 260, y - 260, 520, 520);
    }
}

function drawDecay(time) {
    for (let i = 0; i < 18; i++) {
        const x = (i * 173 + 40) % width;
        const y = height * 0.28 + (i * 47) % (height * 0.3);

        ctx.fillStyle = `rgba(5, 8, 8, ${0.08 + (i % 4) * 0.025})`;

        ctx.beginPath();
        ctx.ellipse(x, y, 18 + i % 20, 8 + i % 12, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.strokeStyle = "rgba(5, 7, 7, 0.55)";
    ctx.lineWidth = 2;

    for (let i = 0; i < 12; i++) {
        const x = (i * 137 + 30) % width;
        const y = height * 0.7 + (i * 31) % (height * 0.25);

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 15, y + 8);
        ctx.lineTo(x + 25, y + 5);
        ctx.lineTo(x + 38, y + 17);
        ctx.stroke();
    }
    const flicker = Math.random() > 0.985 ? 0.015 : 0.12;

    ctx.fillStyle = `rgba(190, 200, 195, ${flicker})`;
    ctx.fillRect(width * 0.35, 0, width * 0.3, height * 0.65);
}




function drawPlayer(time) {
    const x = player.x;
    const ground = player.y;

    const movement = player.moving
        ? Math.sin(time * 0.015) * 5
        : 0;

    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.beginPath();
    ctx.ellipse(x, ground, 25, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#111313";

    ctx.fillRect(
        x - 12,
        ground - 42 + movement,
        10,
        42 - movement
    );

    ctx.fillRect(
        x + 3,
        ground - 42 - movement,
        10,
        42 + movement
    );

    ctx.fillStyle = "#242827";
    ctx.fillRect(x - 17, ground - 95, 34, 55);

    ctx.fillStyle = "#202323";
    ctx.beginPath();
    ctx.arc(x, ground - 108, 13, 0, Math.PI * 2);
    ctx.fill();
}

function drawInteractionPrompt() {

    const nearDoor =
        Math.abs(player.x - width / 2) < width * 0.14 &&
        player.y <= height * 0.76;

    if (nearDoor && !doorOpen) {

        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(
            width / 2 - 115,
            height * 0.91,
            230,
            42
        );

        ctx.fillStyle = "#e0e0d8";
        ctx.font = "16px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "PRESS E TO INTERACT",
            width / 2,
            height * 0.91 + 27
        );
    }
}
   
let lastTime = 0;
   
function drawJumpscare() {

    if (!jumpscareActive) return;

    if (jumpscareTimer < 0.45) {

        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, width, height);

        if (jumpscareImage.complete && jumpscareImage.naturalWidth > 0) {
            ctx.drawImage(jumpscareImage, 0, 0, width, height);
        }

    } 
    
    else {

        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = "#a00000";
        ctx.font = "bold 42px Georgia";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "BIG MISTAKE...",
            width / 2,
            height / 2
        );
    }
}



function draw(time = 0) {

    const delta = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    player.moving = false;

    let moveX = 0;
    let moveY = 0;

    if (keys["a"] || keys["arrowleft"]) {
        moveX -= 1;
        player.facing = -1;
    }

    if (keys["d"] || keys["arrowright"]) {
        moveX += 1;
        player.facing = 1;
    }

    if (keys["w"] || keys["arrowup"]) {
        moveY -= 1;
    }

    if (keys["s"] || keys["arrowdown"]) {
        moveY += 1;
    }

    const length = Math.hypot(moveX, moveY);

    if (length > 0) {
        moveX /= length;
        moveY /= length;
        player.moving = true;
    }

    player.x += moveX * player.speed * delta;
    player.y += moveY * player.speed * delta;

    player.x = Math.max(25, Math.min(width - 25, player.x));

    player.y = Math.max(
        height * 0.70,
        Math.min(height * 0.91, player.y)
    
    );
const nearDoor =
    Math.abs(player.x - width / 2) < width * 0.14 &&
    player.y <= height * 0.76;

if (nearDoor && keys["e"]) {
    doorOpen = true;
}

if (doorOpen) {
    doorOpenAmount = Math.min(
        doorOpenAmount + delta * 0.8,
        1
    );
}
if (
    doorOpenAmount >= 1 &&
    player.y <= height * 0.705 &&
    Math.abs(player.x - width / 2) < width * 0.14 &&
    !jumpscareTriggered
) {
    jumpscareActive = true;
    jumpscareTriggered = true;
    jumpscareTimer = 0;
}

if (jumpscareActive) {
    jumpscareTimer += delta;
}
    drawHallway();
drawWallDamage(time);
drawHospitalDetails(time);
drawDecay(time);
drawFog(time);
drawPlayer(time);
drawInteractionPrompt();
drawJumpscare();

    requestAnimationFrame(draw);
}

requestAnimationFrame(draw);



