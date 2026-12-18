const questions = [
    {
        id: 1,
        module: "MODULE 01",
        tag: "TIMING & SPACING",
        q: "In animation, what distinguishes Timing from Spacing?",
        options: [
            "Timing is how fast an action occurs (number of frames), while Spacing is the distance between each frame.",
            "Timing controls ball color, while Spacing controls canvas width.",
            "Timing sets weight in kilograms, while Spacing sets floor friction.",
            "Timing is only used in 3D, while Spacing is only used in 2D."
        ],
        correct: 0,
        tip: "Module 01: Timing = number of frames (speed); Spacing = distance between frames (acceleration/deceleration)."
    },
    {
        id: 2,
        module: "MODULE 01",
        tag: "SLOW IN & SLOW OUT",
        q: "Why are frames spaced closely together near the peak (apex) of a bounce?",
        options: [
            "Because the ball moves fastest at the apex.",
            "Because gravity decelerates the ball near the apex (Slow In & Slow Out).",
            "Because the ball bounces off the ceiling.",
            "Because spacing is always equal at every height."
        ],
        correct: 1,
        tip: "Near the apex, gravity slows the ball down, producing close frame spacing."
    },
    {
        id: 3,
        module: "MODULE 01",
        tag: "IMPACT SPEED",
        q: "Where is frame spacing widest during a vertical drop and bounce?",
        options: [
            "At the very top peak of the bounce.",
            "When the ball sits still on the floor.",
            "Right before hitting the ground and just after rebound when speed peaks.",
            "Only when onion skinning is turned off."
        ],
        correct: 2,
        tip: "As the ball accelerates downward toward the floor, velocity increases and frames are spaced wider apart."
    },
    {
        id: 4,
        module: "MODULE 01",
        tag: "ONION SKIN",
        q: "What does toggling 'Onion Skin' in the Timing & Spacing simulator help you inspect?",
        options: [
            "The frame spacing trail along the ball's path.",
            "The audio volume of the bounce.",
            "The HTML file size.",
            "The gravity slider limit."
        ],
        correct: 0,
        tip: "Onion Skin reveals the spacing trail between frames so you can check motion smoothness."
    },
    {
        id: 5,
        module: "MODULE 02",
        tag: "CONSTANT VOLUME",
        q: "According to the Constant Volume Rule, what happens when a ball squashes vertically on impact?",
        options: [
            "It shrinks smaller so it looks lighter.",
            "It expands horizontally to preserve constant volume.",
            "It stretches straight up into a line.",
            "Its volume doubles permanently."
        ],
        correct: 1,
        tip: "Module 02: Flattening vertically requires expanding horizontally so mass/volume stays consistent."
    },
    {
        id: 6,
        module: "MODULE 02",
        tag: "MATERIAL RIGIDITY",
        q: "Which object represents 0% rigid mass (no squash or stretch deformation) on impact?",
        options: [
            "Rubber Ball",
            "Basketball",
            "Bowling Ball",
            "Foam Ball"
        ],
        correct: 2,
        tip: "A heavy bowling ball stays rigid (0% deformation), whereas a rubber ball has high elasticity."
    },
    {
        id: 7,
        module: "MODULE 02",
        tag: "STRETCH POSE",
        q: "When does the ball show a Stretch Pose along its path of motion?",
        options: [
            "Right before impact and immediately after rebound at higher speed.",
            "Only after it stops moving completely.",
            "At the highest apex with zero speed.",
            "Only when gravity is set to zero."
        ],
        correct: 0,
        tip: "The ball stretches along its motion path right before impact and right after rebound."
    },
    {
        id: 8,
        module: "MODULE 03",
        tag: "PARABOLIC ARCS",
        q: "What trajectory shape is formed when forward horizontal momentum combines with gravity?",
        options: [
            "A straight horizontal line.",
            "A parabolic arc (inverted U curve).",
            "A square wave.",
            "A vertical line only."
        ],
        correct: 1,
        tip: "Module 03: Forward momentum + vertical gravity creates smooth parabolic arcs."
    },
    {
        id: 9,
        module: "MODULE 03",
        tag: "ENERGY DECAY",
        q: "Due to energy decay and friction, how do consecutive bounces behave?",
        options: [
            "Each bounce becomes higher and wider.",
            "Each subsequent arc becomes lower and shorter until stopping.",
            "The ball never loses energy.",
            "The ball only bounces once and disappears."
        ],
        correct: 1,
        tip: "Each impact loses kinetic energy, making subsequent arcs lower and shorter until the ball stops."
    },
    {
        id: 10,
        module: "MODULE 03",
        tag: "FORWARD MOMENTUM",
        q: "Increasing Forward Momentum in the trajectory simulator mainly affects:",
        options: [
            "How far the ball travels horizontally across each bounce.",
            "The color of the navigation bar.",
            "Turning a bowling ball into a rubber ball.",
            "Removing the ground line."
        ],
        correct: 0,
        tip: "Higher forward momentum pushes the ball further horizontally across its parabolic bounces."
    }
];

const chosen = Array(questions.length).fill(null);
let currentFilter = "ALL";

const quizList = document.getElementById("quizList");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");

function renderQuestions() {
    quizList.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    questions.forEach((item, idx) => {
        if (currentFilter !== "ALL" && item.module !== currentFilter) return;

        const picked = chosen[idx];
        const answered = picked !== null;
        const isRight = picked === item.correct;

        const card = document.createElement("div");
        card.className = "quiz-card scroll-reveal-item is-visible";
        if (answered) {
            card.classList.add(isRight ? "is-right" : "is-wrong");
        }

        const optionsHtml = item.options.map((opt, oIdx) => {
            let cls = "opt-btn";
            if (answered) {
                if (oIdx === item.correct) cls += " right";
                else if (oIdx === picked) cls += " wrong";
            }
            return `
                <button type="button" class="${cls}" onclick="pickAnswer(${idx}, ${oIdx})" ${answered ? "disabled" : ""}>
                    <span class="opt-key">${letters[oIdx]}</span>
                    <span>${opt}</span>
                </button>
            `;
        }).join("");

        const feedbackHtml = answered
            ? `<div class="q-feedback ${isRight ? "ok" : "bad"}">
                    <strong>${isRight ? "Correct ✓" : "Not quite ✕"}</strong>
                    <span>${item.tip}</span>
               </div>`
            : "";

        card.innerHTML = `
            <div class="card-meta">
                <span class="mod-num">Q${String(item.id).padStart(2, "0")} • ${item.module}</span>
                <span class="mod-tag">${item.tag}</span>
            </div>
            <h3>${item.q}</h3>
            <div class="opts-grid">${optionsHtml}</div>
            ${feedbackHtml}
        `;

        quizList.appendChild(card);
    });

    updateCounters();
}

function pickAnswer(qIdx, oIdx) {
    if (chosen[qIdx] !== null) return;
    chosen[qIdx] = oIdx;
    renderQuestions();
}

function updateCounters() {
    const count = chosen.filter(v => v !== null).length;
    const score = chosen.reduce((sum, v, i) => sum + (v === questions[i].correct ? 1 : 0), 0);
    progressText.textContent = `Answered: ${count} / ${questions.length}`;
    scoreText.textContent = `Score: ${score}`;
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderQuestions();
    });
});

document.getElementById("finishBtn").addEventListener("click", () => {
    const remaining = chosen.filter(v => v === null).length;
    if (remaining > 0) {
        alert(`Please answer all 10 questions first (${remaining} left).`);
        return;
    }

    let total = 0, m1 = 0, m2 = 0, m3 = 0;
    questions.forEach((q, i) => {
        if (chosen[i] === q.correct) {
            total++;
            if (q.module === "MODULE 01") m1++;
            if (q.module === "MODULE 02") m2++;
            if (q.module === "MODULE 03") m3++;
        }
    });

    document.getElementById("finalScoreBox").textContent = `${total} / 10`;
    document.getElementById("m1Result").textContent = `${m1} / 4`;
    document.getElementById("m2Result").textContent = `${m2} / 3`;
    document.getElementById("m3Result").textContent = `${m3} / 3`;
    document.getElementById("summaryHeading").textContent =
        total >= 8 ? "Awesome Work! 🎉" : total >= 5 ? "Good Job! ✨" : "Keep Practicing 💪";

    const summary = document.getElementById("summaryCard");
    summary.classList.remove("hidden");
    summary.classList.add("is-visible");
    summary.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("resetBtn").addEventListener("click", () => {
    for (let i = 0; i < chosen.length; i++) chosen[i] = null;
    currentFilter = "ALL";
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === "ALL"));
    document.getElementById("summaryCard").classList.add("hidden");
    renderQuestions();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("show");
});

renderQuestions();

// ==========================================
// INTERACTIVE BOUNCING BALL ARC TRANSITION
// ==========================================
(function initBallPageTransition() {
    let overlay = document.getElementById('ballTransitionOverlay');
    let tCanvas = document.getElementById('transitionCanvas');
    let labelEl = document.getElementById('transitionDestLabel');

    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'ballTransitionOverlay';
        overlay.setAttribute('aria-hidden', 'true');

        tCanvas = document.createElement('canvas');
        tCanvas.id = 'transitionCanvas';

        const hud = document.createElement('div');
        hud.className = 'transition-hud';
        hud.innerHTML = `<span class="gold-dot"></span><span id="transitionDestLabel">Loading Animation Lab...</span>`;

        overlay.appendChild(tCanvas);
        overlay.appendChild(hud);
        document.body.appendChild(overlay);
        labelEl = document.getElementById('transitionDestLabel');
    }

    const tCtx = tCanvas.getContext('2d');
    let animId = null;
    let isNavigating = false;
    let pointer = { x: null, y: null, active: false };

    function resizeCanvas() {
        tCanvas.width = window.innerWidth;
        tCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    overlay.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
    });

    overlay.addEventListener('pointerleave', () => {
        pointer.active = false;
    });

    function drawBallWithSquash(x, y, r, sx, sy, glowBlur = 24) {
        tCtx.save();
        tCtx.translate(x, y);
        tCtx.scale(sx, sy);
        tCtx.shadowColor = '#a855f7';
        tCtx.shadowBlur = glowBlur;

        const grad = tCtx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r);
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.28, '#e879f9');
        grad.addColorStop(0.7, '#9333ea');
        grad.addColorStop(1, '#581c87');

        tCtx.beginPath();
        tCtx.arc(0, 0, r, 0, Math.PI * 2);
        tCtx.fillStyle = grad;
        tCtx.fill();
        tCtx.restore();
    }

    function playEnterTransition() {
        resizeCanvas();
        overlay.classList.add('active');
        labelEl.textContent = 'Ready';
        document.body.classList.add('page-loaded');

        const startTime = performance.now();
        const duration = 520;
        const tFloorY = tCanvas.height * 0.72;
        const tBall = {
            x: tCanvas.width * 0.2,
            y: tCanvas.height * 0.25,
            vx: tCanvas.width * 0.0085,
            vy: 2,
            r: 22
        };
        const tTrail = [];

        function stepEnter(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            tCtx.clearRect(0, 0, tCanvas.width, tCanvas.height);
            overlay.style.opacity = String(Math.max(0, 1 - Math.pow(progress, 1.4)));

            tBall.vy += 0.65;
            tBall.x += tBall.vx;
            tBall.y += tBall.vy;

            let sx = 1;
            let sy = 1;
            if (Math.abs(tBall.vy) > 4) {
                sy = 1 + Math.min(0.35, Math.abs(tBall.vy) * 0.014);
                sx = 1 / sy;
            }
            if (tBall.y + tBall.r >= tFloorY) {
                tBall.y = tFloorY - tBall.r;
                sx = 1.38;
                sy = 0.72;
                tBall.vy = -tBall.vy * 0.65;
            }

            tTrail.push({ x: tBall.x, y: tBall.y });
            if (tTrail.length > 10) tTrail.shift();

            if (tTrail.length > 1) {
                tCtx.beginPath();
                tCtx.setLineDash([5, 5]);
                tCtx.moveTo(tTrail[0].x, tTrail[0].y);
                for (let i = 1; i < tTrail.length; i++) {
                    tCtx.lineTo(tTrail[i].x, tTrail[i].y);
                }
                tCtx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
                tCtx.lineWidth = 2;
                tCtx.stroke();
                tCtx.setLineDash([]);
            }

            drawBallWithSquash(tBall.x, tBall.y, tBall.r, sx, sy);

            if (progress < 1) {
                animId = requestAnimationFrame(stepEnter);
            } else {
                overlay.classList.remove('active');
                overlay.style.opacity = '';
                tCtx.clearRect(0, 0, tCanvas.width, tCanvas.height);
            }
        }

        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(stepEnter);
    }

    function playExitTransition(targetHref, labelText) {
        if (isNavigating) return;
        isNavigating = true;

        resizeCanvas();
        overlay.style.opacity = '1';
        overlay.classList.add('active');
        labelEl.textContent = `Launching ${labelText}...`;

        const startTime = performance.now();
        const duration = 680;
        const tFloorY = tCanvas.height * 0.76;

        let tBall = {
            x: pointer.active && pointer.x !== null ? pointer.x : tCanvas.width * 0.16,
            y: pointer.active && pointer.y !== null ? pointer.y : tCanvas.height * 0.3,
            vx: (tCanvas.width * 0.72) / (duration / 16.67),
            vy: -7,
            r: 22
        };

        const onClickBoost = () => {
            tBall.vy = -12;
            tBall.vx *= 1.35;
        };
        overlay.addEventListener('click', onClickBoost, { once: true });

        const arcPoints = [];

        function stepExit(now) {
            const elapsed = now - startTime;
            const t = Math.min(elapsed / duration, 1);

            tCtx.clearRect(0, 0, tCanvas.width, tCanvas.height);

            tCtx.beginPath();
            tCtx.moveTo(tCanvas.width * 0.08, tFloorY);
            tCtx.lineTo(tCanvas.width * 0.92, tFloorY);
            tCtx.strokeStyle = 'rgba(168, 85, 247, 0.35)';
            tCtx.lineWidth = 2;
            tCtx.stroke();

            if (pointer.active && pointer.x !== null && pointer.y !== null) {
                tBall.vx += (pointer.x - tBall.x) * 0.0025;
                tBall.vy += (pointer.y - tBall.y) * 0.0025;
            }

            tBall.vy += 0.58;
            tBall.x += tBall.vx;
            tBall.y += tBall.vy;

            let sx = 1;
            let sy = 1;

            if (Math.abs(tBall.vy) > 3.5) {
                sy = 1 + Math.min(0.45, Math.abs(tBall.vy) * 0.018);
                sx = 1 / sy;
            }

            if (tBall.y + tBall.r >= tFloorY) {
                tBall.y = tFloorY - tBall.r;
                sx = 1.45;
                sy = 0.68;
                tBall.vy = -Math.abs(tBall.vy) * 0.75;
            }

            arcPoints.push({ x: tBall.x, y: tBall.y });
            if (arcPoints.length > 26) arcPoints.shift();

            if (arcPoints.length > 1) {
                tCtx.beginPath();
                tCtx.setLineDash([5, 5]);
                tCtx.moveTo(arcPoints[0].x, arcPoints[0].y);
                for (let i = 1; i < arcPoints.length; i++) {
                    tCtx.lineTo(arcPoints[i].x, arcPoints[i].y);
                }
                tCtx.strokeStyle = '#fde047';
                tCtx.lineWidth = 2.5;
                tCtx.stroke();
                tCtx.setLineDash([]);
            }

            const dynamicRadius = tBall.r * (1 + t * 0.55);
            drawBallWithSquash(tBall.x, tBall.y, dynamicRadius, sx, sy, 30);

            if (t < 1) {
                animId = requestAnimationFrame(stepExit);
            } else {
                window.location.href = targetHref;
            }
        }

        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(stepExit);
    }

    window.addEventListener('DOMContentLoaded', () => {
        requestAnimationFrame(playEnterTransition);
    });

    window.addEventListener('pageshow', (event) => {
        isNavigating = false;
        if (event.persisted) {
            requestAnimationFrame(playEnterTransition);
        }
    });

    document.querySelectorAll('a[href]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (
                !href ||
                href.startsWith('#') ||
                href.startsWith('http') ||
                href.startsWith('mailto:') ||
                link.target === '_blank' ||
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey
            ) {
                return;
            }

            e.preventDefault();
            const cleanLabel = (link.textContent || 'Section').replace(/[←→🎯▶↺]/g, '').trim() || 'Section';
            playExitTransition(href, cleanLabel);
        });
    });
})();

// ==========================================
// INTERACTIVE STUDIO BACKGROUND CANVAS
// ==========================================
(function initInteractiveBackground() {
    let bgCanvas = document.getElementById('bgStudioCanvas');
    if (!bgCanvas) {
        bgCanvas = document.createElement('canvas');
        bgCanvas.id = 'bgStudioCanvas';
        bgCanvas.setAttribute('aria-hidden', 'true');
        document.body.prepend(bgCanvas);
    }

    const bgCtx = bgCanvas.getContext('2d');
    let width = 0;
    let height = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const nodes = [];
    const ripples = [];
    const miniBalls = [];
    const gridStep = 95;

    function resizeBg() {
        width = bgCanvas.width = window.innerWidth;
        height = bgCanvas.height = window.innerHeight;
        seedNodes();
    }

    function seedNodes() {
        nodes.length = 0;
        const cols = Math.ceil(width / gridStep) + 1;
        const rows = Math.ceil(height / gridStep) + 1;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const baseX = c * gridStep;
                const baseY = r * gridStep;
                nodes.push({
                    baseX,
                    baseY,
                    x: baseX,
                    y: baseY,
                    vx: 0,
                    vy: 0,
                    phase: (r * 0.7 + c * 0.45) % (Math.PI * 2),
                    isGold: (r + c) % 5 === 0
                });
            }
        }
    }

    resizeBg();
    window.addEventListener('resize', resizeBg);

    window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;

        if (Math.random() < 0.28) {
            ripples.push({
                x: pointer.x,
                y: pointer.y,
                radius: 4,
                alpha: 0.45,
                isGold: Math.random() < 0.35
            });
        }
    });

    window.addEventListener('pointerleave', () => {
        pointer.active = false;
    });

    document.addEventListener('click', (e) => {
        if (e.target.closest('a, button, input, label, canvas, .mod-card, .quiz-card, .video-section')) {
            return;
        }

        const clickX = e.clientX;
        const clickY = e.clientY;

        ripples.push({
            x: clickX,
            y: clickY,
            radius: 6,
            alpha: 0.65,
            isGold: true
        });

        miniBalls.push({
            x: clickX,
            y: clickY,
            vy: -2.2,
            r: 7,
            floorY: Math.min(height - 24, clickY + 110),
            bouncesLeft: 3,
            alpha: 0.9,
            sx: 1,
            sy: 1
        });
    });

    function renderBg(now) {
        const timeSec = now * 0.0012;
        bgCtx.clearRect(0, 0, width, height);

        const scrollState = window.__scrollPhysics || {
            getOffsetY: () => 0,
            getVelocity: () => 0,
            getProgress: () => 0,
            decayVelocity: () => {}
        };
        const scrollY = scrollState.getOffsetY();
        const scrollVel = scrollState.getVelocity();
        const scrollProg = scrollState.getProgress();

        if (Math.abs(scrollVel) > 4 && Math.random() < 0.35) {
            ripples.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: 5,
                alpha: Math.min(0.5, Math.abs(scrollVel) * 0.02),
                isGold: scrollVel > 0
            });
        }

        if (scrollProg > 0.01) {
            const arcStartX = width * 0.08;
            const arcEndX = width * 0.92;
            const arcBaseY = height * 0.68;
            const peakHeight = Math.min(180, height * 0.28);
            const activeX = arcStartX + (arcEndX - arcStartX) * scrollProg;
            const norm = (activeX - arcStartX) / Math.max(1, arcEndX - arcStartX);
            const activeY = arcBaseY - 4 * peakHeight * norm * (1 - norm);

            bgCtx.beginPath();
            bgCtx.setLineDash([6, 6]);
            bgCtx.moveTo(arcStartX, arcBaseY);
            for (let step = 1; step <= 24; step++) {
                const p = (step / 24) * scrollProg;
                const px = arcStartX + (arcEndX - arcStartX) * p;
                const py = arcBaseY - 4 * peakHeight * p * (1 - p);
                bgCtx.lineTo(px, py);
            }
            bgCtx.strokeStyle = 'rgba(253, 224, 71, 0.22)';
            bgCtx.lineWidth = 2;
            bgCtx.stroke();
            bgCtx.setLineDash([]);

            bgCtx.beginPath();
            bgCtx.arc(activeX, activeY, 5, 0, Math.PI * 2);
            bgCtx.fillStyle = 'rgba(253, 224, 71, 0.55)';
            bgCtx.fill();
        }

        scrollState.decayVelocity();

        const parallaxOffset = ((scrollY * 0.08) % gridStep) - gridStep * 0.5;
        bgCtx.strokeStyle = 'rgba(168, 85, 247, 0.035)';
        bgCtx.lineWidth = 1;
        bgCtx.beginPath();
        for (let x = 0; x <= width; x += gridStep) {
            bgCtx.moveTo(x, 0);
            bgCtx.lineTo(x, height);
        }
        for (let y = parallaxOffset; y <= height + gridStep; y += gridStep) {
            bgCtx.moveTo(0, y);
            bgCtx.lineTo(width, y);
        }
        bgCtx.stroke();

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const driftX = Math.cos(timeSec + n.phase) * 4;
            const driftY = Math.sin(timeSec * 0.9 + n.phase) * 4 + parallaxOffset;
            let targetX = n.baseX + driftX;
            let targetY = n.baseY + driftY;

            if (pointer.active) {
                const dx = n.x - pointer.x;
                const dy = n.y - pointer.y;
                const dist = Math.hypot(dx, dy);
                const influenceRadius = 150;

                if (dist < influenceRadius && dist > 0.1) {
                    const force = ((influenceRadius - dist) / influenceRadius) * 18;
                    targetX += (dx / dist) * force;
                    targetY += (dy / dist) * force;
                }
            }

            n.vx += (targetX - n.x) * 0.08;
            n.vy += (targetY - n.y) * 0.08;
            n.vx *= 0.82;
            n.vy *= 0.82;
            n.x += n.vx;
            n.y += n.vy;

            bgCtx.beginPath();
            bgCtx.arc(n.x, n.y, n.isGold ? 2.1 : 1.6, 0, Math.PI * 2);
            bgCtx.fillStyle = n.isGold
                ? 'rgba(253, 224, 71, 0.22)'
                : 'rgba(192, 132, 252, 0.22)';
            bgCtx.fill();
        }

        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.radius += 1.6;
            rp.alpha *= 0.94;

            if (rp.alpha < 0.02) {
                ripples.splice(i, 1);
                continue;
            }

            bgCtx.beginPath();
            bgCtx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
            bgCtx.strokeStyle = rp.isGold
                ? `rgba(253, 224, 71, ${rp.alpha.toFixed(3)})`
                : `rgba(168, 85, 247, ${rp.alpha.toFixed(3)})`;
            bgCtx.lineWidth = 1.4;
            bgCtx.stroke();
        }

        for (let i = miniBalls.length - 1; i >= 0; i--) {
            const mb = miniBalls[i];
            mb.vy += 0.36;
            mb.y += mb.vy;

            mb.sx += (1 - mb.sx) * 0.2;
            mb.sy += (1 - mb.sy) * 0.2;

            if (mb.y + mb.r >= mb.floorY) {
                mb.y = mb.floorY - mb.r;
                mb.sx = 1.32;
                mb.sy = 0.72;
                mb.vy = -Math.abs(mb.vy) * 0.68;
                mb.bouncesLeft -= 1;
            }

            if (mb.bouncesLeft <= 0) {
                mb.alpha -= 0.04;
            }

            if (mb.alpha <= 0) {
                miniBalls.splice(i, 1);
                continue;
            }

            bgCtx.save();
            bgCtx.globalAlpha = Math.max(0, mb.alpha);
            bgCtx.translate(mb.x, mb.y);
            bgCtx.scale(mb.sx, mb.sy);
            bgCtx.beginPath();
            bgCtx.arc(0, 0, mb.r, 0, Math.PI * 2);
            bgCtx.fillStyle = '#c084fc';
            bgCtx.fill();
            bgCtx.restore();
        }

        requestAnimationFrame(renderBg);
    }

    requestAnimationFrame(renderBg);
})();

// ==========================================
// INTERACTIVE SCROLL TIMELINE & REVEAL
// ==========================================
(function initInteractiveScroll() {
    let track = document.getElementById('scrollTimelineTrack');
    let fill = document.getElementById('scrollTimelineFill');

    if (!track) {
        track = document.createElement('div');
        track.id = 'scrollTimelineTrack';
        track.setAttribute('aria-hidden', 'true');

        fill = document.createElement('div');
        fill.id = 'scrollTimelineFill';

        const playhead = document.createElement('span');
        playhead.id = 'scrollPlayheadBall';

        fill.appendChild(playhead);
        track.appendChild(fill);
        document.body.prepend(track);
    }

    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let scrollVelocity = 0;
    let scrollProgress = 0;

    window.__scrollPhysics = {
        getOffsetY: () => lastScrollY,
        getVelocity: () => scrollVelocity,
        getProgress: () => scrollProgress,
        decayVelocity: () => {
            scrollVelocity *= 0.88;
        }
    };

    function updateScrollMetrics() {
        const currentY = window.scrollY || window.pageYOffset || 0;
        const delta = currentY - lastScrollY;
        scrollVelocity = Math.max(-35, Math.min(35, scrollVelocity * 0.65 + delta * 0.45));
        lastScrollY = currentY;

        const docHeight = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
        );
        scrollProgress = Math.max(0, Math.min(1, currentY / docHeight));

        if (fill) {
            fill.style.width = `${(scrollProgress * 100).toFixed(2)}%`;
            const ballEl = document.getElementById('scrollPlayheadBall');
            if (ballEl) {
                const squashX = 1 + Math.min(0.45, Math.abs(scrollVelocity) * 0.015);
                const squashY = 1 / squashX;
                ballEl.style.transform = `translateY(-50%) scale(${squashX.toFixed(2)}, ${squashY.toFixed(2)})`;
            }
        }
    }

    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    window.addEventListener('resize', updateScrollMetrics);
    updateScrollMetrics();

    const revealTargets = document.querySelectorAll(
        '.feature-card, .mod-card, .workspace-panel, .video-section, .quiz-card, .stats-bar, .summary-card'
    );

    revealTargets.forEach((el) => {
        el.classList.add('scroll-reveal-item');
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
        );

        revealTargets.forEach((el) => observer.observe(el));

        requestAnimationFrame(() => {
            revealTargets.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.95) {
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                }
            });
        });
    } else {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
})();

// ==========================================
// FLOATING BOUNCING BALL BACK-TO-TOP BUTTON
// ==========================================
(function initBackToTopBall() {
    let topBtn = document.getElementById('backToTopBallBtn');
    if (!topBtn) {
        topBtn = document.createElement('button');
        topBtn.id = 'backToTopBallBtn';
        topBtn.type = 'button';
        topBtn.setAttribute('aria-label', 'Scroll back to top');
        topBtn.title = 'Back to Top';
        topBtn.innerHTML = `<span class="top-arrow" aria-hidden="true">↑</span>`;
        document.body.appendChild(topBtn);
    }

    const showThreshold = 260;

    function toggleTopButton() {
        const scrolledY = window.scrollY || window.pageYOffset || 0;
        if (scrolledY > showThreshold) {
            topBtn.classList.add('visible');
        } else {
            topBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleTopButton, { passive: true });
    window.addEventListener('resize', toggleTopButton);
    toggleTopButton();

    topBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
})();