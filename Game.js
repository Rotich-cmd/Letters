const YESBtn = document.getElementById('YESBtn');
const NoBtn = document.getElementById('NoBtn');
const smallText = document.getElementById('smallText');

let NoCount = 0;

function moveNoBtn() {
    NoCount ++;

    const maxX = window.innerWidth - NoBtn.offsetWidth;
    const maxY = window.innerHeight - NoBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    

    NoBtn.style.position = "fixed";
    NoBtn.style.left = `${randomX}px`;
    NoBtn.style.top = `${randomY}px`;

    if (NoCount === 1){
        smallText.textContent = "Mbona unakimbilia No 😒"
    }
    else if (NoCount === 2){
        smallText.textContent ="No pia inaona ni fate,finya yes 😊"
    }
    else if (NoCount ===3){
        smallText.textContent = "Achana na No 🤦‍♀️"
    }
    else {
        smallText.textContent = " No is No longer clickable, imejam.. Just pick yes 😊"
    }
}

NoBtn.addEventListener("mouseover", moveNoBtn);
NoBtn.addEventListener("touchstart", moveNoBtn);

YESBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div class="parent">
            <div class = "heart">  ❤️ </div>
            <h1>Yay! 😁</h1>
            <p>Knew you had feelings for me too, thank you 😊</p>
            <h2>So will you maintain that ama?</h2>
            <h2>Lets link up in whatsapp for your feedback.....</h2>

            <div class="buttons" style="margin-top:20px;">
                <button id="openLetterBtn" style="background-color: #ff2f86; color: white; padding: 10px 20px; border: none; border-radius: 30px; cursor: pointer;">Meanwhile, Open My Letter</button>
            </div>

            <!-- Modal (hidden by default) -->
            <div id="letterModal" class="modal" style="display:none;">
                <div class="modal-content">
                    <span id="closeModal" class="close">&times;</span>
                    <pre class="letter-text"></pre>
                    <div style="text-align:center; margin-top:15px;">
                        <button id="startOverBtn" style="background:#ff2f86;color:#fff;padding:10px 16px;border:none;border-radius:30px;cursor:pointer;">Start Over</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    const letter = `My Dear,

It's funny how someone you've only recently met can begin to occupy your thoughts in such a short time. We may have only just started getting to know each other, but every conversation we've shared has left me wanting to know more about you.

There's something about the way you carry yourself, the way you smile, and the little things you say that make me look forward to hearing from you again. I don't want to rush anything or make promises too early. I'd rather take the time to know the real you, to build something genuine, and to let whatever we have grow naturally.

I hope this journey we're beginning becomes one filled with laughter, honesty, trust, and beautiful memories. Whether we're talking for hours or simply checking in on each other during the day, I already appreciate the happiness you've brought into my life.

I want you to know that I'll always treat you with respect, listen to you, support your dreams, and be someone you can feel comfortable around. I believe the strongest relationships start with friendship, understanding, and consistency, and that's exactly what I'd like us to build together.

Thank you for giving me the chance to know you. I'm excited to discover more about your dreams, your passions, your favorite moments, and everything that makes you uniquely you.

Whatever the future holds, I'm grateful that our paths crossed. Here's to the beginning of something beautiful, one day and one smile at a time.

Take care, beautiful 😊.`;

    const openBtn = document.getElementById('openLetterBtn');
    const modal = document.getElementById('letterModal');
    const closeBtn = document.getElementById('closeModal');
    const pre = document.querySelector('.letter-text');
    const startOverBtn = document.getElementById('startOverBtn');
    if (pre) pre.textContent = letter;

    // Debug helper
    function debug(msg, obj) {
        try { console.debug('[GAME DEBUG]', msg, obj || ''); } catch (e) { /* ignore */ }
    }

    let confettiInterval = null;
    let celebrationAudio = null;

    function createConfetti() {
        debug('createConfetti called (js-animate)');
        const container = document.createElement('div');
        container.className = 'confetti-container';
        container.style.position = 'fixed';
        container.style.left = '0';
        container.style.top = '0';
        container.style.width = '100%';
        container.style.height = '100%';
        container.style.pointerEvents = 'none';
        container.style.overflow = 'visible';
        container.style.zIndex = '2000';
        document.body.appendChild(container);

        const colors = ['#ff3b8d', '#ffd93d', '#5be3b4', '#7cc6ff', '#ff8a65', '#b39ddb'];
        const count = 80;
        for (let i = 0; i < count; i++) {
            const conf = document.createElement('div');
            conf.className = 'confetti';
            const w = Math.floor(Math.random() * 10) + 6;
            conf.style.width = `${w}px`;
            conf.style.height = `${Math.max(3, Math.floor(w * 0.4))}px`;
            conf.style.background = colors[Math.floor(Math.random() * colors.length)];
            conf.style.opacity = `${Math.random() * 0.6 + 0.5}`;
            conf.style.position = 'absolute';
            const startX = Math.floor(Math.random() * window.innerWidth);
            conf.style.left = `${startX}px`;
            conf.style.top = `${-20 - Math.floor(Math.random() * 80)}px`;
            conf.style.borderRadius = '2px';
            container.appendChild(conf);

            const destY = window.innerHeight + 150 + Math.random() * 200;
            const rotateTo = Math.random() * 720 - 360;
            const duration = 2000 + Math.random() * 2500;
            try {
                conf.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${destY}px) rotate(${rotateTo}deg)`, opacity: 0.9 }
                ], {
                    duration: duration,
                    easing: 'cubic-bezier(.17,.67,.26,1)',
                    iterations: 1,
                    fill: 'forwards'
                });
            } catch (e) {
                conf.style.transition = `transform ${duration}ms linear, opacity ${duration}ms linear`;
                conf.style.transform = `translateY(${destY}px) rotate(${rotateTo}deg)`;
                conf.style.opacity = '0.9';
            }
        }

        debug('confetti elements created', count);
        setTimeout(() => {
            debug('removing confetti container');
            if (container.parentNode) container.parentNode.removeChild(container);
        }, 8000);
        return container;
    }

    function stopCelebration() {
        debug('stopCelebration called');
        if (celebrationAudio) {
            celebrationAudio.pause();
            celebrationAudio.currentTime = 0;
            celebrationAudio = null;
        }
        if (confettiInterval) {
            clearInterval(confettiInterval);
            confettiInterval = null;
        }
        const existing = document.querySelector('.confetti-container');
        if (existing) existing.remove();
    }

    if (openBtn) {
        debug('binding openBtn click');
        openBtn.addEventListener('click', () => {
            debug('openBtn clicked');
            if (celebrationAudio && !celebrationAudio.paused) {
                debug('audio already playing, ignoring second open click');
                return;
            }
            modal.style.display = 'flex';

            celebrationAudio = new Audio('../Audio/Wema%20Love.mp3');
            celebrationAudio.preload = 'auto';
            celebrationAudio.volume = 0.75;
            celebrationAudio.play().catch((e) => {
                debug('audio play error', e);
            });

            celebrationAudio.addEventListener('error', (e) => {
                debug('audio load error', e);
            });

            celebrationAudio.addEventListener('ended', () => {
                debug('celebrationAudio ended');
                if (confettiInterval) {
                    clearInterval(confettiInterval);
                    confettiInterval = null;
                }
            });

            createConfetti();
            if (confettiInterval) clearInterval(confettiInterval);
            confettiInterval = setInterval(() => {
                if (celebrationAudio && !celebrationAudio.paused) {
                    debug('interval confetti tick');
                    createConfetti();
                }
            }, 10000);

            setTimeout(() => {
                window.addEventListener('click', stopCelebration, { once: true });
            }, 0);
        });
    } else {
        debug('openBtn is null');
    }

    if (closeBtn) {
        debug('binding closeBtn click');
        closeBtn.addEventListener('click', () => {
            debug('closeBtn clicked');
            modal.style.display = 'none';
            const existing = document.querySelector('.confetti-container');
            if (existing) existing.remove();
        });
    } else {
        debug('closeBtn is null');
    }

    if (startOverBtn) {
        debug('binding startOverBtn');
        startOverBtn.addEventListener('click', () => {
            debug('startOverBtn clicked - reloading');
            // reload to restart the entire flow back to the initial page
            location.reload();
        });
    } else {
        debug('startOverBtn is null');
    }

    // close when clicking outside modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            debug('clicked outside modal - closing');
            modal.style.display = 'none';
            const existing = document.querySelector('.confetti-container');
            if (existing) existing.remove();
        }
    });
});
