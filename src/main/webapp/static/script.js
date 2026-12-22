const form = document.getElementById("pointForm");
const graphForm = document.getElementById("graphForm");
const error = document.getElementById("error");
const radiusButtons = form.querySelectorAll("button[type=button]");
const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

const center = canvas.width / 2;
const unit = center / 6;
const px = x => center + x * unit;
const py = y => center - y * unit;

function drawArea(r) {
    ctx.fillStyle = "#d158b3";
    ctx.beginPath();
    ctx.moveTo(px(-r), py(0));
    ctx.lineTo(px(0), py(r / 2));
    ctx.arc(center, center, r * unit / 2, -Math.PI / 2, 0);
    ctx.lineTo(px(r / 2), py(-r));
    ctx.lineTo(px(0), py(-r));
    ctx.lineTo(center, center);
    ctx.closePath();
    ctx.fill();
}

function drawAxes(r) {
    const end = canvas.width - 22;
    ctx.strokeStyle = ctx.fillStyle = "#000";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, center);
    ctx.lineTo(end, center);
    ctx.lineTo(end - 14, center - 8);
    ctx.moveTo(end, center);
    ctx.lineTo(end - 14, center + 8);
    ctx.moveTo(center, end);
    ctx.lineTo(center, 22);
    ctx.lineTo(center - 8, 36);
    ctx.moveTo(center, 22);
    ctx.lineTo(center + 8, 36);
    ctx.stroke();

    ctx.font = r === 1 ? "22px Arial" : "26px Arial";
    ctx.textAlign = "left";
    ctx.fillText("x", end - 16, center - 18);
    ctx.fillText("y", center + 18, 38);
    const marks = [[-r, "−R"], [-r / 2, "−R/2"], [r / 2, "R/2"], [r, "R"]];
    for (const [value, label] of marks) {
        ctx.fillRect(px(value) - 1, center - 8, 2, 16);
        ctx.fillRect(center - 8, py(value) - 1, 16, 2);
        ctx.textAlign = r === 1 && value === -1 ? "right" : "center";
        ctx.fillText(label, px(value), center - 12);
        ctx.textAlign = "left";
        ctx.fillText(label, center + 14, py(value) + 5);
    }
}

function draw() {
    const r = Number(form.elements.r.value) || 5;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawArea(r);
    drawAxes(r);
    for (const row of document.querySelectorAll("tr.hit, tr.miss")) {
        const x = Number(row.cells[0].textContent);
        const y = Number(row.cells[1].textContent);
        ctx.beginPath();
        ctx.arc(px(x), py(y), 9, 0, 2 * Math.PI);
        ctx.fillStyle = row.classList.contains("hit") ? "green" : "red";
        ctx.fill();
    }
}

for (const button of radiusButtons) {
    button.onclick = () => {
        form.elements.r.value = button.value;
        for (const other of radiusButtons) {
            other.setAttribute("aria-pressed", String(other === button));
        }
        error.textContent = "";
        draw();
    };
}

form.oninput = () => error.textContent = "";
form.onsubmit = event => {
    const y = form.elements.y.value.trim().replace(",", ".");
    if (!form.elements.x.value) {
        error.textContent = "Выберите X.";
    } else if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(y) || Number(y) <= -5 || Number(y) >= 3) {
        error.textContent = "Введите число больше −5 и меньше 3.";
    } else if (!form.elements.r.value) {
        error.textContent = "Выберите радиус R.";
    } else {
        form.elements.y.value = y;
        return;
    }
    event.preventDefault();
};

canvas.onclick = event => {
    const r = form.elements.r.value;
    if (!r) {
        error.textContent = "Нельзя определить координаты. Сначала выберите R.";
        return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * canvas.width / rect.width;
    const y = (event.clientY - rect.top) * canvas.height / rect.height;
    graphForm.elements.x.value = ((x - center) / unit).toFixed(3);
    graphForm.elements.y.value = ((center - y) / unit).toFixed(3);
    graphForm.elements.r.value = r;
    graphForm.submit();
};

draw();
