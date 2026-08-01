/**
 * Design Playground — Interactive UI Assembly Experience
 * Inspired by Linear, Framer, Vercel & Apple
 */

document.addEventListener('DOMContentLoaded', () => {
    const playground = document.getElementById('design-playground');
    if (!playground) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Playground state
    let placedCount = 0;
    const MAX_PLACED = 6;
    let mouseX = -1000;
    let mouseY = -1000;
    let isHovered = false;
    let autoResetTimer = null;
    let animFrameId = null;

    // UI Component Definitions (8 items available, 6 needed for assembly)
    const componentsData = [
        {
            id: 'search',
            label: 'Search',
            icon: `<svg class="pg-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
            width: 170, height: 42,
            gridSlot: { col: 0, row: 0, widthSpan: 2 } // Top wide search
        },
        {
            id: 'avatar',
            label: 'Alex Rivera',
            extra: `<div class="pg-avatar-circle"></div>`,
            width: 140, height: 42,
            gridSlot: { col: 2, row: 0, widthSpan: 1 } // Top right user
        },
        {
            id: 'card',
            label: 'Conversion Rate',
            extra: `<div style="width:100%"><div class="pg-skeleton" style="width:80%;margin-bottom:4px"></div><div class="pg-skeleton" style="width:50%"></div></div>`,
            width: 180, height: 68,
            gridSlot: { col: 0, row: 1, widthSpan: 1 }
        },
        {
            id: 'chart',
            label: 'Analytics',
            extra: `<div class="pg-chart-bar"><div class="pg-bar" style="height:12px"></div><div class="pg-bar" style="height:18px"></div><div class="pg-bar" style="height:8px"></div><div class="pg-bar" style="height:20px"></div></div>`,
            width: 150, height: 68,
            gridSlot: { col: 1, row: 1, widthSpan: 1 }
        },
        {
            id: 'toggle',
            label: 'Dark Mode',
            extra: `<div class="pg-toggle-track"><div class="pg-toggle-thumb"></div></div>`,
            width: 140, height: 44,
            gridSlot: { col: 2, row: 1, widthSpan: 1 }
        },
        {
            id: 'button',
            label: 'Deploy App',
            icon: `<svg class="pg-icon" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
            width: 140, height: 44,
            gridSlot: { col: 0, row: 2, widthSpan: 1 }
        },
        {
            id: 'notification',
            label: 'System Sync',
            extra: `<div style="width:8px;height:8px;border-radius:50%;background:#4ade80"></div>`,
            width: 150, height: 44,
            gridSlot: { col: 1, row: 2, widthSpan: 1 }
        },
        {
            id: 'checkbox',
            label: 'Auto Save',
            extra: `<div style="width:14px;height:14px;border:1px opacity 0.5 solid rgba(255,255,255,0.4);border-radius:3px"></div>`,
            width: 130, height: 44,
            gridSlot: { col: 2, row: 2, widthSpan: 1 }
        }
    ];

    // Initial floating positions (percentage coordinates in container space)
    const floatPositions = [
        { x: 12, y: 15, rx: -2, ry: 1 },
        { x: 55, y: 10, rx: 2, ry: -1 },
        { x: 10, y: 42, rx: 1.5, ry: 2 },
        { x: 58, y: 38, rx: -1.5, ry: -2 },
        { x: 15, y: 72, rx: -2, ry: -1 },
        { x: 55, y: 75, rx: 2, ry: 1 },
        { x: 34, y: 24, rx: 1, ry: -1 },
        { x: 36, y: 60, rx: -1, ry: 1 }
    ];

    let items = [];

    // Create completion message element inside playground
    const messageOverlay = document.createElement('div');
    messageOverlay.className = 'pg-completion-message';
    messageOverlay.innerHTML = `
        <div class="pg-msg-primary">Great products are built together.</div>
        <div class="pg-msg-secondary">Now let's build yours.</div>
    `;
    playground.appendChild(messageOverlay);

    // Initialize items DOM & Data structure
    function initItems() {
        const pWidth = playground.clientWidth || 360;
        const pHeight = playground.clientHeight || 480;

        // Clear existing component elements
        playground.querySelectorAll('.pg-component').forEach(el => el.remove());
        items = [];
        placedCount = 0;
        messageOverlay.classList.remove('visible');

        const hint = playground.querySelector('.pg-hint');
        if (hint) hint.style.opacity = '1';

        componentsData.forEach((data, index) => {
            const floatPos = floatPositions[index % floatPositions.length];
            const startX = (floatPos.x / 100) * (pWidth - data.width);
            const startY = (floatPos.y / 100) * (pHeight - data.height);

            const el = document.createElement('div');
            el.className = 'pg-component';
            el.dataset.index = index;

            let innerHTML = '';
            if (data.icon) innerHTML += data.icon;
            innerHTML += `<span class="pg-text">${data.label}</span>`;
            if (data.extra) innerHTML += data.extra;
            el.innerHTML = innerHTML;

            playground.appendChild(el);

            const item = {
                data,
                el,
                baseX: startX,
                baseY: startY,
                currentX: startX,
                currentY: startY,
                offsetX: 0,
                offsetY: 0,
                rotation: floatPos.rx,
                baseRotation: floatPos.rx,
                phase: Math.random() * Math.PI * 2,
                speed: 0.8 + Math.random() * 0.4,
                isPlaced: false,
                placedOrder: -1
            };

            // Click listener to place component
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                if (item.isPlaced || placedCount >= MAX_PLACED) return;
                placeItem(item);
            });

            items.push(item);
        });
    }

    // Grid position calculator for completed dashboard layout (8-point grid alignment)
    function getGridPosition(slotIndex, pWidth, pHeight) {
        const padding = 24;
        const gap = 16;
        const availableW = pWidth - padding * 2;
        const colW = (availableW - gap * 2) / 3;
        const rowH = 72;
        const startY = (pHeight - (rowH * 3 + gap * 2)) / 2;

        const row = Math.floor(slotIndex / 3);
        const col = slotIndex % 3;

        const posX = padding + col * (colW + gap);
        const posY = startY + row * (rowH + gap);

        return { x: posX, y: posY };
    }

    // Place an individual item when clicked
    function placeItem(item) {
        item.isPlaced = true;
        item.placedOrder = placedCount;
        placedCount++;

        const pWidth = playground.clientWidth || 360;
        const pHeight = playground.clientHeight || 480;
        const targetPos = getGridPosition(item.placedOrder, pWidth, pHeight);

        item.baseX = targetPos.x;
        item.baseY = targetPos.y;
        item.rotation = 0;

        item.el.classList.add('placed', 'snap-success');
        setTimeout(() => item.el.classList.remove('snap-success'), 700);

        if (placedCount === MAX_PLACED) {
            onAssemblyComplete();
        }
    }

    // Called when 6 components have been assembled
    function onAssemblyComplete() {
        const hint = playground.querySelector('.pg-hint');
        if (hint) hint.style.opacity = '0';

        // 1. Align all placed items perfectly after 600ms
        setTimeout(() => {
            items.forEach(item => {
                if (item.isPlaced) {
                    item.offsetX = 0;
                    item.offsetY = 0;
                    item.rotation = 0;
                }
            });
        }, 300);

        // 2. Fade in completion message after 700ms
        setTimeout(() => {
            messageOverlay.classList.add('visible');

            // 3. Highlight Contact Send Button + Draw Connection Arc
            highlightContactButton();
            drawConnectorLine();
        }, 700);

        // 4. Auto-reset after 10s of inactivity
        if (autoResetTimer) clearTimeout(autoResetTimer);
        autoResetTimer = setTimeout(() => {
            initItems();
        }, 10700);
    }

    // Trigger soft pulse/glow on left Contact Form Send Message button
    function highlightContactButton() {
        const submitBtn = document.getElementById('submitBtn');
        if (!submitBtn) return;

        submitBtn.classList.remove('highlight-pulse');
        void submitBtn.offsetWidth; // trigger reflow
        submitBtn.classList.add('highlight-pulse');
        setTimeout(() => submitBtn.classList.remove('highlight-pulse'), 1300);
    }

    // Draw animated SVG curve leading from playground to Send Message button
    function drawConnectorLine() {
        const submitBtn = document.getElementById('submitBtn');
        if (!submitBtn) return;

        const pgRect = playground.getBoundingClientRect();
        const btnRect = submitBtn.getBoundingClientRect();

        const startX = pgRect.left + 40;
        const startY = pgRect.top + pgRect.height / 2;
        const endX = btnRect.right - 20;
        const endY = btnRect.top + btnRect.height / 2;

        const controlX = (startX + endX) / 2;
        const controlY = Math.min(startY, endY) - 50;

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'pg-connector-svg');
        svg.style.position = 'fixed';
        svg.style.inset = '0';
        svg.style.pointerEvents = 'none';
        svg.style.zIndex = '999';

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const d = `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;
        path.setAttribute('d', d);
        path.setAttribute('stroke', '#e85d04');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke-linecap', 'round');
        path.style.transition = 'opacity 0.4s ease';

        svg.appendChild(path);
        document.body.appendChild(svg);

        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        // Animate stroke draw over 1s
        path.animate([
            { strokeDashoffset: length },
            { strokeDashoffset: 0 }
        ], {
            duration: 900,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'forwards'
        });

        // Fade out and remove line after 1.4s
        setTimeout(() => {
            path.style.opacity = '0';
            setTimeout(() => svg.remove(), 400);
        }, 1200);
    }

    // Mouse Tracking for magnetic physics
    playground.addEventListener('mouseenter', () => { isHovered = true; });
    playground.addEventListener('mouseleave', () => {
        isHovered = false;
        mouseX = -1000;
        mouseY = -1000;
    });
    playground.addEventListener('mousemove', (e) => {
        const rect = playground.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });

    // 60FPS Physics & Floating Loop
    let lastTime = performance.now();
    function animate(time) {
        const dt = (time - lastTime) / 1000;
        lastTime = time;

        items.forEach(item => {
            if (item.isPlaced) {
                // Smooth interpolation to grid slot position
                item.currentX += (item.baseX - item.currentX) * 0.15;
                item.currentY += (item.baseY - item.currentY) * 0.15;
                item.offsetX = 0;
                item.offsetY = 0;
                item.rotation = 0;
            } else {
                // Float animation (idle sinusoidal movement)
                item.phase += item.speed * dt;
                const floatX = Math.sin(item.phase) * 6;
                const floatY = Math.cos(item.phase * 0.8) * 8;

                // Magnetic attraction to cursor (max 20px)
                let magX = 0;
                let magY = 0;
                let targetScale = 1;
                let shadow = '0 8px 32px rgba(0, 0, 0, 0.25)';

                if (isHovered && !prefersReducedMotion) {
                    const itemCenterX = item.baseX + item.data.width / 2;
                    const itemCenterY = item.baseY + item.data.height / 2;
                    const dx = mouseX - itemCenterX;
                    const dy = mouseY - itemCenterY;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 180 && dist > 0) {
                        const factor = (1 - dist / 180);
                        magX = (dx / dist) * 20 * factor;
                        magY = (dy / dist) * 20 * factor;
                        targetScale = 1.03;
                        shadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
                    }
                }

                // Spring physics lerp
                item.offsetX += (magX - item.offsetX) * 0.1;
                item.offsetY += (magY - item.offsetY) * 0.1;

                item.currentX = item.baseX + floatX + item.offsetX;
                item.currentY = item.baseY + floatY + item.offsetY;
            }

            // Apply transforms via GPU-accelerated translate3d
            item.el.style.transform = `translate3d(${item.currentX.toFixed(1)}px, ${item.currentY.toFixed(1)}px, 0) rotate(${item.rotation}deg)`;
        });

        animFrameId = requestAnimationFrame(animate);
    }

    // Initialize & start animation loop
    initItems();
    animFrameId = requestAnimationFrame(animate);

    // Handle Window Resize
    window.addEventListener('resize', () => {
        if (placedCount === 0) {
            initItems();
        }
    });
});
