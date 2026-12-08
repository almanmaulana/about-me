/* =========================================
   ALMAN PORTFOLIO
   JAVASCRIPT INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       THEME TOGGLE - DARK & LIGHT MODE
    ===================================== */

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.querySelector(".theme-icon");

    // Mengambil tema yang tersimpan
    const savedTheme = localStorage.getItem("portfolio-theme");

    // Tema default adalah dark
    let currentTheme = savedTheme || "dark";

    // Fungsi untuk menerapkan tema
    function applyTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        if (theme === "light") {

            if (themeIcon) {
                themeIcon.textContent = "☾";
            }

            if (themeToggle) {
                themeToggle.setAttribute(
                    "aria-label",
                    "Aktifkan Dark Mode"
                );
            }

        } else {

            if (themeIcon) {
                themeIcon.textContent = "☀";
            }

            if (themeToggle) {
                themeToggle.setAttribute(
                    "aria-label",
                    "Aktifkan Light Mode"
                );
            }

        }

        localStorage.setItem("portfolio-theme", theme);

    }

    // Terapkan tema saat halaman dibuka
    applyTheme(currentTheme);

    // Tombol pergantian tema
    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            currentTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(currentTheme);

        });

    }



/* =====================================
   PORTFOLIO TABS INTERACTION
===================================== */

const portfolioTabs = document.querySelectorAll(".portfolio-tab");
const portfolioPanels = document.querySelectorAll(".portfolio-panel");

portfolioTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const targetTab = tab.dataset.tab;

        // Menghapus status aktif semua tombol
        portfolioTabs.forEach((item) => {

            item.classList.remove("active");

            item.setAttribute("aria-selected", "false");

        });

        // Menonaktifkan semua panel
        portfolioPanels.forEach((panel) => {

            panel.classList.remove("active");
            panel.hidden = true;

        });

        // Mengaktifkan tombol yang dipilih
        tab.classList.add("active");

        tab.setAttribute("aria-selected", "true");

        // Menampilkan panel yang dipilih
        const activePanel = document.querySelector(
            `.portfolio-panel[data-panel="${targetTab}"]`
        );

        if (activePanel) {

            activePanel.hidden = false;

            activePanel.classList.add("active");

        }

    });

});
    /* =====================================
       1. ELEMENT SELECTORS
    ===================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    const navLinks = document.querySelectorAll(".nav-link");

    const typingText = document.getElementById("typing-text");

    const progressBar = document.getElementById("scroll-progress");

    const currentYear = document.getElementById("current-year");

    
    /* =====================================
       2. AUTOMATIC FOOTER YEAR
    ===================================== */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       3. MOBILE NAVIGATION
    ===================================== */

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            navbar.classList.toggle("open");

            const isOpen = navbar.classList.contains("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        // Tutup menu setelah memilih navigasi

        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                navbar.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

        // Tutup menu jika pengguna klik di luar navbar

        document.addEventListener("click", (event) => {

            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navbar.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* =====================================
       4. TYPING TEXT ANIMATION
    ===================================== */

    if (typingText) {

        const words = [
            "Technology",
            "Creativity",
            "New Experiences",
            "Self Development"
        ];

        let wordIndex = 0;
        let charIndex = 0;

        let isDeleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (isDeleting) {

                charIndex--;

            } else {

                charIndex++;

            }

            typingText.textContent = currentWord.substring(
                0,
                charIndex
            );

            let speed = isDeleting ? 45 : 90;

            // Jika satu kata sudah selesai diketik

            if (!isDeleting && charIndex === currentWord.length) {

                isDeleting = true;

                speed = 1300;

            }

            // Jika satu kata sudah selesai dihapus

            else if (isDeleting && charIndex === 0) {

                isDeleting = false;

                wordIndex = (wordIndex + 1) % words.length;

                speed = 350;

            }

            setTimeout(typeEffect, speed);

        }

        typeEffect();

    }


    /* =====================================
       5. SCROLL REVEAL ANIMATION
    ===================================== */

    
const revealElements = document.querySelectorAll(`
    .section-heading,
    .home-content,
    .home-image,
    .about-content,

    /* EDUCATION & EXPERIENCE */
    .education-card,
    .experience-card,

    /* ABOUT */
    .about-stats .stat-card,

    /* FAVORITE MUSIC */
    .music-intro,
    .music-showcase,

    /* PORTFOLIO */
    .portfolio-tabs,
    .portfolio-panel,
    .project-card,
    .certificate-card,
    .award-card,

    /* CONTACT */
    .contact-left-column,
    .contact-right-column,
    .contact-card,
    .comments-card
`);

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealElements.forEach((element) => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach((element) => {

            element.classList.add("show");

        });

    }


    /* =====================================
       6. SCROLL PROGRESS BAR
    ===================================== */

    function updateProgress() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        if (progressBar) {

            progressBar.style.width = progress + "%";

        }

    }

    window.addEventListener(
        "scroll",
        updateProgress,
        { passive: true }
    );

    updateProgress();


    /* =====================================
       7. ACTIVE NAVIGATION ON SCROLL
    ===================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach((section) => {

            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 180) {

                currentSection = section.getAttribute("id");

            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    /* =====================================
       8. PARTICLE BACKGROUND ANIMATION
       FLOATING WHITE LIGHT PARTICLES
    ===================================== */

    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas?.getContext("2d");

    if (canvas && ctx) {

        let particles = [];
        let canvasWidth = 0;
        let canvasHeight = 0;

        const particleCount = Math.min(
            35,
            Math.floor(window.innerWidth / 35)
        );

        function resizeCanvas() {

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvasWidth = window.innerWidth;
            canvasHeight = window.innerHeight;

            canvas.width = canvasWidth * pixelRatio;
            canvas.height = canvasHeight * pixelRatio;

            canvas.style.width = canvasWidth + "px";
            canvas.style.height = canvasHeight + "px";

            ctx.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );

            createParticles();
        }


        // Membuat titik cahaya

        function createParticles() {

            particles = [];

            for (let i = 0; i < particleCount; i++) {

                particles.push({

                    x: Math.random() * canvasWidth,
                    y: Math.random() * canvasHeight,

                    // Ukuran titik lebih terlihat
                    radius: Math.random() * 1.5 + 0.8,

                    // Gerakan melayang lebih terlihat
                    speedX: (Math.random() - 0.5) * 0.7,
                    speedY: (Math.random() - 0.5) * 0.7,

                    // Cahaya lebih terang
                    opacity: Math.random() * 0.45 + 0.45,

                    // Efek berkelap-kelip
                    twinkleSpeed: Math.random() * 0.012 + 0.004,
                    twinkleOffset: Math.random() * Math.PI * 2

                });

            }

        }


        // Animasi titik cahaya

        function drawParticles() {

            ctx.clearRect(
                0,
                0,
                canvasWidth,
                canvasHeight
            );

            particles.forEach((particle) => {

                // Gerakan melayang
                particle.x += particle.speedX;
                particle.y += particle.speedY;

                // Cahaya muncul kembali jika keluar layar
                if (particle.x < -10) particle.x = canvasWidth + 10;
                if (particle.x > canvasWidth + 10) particle.x = -10;

                if (particle.y < -10) particle.y = canvasHeight + 10;
                if (particle.y > canvasHeight + 10) particle.y = -10;

                // Efek cahaya yang perlahan berdenyut
                particle.twinkleOffset += particle.twinkleSpeed;

                const glowOpacity =
                    particle.opacity *
                    (0.65 + Math.sin(particle.twinkleOffset) * 0.35);

                // Warna cahaya menyesuaikan tema
                const isLightMode =
                    document.documentElement.getAttribute("data-theme") === "light";

                const particleColor = isLightMode
                    ? "80, 100, 130"
                    : "255, 255, 255";

                // Cahaya putih
                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(${particleColor}, ${glowOpacity})`;

                ctx.shadowBlur = 12;

                ctx.shadowColor =
                    `rgba(${particleColor}, 0.9)`;

                ctx.fill();

            });

            ctx.shadowBlur = 0;

            requestAnimationFrame(drawParticles);
        }

        resizeCanvas();

        window.addEventListener("resize", resizeCanvas);

        drawParticles();

    }


    /* =====================================
       ABOUT PHOTO - CURSOR MASK REVEAL
    ===================================== */

    const aboutPhoto = document.getElementById("about-photo");
    const aboutSection = document.getElementById("about");

    if (aboutPhoto) {

        // Mengatur posisi efek cursor
        function moveReveal(x, y) {

            const rect = aboutPhoto.getBoundingClientRect();

            const posX = x - rect.left;
            const posY = y - rect.top;

            aboutPhoto.style.setProperty(
                "--mask-x",
                `${posX}px`
            );

            aboutPhoto.style.setProperty(
                "--mask-y",
                `${posY}px`
            );

        }

        // Komputer / laptop
        aboutPhoto.addEventListener("pointerenter", (event) => {

            if (
                event.pointerType !== "touch" &&
                aboutPhoto.classList.contains("intro-done")
            ) {

                aboutPhoto.classList.add("is-active");

                moveReveal(event.clientX, event.clientY);

            }

        });

        aboutPhoto.addEventListener("pointermove", (event) => {

            if (
                event.pointerType !== "touch" &&
                aboutPhoto.classList.contains("is-active")
            ) {

                moveReveal(event.clientX, event.clientY);

            }

        });

        aboutPhoto.addEventListener("pointerleave", (event) => {

            if (event.pointerType !== "touch") {

                aboutPhoto.classList.remove("is-active");

            }

        });

      
 
       // HP / LAYAR SENTUH
        aboutPhoto.addEventListener("pointerdown", (event) => {

            if (
                event.pointerType === "touch" &&
                aboutPhoto.classList.contains("intro-done")
            ) {

                aboutPhoto.classList.add("is-active");

                moveReveal(event.clientX, event.clientY);

            }

        });

        aboutPhoto.addEventListener("pointermove", (event) => {

            if (
                event.pointerType === "touch" &&
                aboutPhoto.classList.contains("is-active")
            ) {

                moveReveal(event.clientX, event.clientY);

            }

        });

        aboutPhoto.addEventListener("pointerup", (event) => {

            if (event.pointerType === "touch") {
                aboutPhoto.classList.remove("is-active");
            }

        });

        aboutPhoto.addEventListener("pointercancel", () => {

            aboutPhoto.classList.remove("is-active");

        });


    }


    /* =====================================
       ABOUT INTRO - BATMAN TO ALMAN
       HANYA BERJALAN SATU KALI
    ===================================== */

    if (
        aboutPhoto &&
        aboutSection &&
        "IntersectionObserver" in window
    ) {

        const introObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        const batman = aboutPhoto.querySelector(
                            ".photo-hover"
                        );

                        if (!batman) return;

                        // Menunggu animasi intro selesai
                        const finishIntro = (event) => {

                            if (event.propertyName === "opacity") {

                                aboutPhoto.classList.add("intro-done");

                                batman.removeEventListener(
                                    "transitionend",
                                    finishIntro
                                );

                            }

                        };

                        batman.addEventListener(
                            "transitionend",
                            finishIntro
                        );

                        // Memulai animasi Batman menjadi Alman
                        aboutPhoto.classList.add("intro-start");

                        // Intro hanya berjalan satu kali
                        observer.unobserve(aboutSection);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        introObserver.observe(aboutSection);

    }


    /* =====================================
       PORTFOLIO COUNTERS - AUTO COUNT
    ===================================== */

    function updatePortfolioCounters() {

        const counterTargets = [

            {
                selector: ".projects-container .project-card",
                counterId: "project-count"
            },

            {
                selector: ".certificates-container .certificate-card",
                counterId: "certificate-count"
            },

            {
                selector: ".awards-container .award-card",
                counterId: "award-count"
            }

        ];

        counterTargets.forEach(({ selector, counterId }) => {

            const counter = document.getElementById(counterId);

            if (!counter) return;

            const total = document.querySelectorAll(selector).length;

            counter.textContent = total.toString().padStart(2, "0");

        });

    }

    updatePortfolioCounters();


    /* =====================================
       9. CONSOLE MESSAGE
    ===================================== */

    console.log(
        "%c Welcome to Alman Portfolio! ",
        "background: #5ce1e6; color: #070910; padding: 8px; font-weight: bold;"
    );

});


/* =========================================
   FAVORITE MUSIC INTERACTION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const audio = document.getElementById("favorite-audio");
    const button = document.getElementById("favorite-play");
    const track = document.querySelector(".favorite-track");
    const status = document.getElementById("track-status");

    if (!audio || !button || !track || !status) return;

    button.addEventListener("click", async () => {

        if (audio.paused) {

            try {
                await audio.play();

                track.classList.add("playing");
                button.textContent = "Ⅱ";
                button.setAttribute("aria-label", "Pause music");
                status.textContent = "Now playing";

            } catch (error) {

                status.textContent = "Unable to play music";
                console.warn("Audio playback failed:", error);

            }

        } else {

            audio.pause();

            track.classList.remove("playing");
            button.textContent = "▶";
            button.setAttribute("aria-label", "Play music");
            status.textContent = "Paused";

        }

    });

    audio.addEventListener("ended", () => {
        track.classList.remove("playing");
        button.textContent = "▶";
        status.textContent = "Finished";
    });

    audio.addEventListener("error", () => {
        status.textContent = "Music file not found";
    });

});

/* =========================================
   CONTACT FORM - SEND VIA EMAIL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contact-form");

    if (!contactForm) return;

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        if (!name || !email || !message) {
            alert("Mohon lengkapi semua kolom terlebih dahulu.");
            return;
        }

        const recipient = "almanmaulana321@gmail.com";

        const subject = encodeURIComponent(
            "Pesan dari Website Portfolio Alman"
        );

        const body = encodeURIComponent(
            `Nama: ${name}\n` +
            `Email: ${email}\n\n` +
            `Pesan:\n${message}`
        );

        const gmailURL =
        `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${subject}&body=${body}`;

    window.open(gmailURL, "_blank");
        });

});



/* =========================================
   COMMENTS - SUPABASE DATABASE
========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const commentForm = document.getElementById("comment-form");
    const commentList = document.getElementById("comment-list");
    const commentCount = document.getElementById("comment-count");

    if (!commentForm || !commentList || !commentCount) return;

    // SUPABASE CONFIGURATION
    const SUPABASE_URL = "https://srhrcuvxrjdmfmgiuyfj.supabase.co";
    const SUPABASE_KEY = "sb_publishable_hgLFYafT2XImd9PBA8GzxQ_aoWcMTP0";
    const supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    // FOOTER LIKE ELEMENTS
    const footerLike = document.getElementById("footer-like");
    const likeCount = document.getElementById("like-count");
    const likeIcon = footerLike?.querySelector(".like-icon");

// =========================================
// FOOTER LIKE SYSTEM
// =========================================

async function initializeLikeSystem() {

    if (!footerLike || !likeCount || !likeIcon) return;

    // Ambil sesi pengunjung
    let { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

    if (sessionError) {
        console.error("Gagal mengambil sesi:", sessionError);
        return;
    }

    let user = sessionData.session?.user;

    // Login anonim jika belum memiliki sesi
    if (!user) {
        const { data, error } =
            await supabaseClient.auth.signInAnonymously();

        if (error) {
            console.error("Login anonim gagal:", error);
            return;
        }

        user = data.user;
    }

    // Perbarui tampilan Like
    async function refreshLike() {

        const { count, error: countError } =
            await supabaseClient
                .from("likes")
                .select("*", { count: "exact", head: true });

        if (countError) {
            console.error("Gagal mengambil jumlah Like:", countError);
            return;
        }

        const { data: myLike, error: likeError } =
            await supabaseClient
                .from("likes")
                .select("id")
                .eq("user_id", user.id)
                .maybeSingle();

        if (likeError) {
            console.error("Gagal memeriksa Like:", likeError);
            return;
        }

        const isLiked = !!myLike;

        likeCount.textContent = count ?? 0;
        likeIcon.textContent = isLiked ? "♥" : "♡";

        footerLike.classList.toggle("is-liked", isLiked);
        footerLike.setAttribute("aria-pressed", String(isLiked));
    }

    // Tombol Like / Unlike
    footerLike.addEventListener("click", async () => {

        footerLike.disabled = true;

        const { data: existingLike, error: checkError } =
            await supabaseClient
                .from("likes")
                .select("id")
                .eq("user_id", user.id)
                .maybeSingle();

        if (checkError) {
            console.error("Gagal memeriksa Like:", checkError);
            footerLike.disabled = false;
            return;
        }

        let error;

        if (existingLike) {

            const result = await supabaseClient
                .from("likes")
                .delete()
                .eq("user_id", user.id);

            error = result.error;

        } else {

            const result = await supabaseClient
                .from("likes")
                .insert({ user_id: user.id });

            error = result.error;
        }

        if (error) {
            console.error("Gagal memperbarui Like:", error);
        } else {
            await refreshLike();
        }

        footerLike.disabled = false;
    });

    // Tampilkan jumlah Like saat halaman dibuka
    await refreshLike();
}

    initializeLikeSystem();

    console.log("LIKE SYSTEM BERHASIL DIPANGGIL");
 
// LOAD COMMENTS
async function loadComments() {

    commentList.textContent = "Memuat komentar...";

    // AMBIL SEMUA KOMENTAR
    const { data: comments, error } = await supabaseClient
        .from("comments")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Gagal mengambil komentar:", error);
        commentList.textContent = "Komentar gagal dimuat.";
        return;
    }

    // AMBIL DATA LIKE
    const { data: likes, error: likesError } = await supabaseClient
        .from("comment_likes")
        .select("comment_id, user_id");

    if (likesError) {
        console.error("Gagal mengambil Like komentar:", likesError);
        commentList.textContent = "Data Like gagal dimuat.";
        return;
    }

    // AMBIL ID PENGGUNA SAAT INI
    const { data: sessionData } = await supabaseClient.auth.getSession();
    const currentUserId = sessionData.session?.user?.id;

    // HITUNG JUMLAH LIKE SETIAP KOMENTAR
    const likeCounts = {};
    const likedComments = new Set();

    likes.forEach((like) => {
        likeCounts[like.comment_id] =
            (likeCounts[like.comment_id] || 0) + 1;

        if (like.user_id === currentUserId) {
            likedComments.add(like.comment_id);
        }
    });

    commentList.replaceChildren();
    commentCount.textContent = comments.length;

    if (comments.length === 0) {
        commentList.classList.add("comment-empty-state");
        commentList.textContent = "komentarnya dong 😁";
        return;
    }

    commentList.classList.remove("comment-empty-state");

    // KELOMPOKKAN KOMENTAR DAN BALASANNYA
    const commentMap = new Map();

    comments.forEach((item) => {
        commentMap.set(item.id, {
            ...item,
            replies: []
        });
    });

    const rootComments = [];

    commentMap.forEach((item) => {
        if (item.parent_id && commentMap.has(item.parent_id)) {
            commentMap.get(item.parent_id).replies.push(item);
        } else {
            rootComments.push(item);
        }
    });

    // FUNGSI MEMBUAT KOMENTAR SECARA BERTINGKAT
    function renderComment(item) {

        const thread = document.createElement("div");
        thread.className = "comment-thread";
        thread.dataset.commentId = item.id;

        const commentItem = document.createElement("div");
        commentItem.className = "comment-item";

        const commentBody = document.createElement("div");
        commentBody.className = "comment-body";

        const commentMeta = document.createElement("div");
        commentMeta.className = "comment-meta";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const time = document.createElement("time");
        time.textContent = new Date(item.created_at).toLocaleString("id-ID", {
            dateStyle: "medium",
            timeStyle: "short"
        });

        const message = document.createElement("p");
        message.textContent = item.comment;

        commentMeta.append(name, time);
        commentBody.append(commentMeta, message);

        // TOMBOL LIKE DAN BALAS
        const actions = document.createElement("div");
        actions.className = "comment-actions";

        const likeButton = document.createElement("button");
        likeButton.type = "button";
        likeButton.className = "comment-action-btn comment-like-btn";
        likeButton.dataset.action = "like";
        likeButton.dataset.commentId = item.id;

        const isLiked = likedComments.has(item.id);

        likeButton.classList.toggle("is-liked", isLiked);
        likeButton.textContent =
            `${isLiked ? "♥" : "♡"} ${likeCounts[item.id] || 0}`;

        const replyButton = document.createElement("button");
        replyButton.type = "button";
        replyButton.className = "comment-action-btn";
        replyButton.dataset.action = "reply";
        replyButton.dataset.commentId = item.id;
        replyButton.textContent = "Balas";

        actions.append(likeButton, replyButton);
        commentBody.append(actions);
        commentItem.append(commentBody);
        thread.append(commentItem);

        // AREA BALASAN
        if (item.replies.length > 0) {

            const replyToggle = document.createElement("button");
            replyToggle.type = "button";
            replyToggle.className =
                "comment-action-btn comment-reply-toggle";
            replyToggle.dataset.action = "toggle-replies";
            replyToggle.dataset.commentId = item.id;
            replyToggle.textContent =
                `Lihat ${item.replies.length} balasan`;

            const repliesContainer = document.createElement("div");
            repliesContainer.className = "comment-replies";
            repliesContainer.hidden = true;

            item.replies.forEach((reply) => {
                repliesContainer.append(renderComment(reply));
            });

            thread.append(replyToggle, repliesContainer);
        }

        return thread;
    }

    // TAMPILKAN KOMENTAR UTAMA
    rootComments.forEach((item) => {
        commentList.append(renderComment(item));
    });
}

// =========================================
// COMMENT LIKE, REPLY & REPLY TOGGLE
// =========================================

// AMBIL USER ANONIM
async function getCommentUser() {
    const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

    if (sessionError) {
        console.error("Gagal mengambil sesi:", sessionError);
        return null;
    }

    let user = sessionData.session?.user;

    if (!user) {
        const { data, error } =
            await supabaseClient.auth.signInAnonymously();

        if (error) {
            console.error("Login anonim gagal:", error);
            return null;
        }

        user = data.user;
    }

    return user;
}


// EVENT KLIK TOMBOL KOMENTAR
commentList.addEventListener("click", async (event) => {

    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const commentId = button.dataset.commentId;

    // LIKE / UNLIKE
    if (action === "like") {

        button.disabled = true;

        try {
            const user = await getCommentUser();
            if (!user) return;

            const { data: existingLike, error: checkError } =
                await supabaseClient
                    .from("comment_likes")
                    .select("id")
                    .eq("comment_id", commentId)
                    .eq("user_id", user.id)
                    .maybeSingle();

            if (checkError) throw checkError;

            let result;

            if (existingLike) {
                result = await supabaseClient
                    .from("comment_likes")
                    .delete()
                    .eq("id", existingLike.id);
            } else {
                result = await supabaseClient
                    .from("comment_likes")
                    .insert({
                        comment_id: commentId,
                        user_id: user.id
                    });
            }

            if (result.error) throw result.error;

            await loadComments();

        } catch (error) {
            console.error("Gagal memperbarui Like komentar:", error);
            alert("Like gagal diperbarui. Coba lagi.");
        } finally {
            button.disabled = false;
        }
    }

    // BUKA FORM BALAS
    if (action === "reply") {

        const thread = button.closest(".comment-thread");
        let replyForm = thread.querySelector(".reply-form");

        if (replyForm) {
            replyForm.hidden = !replyForm.hidden;
            return;
        }

        replyForm = document.createElement("form");
        replyForm.className = "reply-form";

        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.name = "name";
        nameInput.placeholder = "Nama kamu";
        nameInput.maxLength = 50;
        nameInput.required = true;

        const commentInput = document.createElement("textarea");
        commentInput.name = "comment";
        commentInput.placeholder = "Tulis balasan...";
        commentInput.maxLength = 1000;
        commentInput.required = true;

        const submitButton = document.createElement("button");
        submitButton.type = "submit";
        submitButton.textContent = "Kirim Balasan";

        replyForm.append(nameInput, commentInput, submitButton);
        thread.append(replyForm);

        commentInput.focus();
    }

    // BUKA / TUTUP BALASAN
    if (action === "toggle-replies") {

        const thread = button.closest(".comment-thread");
        const replies = thread.querySelector(".comment-replies");

        replies.hidden = !replies.hidden;

        button.textContent = replies.hidden
            ? `Lihat ${replies.children.length} balasan`
            : "Sembunyikan balasan";
    }

});

// KIRIM BALASAN
commentList.addEventListener("submit", async (event) => {

    const replyForm = event.target.closest(".reply-form");
    if (!replyForm) return;

    event.preventDefault();

    const thread = replyForm.closest(".comment-thread");
    const parentId = thread.dataset.commentId;

    const name = replyForm.elements.name.value.trim();
    const comment = replyForm.elements.comment.value.trim();

    if (!name || !comment) return;

    const submitButton = replyForm.querySelector("button");
    submitButton.disabled = true;
    submitButton.textContent = "Mengirim...";

    try {

        const { error } = await supabaseClient
            .from("comments")
            .insert([{
                name,
                comment,
                parent_id: Number(parentId)
            }]);

        if (error) throw error;

        await loadComments();

    } catch (error) {

        console.error("Gagal mengirim balasan:", error);
        alert("Balasan gagal dikirim. Coba lagi.");

        submitButton.disabled = false;
        submitButton.textContent = "Kirim Balasan";
    }

});


    // SUBMIT KOMENTAR UTAMA
    let isSubmitting = false;

    commentForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        // Mencegah pengiriman berulang
        if (isSubmitting) return;

        isSubmitting = true;

        const nameInput = document.getElementById("comment-name");
        const commentInput = document.getElementById("comment-text");
        const submitButton = commentForm.querySelector("button[type='submit']");

        const name = nameInput.value.trim();
        const comment = commentInput.value.trim();

        if (!name || !comment) {
            alert("Nama dan komentar harus diisi!");
            isSubmitting = false;
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Mengirim...";

        try {

            const { error } = await supabaseClient
                .from("comments")
                .insert([{ name, comment }]);

            if (error) {
                console.error("Gagal mengirim komentar:", error);
                alert("Komentar gagal dikirim. Silakan coba lagi.");
                return;
            }

            commentForm.reset();
            await loadComments();

        } catch (error) {

            console.error(error);
            alert("Terjadi kesalahan saat mengirim komentar.");

        } finally {

            isSubmitting = false;
            submitButton.disabled = false;
            submitButton.innerHTML = "<span>➤</span> Kirim Komentar";

        }

    });

    // INITIAL LOAD
    await loadComments();

});


/* =========================================
   CERTIFICATE CAROUSEL CONTROLS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const carousels = document.querySelectorAll(".certificates-carousel");

    carousels.forEach((carousel) => {

        const container = carousel.querySelector(".certificates-container");
        const prevButton = carousel.querySelector(".certificate-prev");
        const nextButton = carousel.querySelector(".certificate-next");

        if (!container || !prevButton || !nextButton) return;

        // Update kondisi tombol
        function updateArrows() {

            // Abaikan jika panel sedang tersembunyi
            if (container.clientWidth === 0) return;

            prevButton.disabled = container.scrollLeft <= 2;

            nextButton.disabled =
                container.scrollLeft + container.clientWidth >=
                container.scrollWidth - 2;
        }

        // Geser satu card setiap tombol ditekan
        function getScrollAmount() {

            const card = container.querySelector(".certificate-card");

            if (!card) return container.clientWidth;

            const gap = parseFloat(getComputedStyle(container).gap) || 0;

            return card.getBoundingClientRect().width + gap;
        }

        // Tombol berikutnya
        nextButton.addEventListener("click", () => {

            container.scrollBy({
                left: getScrollAmount(),
                behavior: "smooth"
            });

        });

        // Tombol sebelumnya
        prevButton.addEventListener("click", () => {

            container.scrollBy({
                left: -getScrollAmount(),
                behavior: "smooth"
            });

        });

        // Perbarui kondisi tombol saat scrolling
        container.addEventListener("scroll", updateArrows);

        // Perbarui ketika ukuran layar berubah
        window.addEventListener("resize", updateArrows);

        // Perbarui ketika panel sertifikat dibuka
        const panel = carousel.closest(".portfolio-panel");

        if (panel) {
            const observer = new MutationObserver(updateArrows);

            observer.observe(panel, {
                attributes: true,
                attributeFilter: ["hidden"]
            });
        }

        updateArrows();

    });

});


/* =========================================
   CERTIFICATE LIGHTBOX FUNCTION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const lightbox = document.getElementById("certificate-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const closeButton = document.getElementById("lightbox-close");

    const certificateLinks = document.querySelectorAll(".certificate-details");

    if (!lightbox || !lightboxImage || !closeButton) return;

    // OPEN LIGHTBOX
    certificateLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            lightboxImage.src = link.href;
            lightbox.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });

    // CLOSE LIGHTBOX
    function closeLightbox() {

        lightbox.classList.remove("active");

        lightboxImage.src = "";

        document.body.style.overflow = "";

    }

    // CLOSE BUTTON (X)
    closeButton.addEventListener("click", closeLightbox);

    // CLOSE WHEN CLICKING OUTSIDE IMAGE
    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    // CLOSE WITH ESC KEY
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }

    });

});


// ======================================
// HOME PROFILE CARD - MULTI LANGUAGE NAME
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const nameElement = document.getElementById("profile-typing-name");

    if (!nameElement) return;

    const names = [
        {
            text: "Alman Maulana Nurdin",
            lang: "id"
        },
        {
            text: "アルマン・マウラナ・ヌルディン",
            lang: "ja"
        },
        {
            text: "ألمان مولانا نور الدين",
            lang: "ar"
        }
    ];

    let nameIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingSpeed = 100;
    const deletingSpeed = 55;
    const pauseAfterTyping = 5000;
    const pauseBeforeTyping = 500;

    function typeName() {

        const currentName = names[nameIndex];

        nameElement.setAttribute("lang", currentName.lang);
        nameElement.setAttribute(
            "dir",
            currentName.lang === "ar" ? "rtl" : "ltr"
        );

        if (!isDeleting) {

            nameElement.textContent =
                currentName.text.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentName.text.length) {

                isDeleting = true;

                setTimeout(typeName, pauseAfterTyping);
                return;
            }

            setTimeout(typeName, typingSpeed);

        } else {

            nameElement.textContent =
                currentName.text.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                isDeleting = false;

                nameIndex = (nameIndex + 1) % names.length;

                setTimeout(typeName, pauseBeforeTyping);
                return;
            }

            setTimeout(typeName, deletingSpeed);
        }
    }

    typeName();

});

// =================================
// LOADING SCREEN
// =================================

document.addEventListener("DOMContentLoaded", () => {
    const screen = document.getElementById("loading-screen");
    const percentage = document.getElementById("loading-percentage");
    const progress = document.getElementById("loading-progress");

    if (!screen || !percentage || !progress) return;

    let value = 0;
    const duration = 2500;
    const start = performance.now();

    function animateLoading(now) {
        const elapsed = now - start;

        value = Math.min(100, Math.floor((elapsed / duration) * 100));

        percentage.textContent =
            `${String(value).padStart(3, "0")}%`;

        progress.style.width = `${value}%`;

        if (value < 100) {
            requestAnimationFrame(animateLoading);
        } else {
            setTimeout(() => {
                screen.classList.add("hide");

                setTimeout(() => {
                    screen.remove();
                }, 700);
            }, 300);
        }
    }

    requestAnimationFrame(animateLoading);
});
