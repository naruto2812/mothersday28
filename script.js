document.addEventListener('DOMContentLoaded', () => {

    // ═══════ LOADER ═══════
    setTimeout(() => {
        document.getElementById('loader').classList.add('done');
        // Trigger animations on the first page
        setTimeout(() => {
            document.querySelector('.page.active').querySelectorAll('[data-anim]').forEach(el => el.classList.add('visible'));
        }, 100);
    }, 2200);

    // ═══════ FLOATING PETALS ═══════
    const petals = document.getElementById('petals-layer');
    const colors = ['#ffb6c1','#ffd1dc','#ffc0cb','#e8b4d0','#fff0f5'];
    for (let i = 0; i < 15; i++) {
        const p = document.createElement('div');
        p.classList.add('petal');
        const sz = Math.random() * 10 + 5;
        p.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}vw;animation-duration:${Math.random()*6+6}s;animation-delay:${Math.random()*6}s;background:${colors[Math.floor(Math.random()*colors.length)]}`;
        petals.appendChild(p);
    }

    // ═══════ GLOWING PARTICLES ═══════
    const particles = document.getElementById('particles-layer');
    for (let i = 0; i < 10; i++) {
        const d = document.createElement('div');
        d.classList.add('particle');
        d.style.cssText = `left:${Math.random()*100}vw;bottom:${Math.random()*30}vh;animation-delay:${Math.random()*8}s;animation-duration:${Math.random()*5+6}s`;
        particles.appendChild(d);
    }

    // ═══════ MUSIC (never interrupted) ═══════
    const musicBtn = document.getElementById('music-btn');
    const audio = document.getElementById('bg-music');

    function updateMusicUI(playing) {
        musicBtn.innerHTML = playing ? '<span>🔇</span>' : '<span>🔊</span>';
        musicBtn.classList.toggle('playing', playing);
    }

    updateMusicUI(false);

    musicBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(() => {});
            updateMusicUI(true);
        } else {
            audio.pause();
            updateMusicUI(false);
        }
    });

    // ═══════ ENVELOPE ═══════
    let envOpened = false;
    document.getElementById('wax-seal').addEventListener('click', () => {
        if (envOpened) return;
        envOpened = true;
        document.getElementById('wax-seal').classList.add('broken');
        document.getElementById('env-flap').classList.add('open');
        document.getElementById('env-letter').classList.add('out');
        document.getElementById('env-hint').classList.add('hide');
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 }, colors: ['#ffb6c1','#ffd1dc','#ffd700'] });
        const msg = "Dear Mumma,\nyou are the reason I smile, the reason I believe, and the reason I keep going. Every sacrifice you made, every prayer you whispered — I carry them all in my heart.";
        const el = document.getElementById('letter-body');
        let i = 0;
        let html = '';
        function type() {
            if (i < msg.length) { const ch = msg[i]; html += (ch === '\n' ? '<br>' : ch); el.innerHTML = html; i++; setTimeout(type, 30); }
            else {
                const sign = document.getElementById('letter-sign');
                sign.style.opacity = '1';
                sign.style.transform = 'translateY(0)';
                setTimeout(() => {
                    const btn = document.getElementById('env-next');
                    btn.style.opacity = '1';
                    btn.style.pointerEvents = 'auto';
                }, 800);
            }
        }
        setTimeout(type, 1200);
    });

    // ═══════ HOLD TO REVEAL ═══════
    const holdBtn = document.getElementById('hold-btn');
    const ring = document.getElementById('hold-ring');
    const overlay = document.getElementById('finale-overlay');
    const reveal = document.getElementById('finale-reveal');
    let holdTimer = null, revealed = false;

    function startHold() {
        if (revealed) return;
        ring.classList.add('filling');
        overlay.style.background = 'rgba(0,0,0,0.3)';
        holdTimer = setTimeout(() => {
            revealed = true;
            holdBtn.style.display = 'none';
            document.querySelector('.finale-pre').style.display = 'none';
            reveal.classList.add('show');
            overlay.style.background = 'rgba(0,0,0,0)';
            const end = Date.now() + 3000;
            (function frame() {
                confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ffb6c1','#ffd700','#ffd1dc'] });
                confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ffb6c1','#ffd700','#ffd1dc'] });
                if (Date.now() < end) requestAnimationFrame(frame);
            })();
        }, 2500);
    }
    function cancelHold() {
        if (revealed) return;
        ring.classList.remove('filling');
        overlay.style.background = 'rgba(0,0,0,0)';
        clearTimeout(holdTimer);
    }
    holdBtn.addEventListener('mousedown', startHold);
    holdBtn.addEventListener('mouseup', cancelHold);
    holdBtn.addEventListener('mouseleave', cancelHold);
    holdBtn.addEventListener('touchstart', e => { e.preventDefault(); startHold(); }, { passive: false });
    holdBtn.addEventListener('touchend', cancelHold);
    holdBtn.addEventListener('touchcancel', cancelHold);
});

// ═══════ PAGE NAVIGATION ═══════
function goPage(index, startMusic) {
    // Start music on "Open Letter"
    if (startMusic) {
        const audio = document.getElementById('bg-music');
        if (audio.paused) {
            audio.play().catch(() => {});
            document.getElementById('music-btn').innerHTML = '<span>🔇</span>';
            document.getElementById('music-btn').classList.add('playing');
        }
    }

    // Switch pages
    const pages = document.querySelectorAll('.page');
    const dots = document.querySelectorAll('.dot');
    pages.forEach(p => p.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    pages[index].classList.add('active');
    dots[index].classList.add('active');

    // Trigger animations on new page
    setTimeout(() => {
        pages[index].querySelectorAll('[data-anim]').forEach(el => el.classList.add('visible'));
    }, 300);
}
