/* =========================================================
   newyear.js — Täze Ýyl Moduly v6.0
   ✅ Ýeke aýdym (Last Christmas)
   ✅ Sazlaşykly aýdym sözleri (sinhrondama / üýtgetme ÝOK)
   ✅ Sazlamalar penjiresi
   ✅ Pleýer ✕ düwmesi hemişelik aýyrmaýar
   ========================================================= */
(function () {
    'use strict';

    /* ============================================================
       1) BAŞLANGYÇ GÖRKEZIJILERI
       ============================================================ */
    var DEFAULTS = {
        snow: true,
        stars: true,
        fireworks: true,
        countdown: true,
        gift: true,
        wish: true,
        player: true,
        lyrics: true,
        midnight: true
    };

    /* ============================================================
       2) SAZLAMA MAGLUMATLARY
       ============================================================ */
    var CONFIG = {
        get newYearDate() {
            var y = new Date().getFullYear();
            return new Date(y + 1, 0, 1, 0, 0, 0, 0).getTime();
        },

        songs: [
            {
                title: '🎄 Last Christmas',
                src: 'new-year/songs/last-christmas.mp3',
                lyrics: [
                    { time: 17.54, text: 'Last Christmas I gave you my heart' },
                    { time: 21.52, text: 'But the very next day, you gave it away' },
                    { time: 26.57, text: 'This year' },
                    { time: 28.43, text: 'To save me from tears' },
                    { time: 30.82, text: "I'll give it to someone special" },
                    { time: 35.60, text: 'Last Christmas I gave you my heart' },
                    { time: 39.38, text: 'But the very next day, you gave it away' },
                    { time: 44.43, text: 'This year' },
                    { time: 46.29, text: 'To save me from tears' },
                    { time: 48.68, text: "I'll give it to someone special" },
                    { time: 71.79, text: 'Once bitten and twice shy' },
                    { time: 76.04, text: 'I keep my distance but you still catch my eye' },
                    { time: 80.82, text: 'Tell me, baby, do you recognize me?' },
                    { time: 84.81, text: "Well, it's been a year, it doesn't surprise me" },
                    { time: 89.65, text: 'Merry Christmas, I wrapped it up and sent it' },
                    { time: 93.37, text: "With a note saying 'I love you'. I meant it" },
                    { time: 97.89, text: "Now I know what a fool I've been" },
                    { time: 101.61, text: "But if you kissed me now, I know you'd fool me again" },
                    { time: 106.92, text: 'Last Christmas I gave you my heart' },
                    { time: 110.64, text: 'But the very next day, you gave it away' },
                    { time: 115.42, text: 'This year' },
                    { time: 117.55, text: 'To save me from tears' },
                    { time: 119.93, text: "I'll give it to someone special" },
                    { time: 124.45, text: 'Last Christmas I gave you my heart' },
                    { time: 128.50, text: 'But the very next day, you gave it away' },
                    { time: 133.28, text: 'This year' },
                    { time: 135.44, text: 'To save me from tears' },
                    { time: 137.59, text: "I'll give it to someone special" },
                    { time: 160.80, text: 'A crowded room and friends with tired eyes' },
                    { time: 165.05, text: "I'm hiding from you and your soul of ice" },
                    { time: 169.37, text: 'My God, I thought you were someone to rely on' },
                    { time: 173.62, text: 'Me? I guess I was a shoulder to cry on' },
                    { time: 177.34, text: 'A face on a lover with a fire in his heart' },
                    { time: 182.12, text: 'A man undercover but you tore him apart' },
                    { time: 189.03, text: "Oooh, Now I found a real love you'll never fool me again" },
                    { time: 195.78, text: 'Last Christmas I gave you my heart' },
                    { time: 199.50, text: 'But the very next day, you gave it away' },
                    { time: 204.82, text: 'This year' },
                    { time: 206.68, text: 'To save me from tears' },
                    { time: 209.07, text: "I'll give it to someone special" },
                    { time: 213.58, text: 'Last Christmas I gave you my heart' },
                    { time: 217.89, text: 'But the very next day, you gave it away' },
                    { time: 222.35, text: 'This year' },
                    { time: 224.53, text: 'To save me from tears' },
                    { time: 226.71, text: "I'll give it to someone special" },
                    { time: 231.01, text: 'A face on a lover with a fire in his heart' },
                    { time: 235.51, text: 'A man undercover but you tore him apart' },
                    { time: 241.09, text: 'Maybe this year' },
                    { time: 244.34, text: "I'll give it to someone" },
                    { time: 246.74, text: "I'll give it to someone special" }
                ]
            }
        ],

        defaultVolume: 0.5,

        giftMessages: [
            { emoji: '🎁', text: 'Şu gün bagtyňyz getirýär!' },
            { emoji: '⭐', text: 'Gowy gün geçiriň!' },
            { emoji: '🎄', text: 'Roždestwo baýramyňyz gutly bolsun!' },
            { emoji: '❄️', text: 'Gar dänesi ýaly ýeňil bol!' },
            { emoji: '🔔', text: 'Jaňlar kakylýar!' },
            { emoji: '🎅', text: 'Santa seni gowy görýär!' },
            { emoji: '🌟', text: 'Ýyldyzlar ýaly ýagty!' },
            { emoji: '🍪', text: 'Kuki wagty!' },
            { emoji: '☕', text: 'Yssy şokolad arakesmesi!!' },
            { emoji: '🎉', text: 'Baýramçylyk wagty!' }
        ]
    };

    /* ============================================================
       3) ÝATDA SAKLAMA (STORAGE)
       ============================================================ */
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

    var KEYS = {
        settings: 'dp.ny.settings',
        gift: 'dp.ny.gift',
        wishes: 'dp.ny.wishes'
    };

    function loadState() {
        try {
            var raw = lsGet(KEYS.settings);
            var parsed = raw ? JSON.parse(raw) : {};
            var merged = Object.assign({}, DEFAULTS, parsed);
            if (typeof merged._volume !== 'number') merged._volume = CONFIG.defaultVolume;
            if (typeof merged._songIndex !== 'number') merged._songIndex = 0;
            return merged;
        } catch (e) {
            var fallback = Object.assign({}, DEFAULTS);
            fallback._volume = CONFIG.defaultVolume;
            fallback._songIndex = 0;
            return fallback;
        }
    }

    var State = loadState();
    function saveState() {
        try { lsSet(KEYS.settings, JSON.stringify(State)); } catch (e) { }
    }

    /* ============================================================
       4) KÖMEKÇI SERIŞDELER
       ============================================================ */
    function todayStr() {
        var d = new Date();
        return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    }
    function pad(n) { return n < 10 ? '0' + n : String(n); }

    function toast(msg) {
        var el = document.createElement('div');
        el.className = 'ny-toast';
        el.textContent = msg;
        document.body.appendChild(el);
        requestAnimationFrame(function () { el.classList.add('in'); });
        setTimeout(function () {
            el.classList.remove('in');
            setTimeout(function () {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 300);
        }, 2400);
    }

    function getModalRoot() {
        return document.getElementById('modal-root') || document.body;
    }

    function escapeHtml(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[c];
        });
    }

    /* ============================================================
       5) GAR DÄNELERI
       ============================================================ */
    var Snow = (function () {
        var interval = null;
        var emojis = ['❄️', '❅', '❆', '✻', '✼', '❄️', '❄️'];

        function start() {
            if (!State.snow) return;
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (interval) return;
            interval = setInterval(function () {
                if (document.hidden) return;
                var s = document.createElement('div');
                s.className = 'ny-snow';
                s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                s.style.left = (Math.random() * 100) + 'vw';
                s.style.fontSize = (10 + Math.random() * 10) + 'px';
                s.style.animationDuration = (6 + Math.random() * 5) + 's';
                s.style.animationDelay = (Math.random() * 0.5) + 's';
                document.body.appendChild(s);
                setTimeout(function () {
                    if (s.parentNode) s.parentNode.removeChild(s);
                }, 12000);
            }, 850);
        }

        function stop() {
            if (interval) { clearInterval(interval); interval = null; }
            var nodes = document.querySelectorAll('.ny-snow');
            for (var i = 0; i < nodes.length; i++) {
                if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
            }
        }

        return { start: start, stop: stop };
    })();

    /* ============================================================
       6) AÝAN ÝYLDYZLAR
       ============================================================ */
    var Stars = (function () {
        var timer = null;

        function start() {
            if (!State.stars) return;
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (timer) return;
            timer = setInterval(function () {
                if (document.hidden) return;
                shoot();
            }, 7000 + Math.random() * 6000);
        }

        function stop() {
            if (timer) { clearInterval(timer); timer = null; }
            var nodes = document.querySelectorAll('.ny-star');
            for (var i = 0; i < nodes.length; i++) {
                if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
            }
        }

        function shoot() {
            var star = document.createElement('div');
            star.className = 'ny-star';
            star.textContent = '⭐';
            star.style.left = (10 + Math.random() * 70) + 'vw';
            star.style.top = (Math.random() * 40) + 'vh';
            star.style.fontSize = (10 + Math.random() * 8) + 'px';
            document.body.appendChild(star);
            setTimeout(function () {
                if (star.parentNode) star.parentNode.removeChild(star);
            }, 3200);
        }

        return { start: start, stop: stop };
    })();

    /* ============================================================
       7) FEÝERWERKLER
       ============================================================ */
    var Fireworks = (function () {
        var canvas = null, ctx = null;
        var particles = [];
        var running = false;

        function init() {
            if (canvas) return;
            canvas = document.createElement('canvas');
            canvas.className = 'ny-fireworks-canvas';
            document.body.appendChild(canvas);
            ctx = canvas.getContext('2d');
            resize();
            window.addEventListener('resize', resize);
        }

        function resize() {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function randomColor() {
            var c = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#fbbf24'];
            return c[Math.floor(Math.random() * c.length)];
        }

        function burst(x, y, color) {
            if (!State.fireworks) return;
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            init();
            var count = 40 + Math.floor(Math.random() * 30);
            var mainColor = color || randomColor();
            for (var i = 0; i < count; i++) {
                var angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
                var speed = 2 + Math.random() * 5;
                particles.push({
                    x: x, y: y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1,
                    decay: 0.012 + Math.random() * 0.018,
                    color: Math.random() > 0.3 ? mainColor : randomColor(),
                    size: 1.5 + Math.random() * 2.5
                });
            }
            if (!running) animate();
        }

        function animate() {
            if (!canvas || !ctx) return;
            running = true;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (var i = particles.length - 1; i >= 0; i--) {
                var p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.08;
                p.vx *= 0.99;
                p.vy *= 0.99;
                p.life -= p.decay;
                if (p.life <= 0) { particles.splice(i, 1); continue; }
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            if (particles.length > 0) requestAnimationFrame(animate);
            else running = false;
        }

        function celebrate() {
            if (!State.fireworks) return;
            var n = 3 + Math.floor(Math.random() * 3);
            for (var i = 0; i < n; i++) {
                (function (delay) {
                    setTimeout(function () {
                        burst(
                            window.innerWidth * (0.15 + Math.random() * 0.7),
                            window.innerHeight * (0.15 + Math.random() * 0.45)
                        );
                    }, delay);
                })(i * 350);
            }
        }

        return { burst: burst, celebrate: celebrate, init: init };
    })();

    /* ============================================================
       8) KIÇI KONFETTI ÝAGYŞY
       ============================================================ */
    function miniConfetti(n) {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'];
        for (var i = 0; i < (n || 30); i++) {
            var c = document.createElement('div');
            c.className = 'ny-confetti-piece';
            c.style.left = (Math.random() * 100) + 'vw';
            c.style.background = colors[Math.floor(Math.random() * colors.length)];
            c.style.width = (6 + Math.random() * 8) + 'px';
            c.style.height = c.style.width;
            c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            c.style.animationDelay = (Math.random() * 0.4) + 's';
            c.style.animationDuration = (2 + Math.random() * 1.5) + 's';
            document.body.appendChild(c);
            (function (el) {
                setTimeout(function () {
                    if (el.parentNode) el.parentNode.removeChild(el);
                }, 4000);
            })(c);
        }
    }

    /* ============================================================
       9) YZA HASAP
       ============================================================ */
    var Countdown = (function () {
        var el = null;
        var timer = null;

        function mount() {
            if (el) return;
            el = document.createElement('div');
            el.className = 'ny-countdown';
            el.innerHTML = '<div class="ny-countdown-inner"></div>';
            document.body.appendChild(el);
            tick();
            timer = setInterval(tick, 1000);
        }

        function unmount() {
            if (timer) { clearInterval(timer); timer = null; }
            if (el && el.parentNode) el.parentNode.removeChild(el);
            el = null;
        }

        function tick() {
            if (!el) return;
            var diff = CONFIG.newYearDate - Date.now();
            if (diff <= 0) {
                el.querySelector('.ny-countdown-inner').innerHTML =
                    '<span class="ny-countdown-celebrate">🎉 Happy New Year! 🎉</span>';
                return;
            }
            var d = Math.floor(diff / 86400000);
            var h = Math.floor((diff % 86400000) / 3600000);
            var m = Math.floor((diff % 3600000) / 60000);
            var s = Math.floor((diff % 60000) / 1000);
            el.querySelector('.ny-countdown-inner').innerHTML =
                '<span class="ny-countdown-label">🎄 Täze Ýyla</span>' +
                '<span class="ny-countdown-time">' +
                '<b>' + d + '</b><i>g</i>' +
                '<b>' + pad(h) + '</b><i>s</i>' +
                '<b>' + pad(m) + '</b><i>m</i>' +
                '<b>' + pad(s) + '</b><i>sek</i>' +
                '</span>';
        }

        function setVisible(v) { if (v) mount(); else unmount(); }

        return { mount: mount, unmount: unmount, setVisible: setVisible };
    })();

    /* ============================================================
       10) AÝDYM SÖZLERI — Ýönekeý, sazlaşykly, sinhronsyz
       ============================================================ */
    var Lyrics = (function () {
        var bar = null;
        var linesWrap = null;
        var lineEls = [];
        var activeIdx = -1;
        var currentSong = null;

        function mount() {
            if (bar) return;
            bar = document.createElement('div');
            bar.className = 'ny-lyrics';
            bar.innerHTML = '<div class="ny-lyrics-lines"></div>';
            linesWrap = bar.querySelector('.ny-lyrics-lines');
            document.body.appendChild(bar);
        }

        function unmount() {
            if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
            bar = null;
            linesWrap = null;
            lineEls = [];
            activeIdx = -1;
            currentSong = null;
        }

        function show(song) {
            if (!song || !song.lyrics || !song.lyrics.length) {
                unmount();
                return;
            }
            if (!State.lyrics) {
                unmount();
                return;
            }

            mount();
            currentSong = song;
            activeIdx = -1;

            linesWrap.innerHTML = '';
            lineEls = [];

            song.lyrics.forEach(function (line, i) {
                var el = document.createElement('div');
                el.className = 'ny-lyrics-line';
                el.dataset.idx = i;
                el.textContent = line.text;
                linesWrap.appendChild(el);
                lineEls.push(el);
            });

            linesWrap.style.transition = 'none';
            linesWrap.style.transform = 'translateY(0)';
            requestAnimationFrame(function () {
                linesWrap.style.transition = '';
            });

            bar.classList.add('is-active');
            updateHighlight(-1);
        }

        function hide() {
            if (bar) bar.classList.remove('is-active');
        }

        function clear() { unmount(); }

        function update(currentTime) {
            if (!bar || !currentSong || !State.lyrics) return;

            var lyrics = currentSong.lyrics;
            var newIdx = -1;
            for (var i = 0; i < lyrics.length; i++) {
                if (currentTime >= lyrics[i].time) newIdx = i;
                else break;
            }

            if (newIdx !== activeIdx) {
                activeIdx = newIdx;
                updateHighlight(newIdx);
            }
        }

        function updateHighlight(idx) {
            if (!linesWrap) return;

            for (var i = 0; i < lineEls.length; i++) {
                var el = lineEls[i];
                el.classList.remove('is-active', 'is-past', 'is-future');
                if (i < idx) el.classList.add('is-past');
                else if (i === idx) el.classList.add('is-active');
                else el.classList.add('is-future');
            }

            if (idx >= 0 && lineEls[idx]) {
                var activeEl = lineEls[idx];
                var containerH = bar.clientHeight;
                var offset = activeEl.offsetTop - (containerH / 2) + (activeEl.offsetHeight / 2);
                linesWrap.style.transform = 'translateY(' + (-offset) + 'px)';
            }
        }

        function setVisible(v) {
            State.lyrics = !!v;
            saveState();
            if (!v) unmount();
            else if (currentSong) {
                mount();
                show(currentSong);
            }
        }

        return {
            mount: mount,
            unmount: unmount,
            show: show,
            hide: hide,
            clear: clear,
            update: update,
            setVisible: setVisible
        };
    })();

    /* ============================================================
       11) SOWGAT
       ============================================================ */
    var Gift = (function () {
        var btn = null;

        function canOpen() { return lsGet(KEYS.gift) !== todayStr(); }

        function mount() {
            if (btn) return;
            btn = document.createElement('button');
            btn.className = 'ny-gift-btn';
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Gündelik sowgat');
            btn.innerHTML = '<span class="ny-gift-icon">🎁</span><span class="ny-gift-badge">!</span>';
            document.body.appendChild(btn);
            btn.addEventListener('click', open);
            updateState();
        }

        function unmount() {
            if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
            btn = null;
        }

        function updateState() {
            if (!btn) return;
            var badge = btn.querySelector('.ny-gift-badge');
            if (!canOpen()) {
                btn.classList.add('ny-gift-opened');
                badge.textContent = '✓';
            } else {
                btn.classList.remove('ny-gift-opened');
                badge.textContent = '!';
            }
        }

        function open() {
            if (!canOpen()) { toast('🎁 Ertir täze sowgat gelýär!'); return; }
            lsSet(KEYS.gift, todayStr());
            var pick = CONFIG.giftMessages[Math.floor(Math.random() * CONFIG.giftMessages.length)];
            showModal(pick);
            setTimeout(function () { Fireworks.celebrate(); }, 200);
            updateState();
        }

        function showModal(pick) {
            var root = getModalRoot();
            root.innerHTML = '';
            var box = document.createElement('div');
            box.className = 'modal-dialog ny-gift-dialog';
            box.innerHTML =
                '<div class="ny-gift-big-emoji">' + pick.emoji + '</div>' +
                '<h3 class="modal-title">🎁 Günüň Sowgady</h3>' +
                '<p class="ny-gift-text">' + pick.text + '</p>' +
                '<div class="modal-actions">' +
                '<button class="btn btn-primary" data-act="ok" type="button">Ajap! 🎉</button>' +
                '</div>';
            root.appendChild(box);
            box.querySelector('[data-act="ok"]').onclick = function () { root.innerHTML = ''; };
            miniConfetti(40);
        }

        function setVisible(v) { if (v) mount(); else unmount(); }

        return { mount: mount, unmount: unmount, setVisible: setVisible, open: open };
    })();

    /* ============================================================
       12) ARZUWTUTMA
       ============================================================ */
    var Wish = (function () {
        var btn = null;

        function mount() {
            if (btn) return;
            btn = document.createElement('button');
            btn.className = 'ny-wish-btn';
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Arzuw tut');
            btn.innerHTML = '<span class="ny-wish-icon">📝</span><span class="ny-wish-label">Arzuw</span>';
            document.body.appendChild(btn);
            btn.addEventListener('click', openModal);
        }

        function unmount() {
            if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
            btn = null;
        }

        function openModal() {
            var root = getModalRoot();
            root.innerHTML = '';
            var box = document.createElement('div');
            box.className = 'modal-dialog ny-wish-dialog';
            box.innerHTML =
                '<h3 class="modal-title">📝 Täze Ýyl Arzuwy</h3>' +
                '<p class="modal-text">Arzuwyňy ýaz, asmana uçsun! ✨</p>' +
                '<textarea class="ny-wish-input" maxlength="120" placeholder="Mysal üçin: Bagtly we sagdyn ýyl arzuw edýärin..."></textarea>' +
                '<div class="ny-wish-charcount"><span data-charcount>0</span>/120</div>' +
                '<div class="modal-actions">' +
                '<button class="btn btn-ghost" data-act="cancel" type="button">Ýatyrmak</button>' +
                '<button class="btn btn-primary" data-act="send" type="button">🌟 Ugratmak</button>' +
                '</div>';
            root.appendChild(box);

            var input = box.querySelector('.ny-wish-input');
            var counter = box.querySelector('[data-charcount]');
            input.focus();
            input.addEventListener('input', function () { counter.textContent = input.value.length; });
            box.querySelector('[data-act="cancel"]').onclick = function () { root.innerHTML = ''; };
            box.querySelector('[data-act="send"]').onclick = function () {
                var text = input.value.trim();
                if (!text) { input.focus(); input.style.borderColor = '#ef4444'; return; }
                send(text);
                root.innerHTML = '';
            };
        }

        function send(text) {
            try {
                var arr = JSON.parse(lsGet(KEYS.wishes) || '[]');
                arr.unshift({ text: text, date: new Date().toISOString() });
                lsSet(KEYS.wishes, JSON.stringify(arr.slice(0, 50)));
            } catch (e) { }
            flyWish(text);
            setTimeout(function () { Fireworks.celebrate(); }, 300);
            toast('✨ Arzuwyň asmana uçdy!');
        }

        function flyWish(text) {
            var el = document.createElement('div');
            el.className = 'ny-wish-fly';
            el.textContent = '🌟 ' + text;
            el.style.left = (20 + Math.random() * 50) + 'vw';
            document.body.appendChild(el);
            setTimeout(function () {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 5000);
        }

        function setVisible(v) { if (v) mount(); else unmount(); }

        return { mount: mount, unmount: unmount, setVisible: setVisible, open: openModal };
    })();

    /* ============================================================
       13) PLEÝER
       ============================================================ */
    var Player = (function () {
        var wrap = null, audio = null;
        var btn, statusEl, titleEl, closeBtn, nextBtn, prevBtn, volInput;
        var playing = false;
        var loaded = false;
        var songIndex = State._songIndex || 0;
        if (songIndex >= CONFIG.songs.length || songIndex < 0) songIndex = 0;
        var volume = typeof State._volume === 'number' ? State._volume : CONFIG.defaultVolume;

        function getCurrentSong() {
            if (!CONFIG.songs || !CONFIG.songs.length) return null;
            if (!CONFIG.songs[songIndex]) songIndex = 0;
            return CONFIG.songs[songIndex] || CONFIG.songs[0] || null;
        }

        function mount() {
            if (wrap) { wrap.style.display = ''; return; }

            wrap = document.createElement('div');
            wrap.className = 'ny-vinyl-player';
            wrap.innerHTML =
                '<button class="ny-vinyl-btn" type="button" aria-label="Aýdym goýber">' +
                '<div class="ny-vinyl-disc">' +
                '<div class="ny-vinyl-label"></div>' +
                '</div>' +
                '<div class="ny-vinyl-arm"></div>' +
                '</button>' +
                '<div class="ny-vinyl-info">' +
                '<span class="ny-vinyl-title"></span>' +
                '<span class="ny-vinyl-status">Basyň → diňläň</span>' +
                '</div>' +
                '<div class="ny-vinyl-controls">' +
                '<button class="ny-vinyl-ctrl ny-song-prev" type="button" aria-label="Öňki">⏮</button>' +
                '<button class="ny-vinyl-ctrl ny-song-next" type="button" aria-label="Indiki">⏭</button>' +
                '</div>' +
                '<div class="ny-vol-wrap">' +
                '<span class="ny-vol-icon">🔊</span>' +
                '<input class="ny-vol" type="range" min="0" max="100" step="1" value="' +
                Math.round(volume * 100) + '" aria-label="Ses derejesi">' +
                '</div>' +
                '<button class="ny-vinyl-close" type="button" aria-label="Gizle">✕</button>';

            document.body.appendChild(wrap);

            btn = wrap.querySelector('.ny-vinyl-btn');
            statusEl = wrap.querySelector('.ny-vinyl-status');
            titleEl = wrap.querySelector('.ny-vinyl-title');
            closeBtn = wrap.querySelector('.ny-vinyl-close');
            nextBtn = wrap.querySelector('.ny-song-next');
            prevBtn = wrap.querySelector('.ny-song-prev');
            volInput = wrap.querySelector('.ny-vol');

            audio = new Audio();
            audio.preload = 'none';
            audio.loop = false;
            audio.volume = volume;

            updateTitle();

            /* ✅ Ýeke aýdym bolsa öňki/indiki düwmelerini gizle */
            if (CONFIG.songs.length <= 1) {
                var ctrls = wrap.querySelector('.ny-vinyl-controls');
                if (ctrls) ctrls.style.display = 'none';
            }

            btn.addEventListener('click', togglePlay);
            closeBtn.addEventListener('click', close);
            nextBtn.addEventListener('click', next);
            prevBtn.addEventListener('click', prev);
            volInput.addEventListener('input', onVolumeChange);

            /* Aýdym sözleriniň sazlaşygy */
            audio.addEventListener('timeupdate', function () {
                if (playing) Lyrics.update(audio.currentTime);
            });

            audio.addEventListener('play', function () {
                var song = getCurrentSong();
                if (song && song.lyrics && song.lyrics.length && State.lyrics) {
                    Lyrics.show(song);
                }
            });

            audio.addEventListener('pause', function () {
                Lyrics.hide();
            });

            audio.addEventListener('ended', function () {
                playing = false;
                wrap.classList.remove('is-playing');
                setStatus('▶ Tamamlandy — Basyň');
                Lyrics.hide();
            });

            audio.addEventListener('error', function () {
                setStatus('⚠ Faýl tapylmady', true);
                wrap.classList.remove('is-playing');
                playing = false;
                Lyrics.hide();
            });

            if (State._playerWasOn === 'on') {
                tryAutoPlay();
            }
        }

        function unmount() {
            if (audio) audio.pause();
            playing = false;
            if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
            wrap = null;
            audio = null;
            Lyrics.clear();
        }

        function setVisible(v) {
            if (v) mount();
            else if (wrap) wrap.style.display = 'none';
        }

        function tryAutoPlay() {
            ensureLoaded();
            var p = audio.play();
            if (p && p.then) {
                p.then(function () {
                    wrap.classList.add('is-playing');
                    setStatus('▶ Ýaňlanýar');
                    playing = true;
                    var song = getCurrentSong();
                    if (song) Lyrics.show(song);
                }).catch(function () {
                    setStatus('Basyň → diňläň');
                });
            }
        }

        function ensureLoaded() {
            if (loaded) return;
            loaded = true;
            audio.src = CONFIG.songs[songIndex].src;
            audio.load();
        }

        function reloadTrack() {
            audio.pause();
            audio.src = CONFIG.songs[songIndex].src;
            audio.load();
            loaded = true;
            Lyrics.clear();
        }

        function togglePlay() {
            ensureLoaded();
            if (playing) {
                audio.pause();
                wrap.classList.remove('is-playing');
                setStatus('⏸ Saklandy');
                playing = false;
                Lyrics.hide();
                State._playerWasOn = 'off';
                saveState();
            } else {
                setStatus('Ýüklenýär...');
                var p = audio.play();
                if (p && p.then) {
                    p.then(function () {
                        wrap.classList.add('is-playing');
                        setStatus('▶ Ýaňlanýar');
                        playing = true;
                        State._playerWasOn = 'on';
                        saveState();
                        var song = getCurrentSong();
                        if (song) Lyrics.show(song);
                    }).catch(function () {
                        setStatus('⚠ Goýberip bolmady', true);
                        playing = false;
                    });
                }
            }
        }

        function next() {
            if (CONFIG.songs.length <= 1) return;
            songIndex = (songIndex + 1) % CONFIG.songs.length;
            State._songIndex = songIndex;
            saveState();
            updateTitle();
            reloadTrack();
            if (playing) {
                audio.play().then(function () {
                    var song = getCurrentSong();
                    if (song) Lyrics.show(song);
                }).catch(function () { });
            }
        }

        function prev() {
            if (CONFIG.songs.length <= 1) return;
            songIndex = (songIndex - 1 + CONFIG.songs.length) % CONFIG.songs.length;
            State._songIndex = songIndex;
            saveState();
            updateTitle();
            reloadTrack();
            if (playing) {
                audio.play().then(function () {
                    var song = getCurrentSong();
                    if (song) Lyrics.show(song);
                }).catch(function () { });
            }
        }

        function updateTitle() {
            if (!titleEl) return;
            var song = CONFIG.songs[songIndex] || CONFIG.songs[0];
            titleEl.textContent = song ? song.title : '🎵';
        }

        function onVolumeChange() {
            volume = parseInt(volInput.value, 10) / 100;
            if (audio) audio.volume = volume;
            State._volume = volume;
            saveState();
        }

        function setStatus(text, isError) {
            if (!statusEl) return;
            statusEl.textContent = text;
            statusEl.style.color = isError ? '#f87171' : '';
        }

        function close() {
            if (audio) audio.pause();
            playing = false;
            if (wrap) wrap.style.display = 'none';
            State.player = false;
            saveState();
            Lyrics.clear();
            var settingsBtn = document.querySelector('.ny-settings-btn');
            if (settingsBtn) settingsBtn.classList.add('has-news');
            toast('🎵 Pleýer gizlenildi — Sazlamalardan yzyna açyp bilersiňiz');
        }

        function getAudio() { return audio; }

        return {
            mount: mount,
            unmount: unmount,
            setVisible: setVisible,
            getCurrentSong: getCurrentSong,
            getAudio: getAudio
        };
    })();

    /* ============================================================
       14) SAZLAMALAR PENJIRESI
       ============================================================ */
    var SettingsUI = (function () {
        var btn = null;

        var ITEMS = [
            { key: 'snow', icon: '❄️', label: 'Gar Däneleri', desc: 'Yzky meýdanda gar ýagsyn' },
            { key: 'stars', icon: '⭐', label: 'Aýan Ýyldyzlar', desc: 'Ara-da ýyldyzlar uçsun' },
            { key: 'fireworks', icon: '🎆', label: 'Feýerwerkler', desc: 'Gutlaglarda feýerwerk atylsyn' },
            { key: 'countdown', icon: '🕰️', label: 'Yza Hasap', desc: 'Ýokarda täze ýyl sagady' },
            { key: 'gift', icon: '🎁', label: 'Gündelik Sowgat', desc: 'Günde 1 sowgat gutusy' },
            { key: 'wish', icon: '📝', label: 'Arzuw', desc: 'Arzuw ýazmak düwmesi' },
            { key: 'player', icon: '🎵', label: 'Aýdym Pleýeri', desc: 'Plastinka pleýeri we aýdymlar' },
            { key: 'lyrics', icon: '🎤', label: 'Aýdym Sözleri', desc: 'Karaoke görnüşli sözler' },
            { key: 'midnight', icon: '🎉', label: 'Täze Ýyl Gijesi', desc: '1-nji ýanwar 00:00-da awtomatik gutlag' }
        ];

        function mount() {
            if (btn) return;
            btn = document.createElement('button');
            btn.className = 'ny-settings-btn';
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Täze Ýyl Sazlamalary');
            btn.innerHTML = '🎄';
            document.body.appendChild(btn);
            btn.addEventListener('click', openModal);
        }

        function openModal() {
            btn.classList.remove('has-news');

            var root = getModalRoot();
            root.innerHTML = '';

            var box = document.createElement('div');
            box.className = 'modal-dialog ny-settings-dialog';

            var itemsHtml = ITEMS.map(function (item) {
                var on = State[item.key];
                return (
                    '<div class="ny-setting-item">' +
                    '<div class="ny-setting-icon">' + item.icon + '</div>' +
                    '<div class="ny-setting-text">' +
                    '<b>' + item.label + '</b>' +
                    '<small>' + item.desc + '</small>' +
                    '</div>' +
                    '<button class="ny-switch ' + (on ? 'is-on' : '') + '" ' +
                    'data-key="' + item.key + '" type="button" role="switch" ' +
                    'aria-checked="' + (on ? 'true' : 'false') + '">' +
                    '<span class="ny-switch-knob"></span>' +
                    '</button>' +
                    '</div>'
                );
            }).join('');

            box.innerHTML =
                '<div class="ny-settings-head">' +
                '<div>' +
                '<h3 class="modal-title">🎄 Täze Ýyl Sazlamalary</h3>' +
                '<p class="modal-text">Islän aýratynlyklaryňyzy açyň ýa-da ýapyň</p>' +
                '</div>' +
                '</div>' +
                '<div class="ny-settings-list">' + itemsHtml + '</div>' +
                '<div class="ny-settings-actions">' +
                '<button class="btn btn-ghost" data-act="all-off" type="button">🔕 Hemmesini Ýap</button>' +
                '<button class="btn btn-primary" data-act="all-on" type="button">✨ Hemmesini Aç</button>' +
                '</div>' +
                '<div class="modal-actions">' +
                '<button class="btn btn-primary" data-act="close" type="button">Bolýar</button>' +
                '</div>';

            root.appendChild(box);

            box.querySelectorAll('.ny-switch').forEach(function (sw) {
                sw.addEventListener('click', function () {
                    var key = sw.getAttribute('data-key');
                    toggle(key, sw);
                });
            });

            box.querySelector('[data-act="all-on"]').onclick = function () {
                ITEMS.forEach(function (i) {
                    if (!State[i.key]) { State[i.key] = true; applyFeature(i.key); }
                });
                saveState();
                refreshSwitches(box);
                toast('✨ Ähli aýratynlyklar açyldy');
            };

            box.querySelector('[data-act="all-off"]').onclick = function () {
                ITEMS.forEach(function (i) {
                    if (State[i.key]) { State[i.key] = false; applyFeature(i.key); }
                });
                saveState();
                refreshSwitches(box);
                toast('🔕 Ähli aýratynlyklar ýapyldy');
            };

            box.querySelector('[data-act="close"]').onclick = function () {
                root.innerHTML = '';
            };

            root.onclick = function (e) { if (e.target === root) root.innerHTML = ''; };
        }

        function refreshSwitches(box) {
            box.querySelectorAll('.ny-switch').forEach(function (sw) {
                var key = sw.getAttribute('data-key');
                var on = State[key];
                sw.classList.toggle('is-on', on);
                sw.setAttribute('aria-checked', on ? 'true' : 'false');
            });
        }

        function toggle(key, sw) {
            State[key] = !State[key];
            sw.classList.toggle('is-on', State[key]);
            sw.setAttribute('aria-checked', State[key] ? 'true' : 'false');
            saveState();
            applyFeature(key);
        }

        return { mount: mount, open: openModal };
    })();

    /* ============================================================
       15) ULANMAK
       ============================================================ */
    function applyFeature(key) {
        switch (key) {
            case 'snow':
                if (State.snow) Snow.start(); else Snow.stop();
                break;
            case 'stars':
                if (State.stars) Stars.start(); else Stars.stop();
                break;
            case 'fireworks':
                if (!State.fireworks && Fireworks.init) Fireworks.init();
                break;
            case 'countdown':
                Countdown.setVisible(State.countdown);
                break;
            case 'gift':
                Gift.setVisible(State.gift);
                break;
            case 'wish':
                Wish.setVisible(State.wish);
                break;
            case 'player':
                Player.setVisible(State.player);
                break;
            case 'lyrics':
                Lyrics.setVisible(State.lyrics);
                if (!State.lyrics) Lyrics.clear();
                else {
                    var song = Player.getCurrentSong();
                    if (song) Lyrics.show(song);
                }
                break;
            case 'midnight':
                break;
        }
    }

    function applyAll() {
        if (State.snow) Snow.start(); else Snow.stop();
        if (State.stars) Stars.start(); else Stars.stop();
        Countdown.setVisible(State.countdown);
        Gift.setVisible(State.gift);
        Wish.setVisible(State.wish);
        if (State.player) Player.mount(); else Player.setVisible(false);
    }

    /* ============================================================
       16) ÝARY GIJE GUTLAGY
       ============================================================ */
    var Midnight = (function () {
        var timer = null;
        var celebrated = false;

        function start() {
            if (timer) return;
            timer = setInterval(check, 30000);
            check();
        }

        function check() {
            if (!State.midnight) return;
            var now = new Date();
            if (now.getMonth() === 0 && now.getDate() === 1 &&
                now.getHours() === 0 && now.getMinutes() === 0 && !celebrated) {
                celebrated = true;
                celebrate();
                setTimeout(function () { celebrated = false; }, 120000);
            }
        }

        function celebrate() {
            toast('🎉 Happy New Year! 🎉');
            Fireworks.celebrate();
            setTimeout(function () { Fireworks.celebrate(); }, 1000);
            setTimeout(function () { Fireworks.celebrate(); }, 2200);
            setTimeout(function () { Fireworks.celebrate(); }, 3500);
            miniConfetti(80);
        }

        return { start: start, celebrate: celebrate };
    })();

    /* ============================================================
       17) BAŞLATMAK
       ============================================================ */
    function init() {
        console.log('🎄 New Year Module v6.0 loaded (Last Christmas, sinhrondama aýryldy)');
        SettingsUI.mount();
        applyAll();
        Midnight.start();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    /* ============================================================
       18) UMUMY API
       ============================================================ */
    window.NY = {
        version: '6.0',
        config: CONFIG,

        showPlayer: function () { State.player = true; saveState(); Player.setVisible(true); },
        hidePlayer: function () { State.player = false; saveState(); Player.setVisible(false); },

        openSettings: function () { SettingsUI.open(); },
        getSettings: function () { return Object.assign({}, State); },
        setSetting: function (key, val) {
            State[key] = !!val;
            saveState();
            applyFeature(key);
        },

        toggleSnow: function () { State.snow = !State.snow; saveState(); applyFeature('snow'); },
        toggleStars: function () { State.stars = !State.stars; saveState(); applyFeature('stars'); },
        toggleFireworks: function () { State.fireworks = !State.fireworks; saveState(); applyFeature('fireworks'); },
        toggleCountdown: function () { State.countdown = !State.countdown; saveState(); applyFeature('countdown'); },
        toggleLyrics: function () { State.lyrics = !State.lyrics; saveState(); applyFeature('lyrics'); },

        fireworks: { burst: Fireworks.burst, celebrate: Fireworks.celebrate },
        snow: { start: Snow.start, stop: Snow.stop },
        stars: { start: Stars.start, stop: Stars.stop },
        celebrate: function () { Midnight.celebrate(); },

        lyrics: {
            current: function () { return Player.getCurrentSong(); },
            show: function () {
                var song = Player.getCurrentSong();
                if (song) Lyrics.show(song);
            }
        },

        gift: { open: Gift.open },
        wish: { open: Wish.open },
        getWishes: function () {
            try { return JSON.parse(lsGet(KEYS.wishes) || '[]'); }
            catch (e) { return []; }
        }
    };
})();