// HOME PAGE PARTICLES + WAVES

const canvas = document.getElementById("homeCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;
let time = 0;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    width = rect.width;
    height = rect.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = [];

    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.5 + 0.15,
            alpha: Math.random() * 0.6 + 0.3
        });
    }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function drawParticles() {
    particles.forEach(p => {
        p.y -= p.speed;
        p.x += Math.sin(time + p.y * 0.01) * 0.15;

        if (p.y < 0) {
            p.y = height;
            p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,135,61,${p.alpha * 0.35})`;
        ctx.shadowBlur = 5;
        ctx.shadowColor = "#ff873d";
        ctx.fill();
    });
}

function drawWaves() {
    ctx.shadowBlur = 0;

    for (let j = 0; j < 3; j++) {
        ctx.beginPath();

        for (let x = 0; x <= width; x += 4) {
            const y =
                height * (0.25 + j * 0.23) +
                Math.sin(x * 0.006 + time + j) * 35;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.strokeStyle = "rgba(255,135,61,0.12)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
    }
}

function animateHome() {
    ctx.clearRect(0, 0, width, height);

    drawWaves();
    drawParticles();

    time += 0.012;

    requestAnimationFrame(animateHome);
}

animateHome();


// CUSTOM CURSOR

const cursor = document.querySelector(".custom-cursor");

if (cursor) {
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });
}

// ABOUT SCROLL ANIMATION

const aboutSection = document.querySelector(".about");

if (aboutSection) {
    const aboutObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-about");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    aboutObserver.observe(aboutSection);
}



// EDUCATION SCROLL ANIMATION

const educationSection = document.querySelector(".education");

if (educationSection) {

    const educationObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-education");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.2
        }
    );

    educationObserver.observe(educationSection);
}




const skillsSection = document.querySelector(".skills");

if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-skills");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsSection);
}


// certificateCard

const certificateCard = document.querySelector(".certificate-card");

if (certificateCard) {
    certificateCard.addEventListener("click", () => {
        if (window.matchMedia("(hover: none)").matches) {
            certificateCard.classList.toggle("is-flipped");
        }
    });
}



// LOGO SCROLL ANIMATION

const logoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            logoObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".logo-heading, .logo-item"
).forEach((element) => {
    logoObserver.observe(element);
});


// LOGO IMAGE PREVIEW

const logoLightbox = document.getElementById("logoLightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".logo-item img").forEach((img) => {
    img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        logoLightbox.classList.add("active");
    });
});

document.getElementById("closeLogo").addEventListener("click", () => {
    logoLightbox.classList.remove("active");
});

logoLightbox.addEventListener("click", (event) => {
    if (event.target === logoLightbox) {
        logoLightbox.classList.remove("active");
    }
});




// POSTER DESIGN SCROLL ANIMATION

const posterElements = document.querySelectorAll(
    '.poster-heading, .poster-item'
);

const posterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-poster');
        }
    });
}, {
    threshold: 0.15
});

posterElements.forEach((element) => {
    posterObserver.observe(element);
});




// BRANDING SCROLL ANIMATION

const brandingItems = document.querySelectorAll(
    '.branding-heading, .branding-item'
);

const brandingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-branding');
            brandingObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

brandingItems.forEach((item) => {
    brandingObserver.observe(item);
});

// BRANDING IMAGE PREVIEW

const brandingLightbox = document.getElementById('brandingLightbox');
const brandingPreview = document.getElementById('brandingPreview');

document.querySelectorAll('.branding-item img').forEach((img) => {
    img.addEventListener('click', () => {
        brandingPreview.src = img.src;
        brandingLightbox.classList.add('active');
    });
});

document.getElementById('closeBranding').addEventListener('click', () => {
    brandingLightbox.classList.remove('active');
});

brandingLightbox.addEventListener('click', (event) => {
    if (event.target === brandingLightbox) {
        brandingLightbox.classList.remove('active');
    }
});







// VISITING CARD SCROLL ANIMATION

const visitingItems = document.querySelectorAll(
    '.visiting-heading, .visiting-item'
);

const visitingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-visiting');
            visitingObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

visitingItems.forEach((item) => {
    visitingObserver.observe(item);
});

// VISITING CARD PREVIEW

const visitingLightbox = document.getElementById('visitingLightbox');
const visitingPreview = document.getElementById('visitingPreview');

document.querySelectorAll('.visiting-item img').forEach((img) => {
    img.addEventListener('click', () => {
        visitingPreview.src = img.src;
        visitingLightbox.classList.add('active');
    });
});

document.getElementById('closeVisiting').addEventListener('click', () => {
    visitingLightbox.classList.remove('active');
});

visitingLightbox.addEventListener('click', (event) => {
    if (event.target === visitingLightbox) {
        visitingLightbox.classList.remove('active');
    }
});




/* PACKAGING SCROLL ANIMATION */

const packagingItems = document.querySelectorAll(
    '.packaging-heading, .packaging-item'
);

const packagingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-packaging');
            packagingObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

packagingItems.forEach((item) => {
    packagingObserver.observe(item);
});


/* PACKAGING IMAGE PREVIEW */

const packagingLightbox = document.getElementById('packagingLightbox');
const packagingPreview = document.getElementById('packagingPreview');

document.querySelectorAll('.packaging-item img').forEach((img) => {
    img.addEventListener('click', () => {
        packagingPreview.src = img.src;
        packagingLightbox.classList.add('active');
    });
});

document.getElementById('closePackaging').addEventListener('click', () => {
    packagingLightbox.classList.remove('active');
});

packagingLightbox.addEventListener('click', (event) => {
    if (event.target === packagingLightbox) {
        packagingLightbox.classList.remove('active');
    }
});




// UI UX SCROLL ANIMATION

const uiuxElements = document.querySelectorAll(
    '.uiux-main-heading, .uiux-project-heading, .uiux-image'
);

const uiuxObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-uiux');
            uiuxObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

uiuxElements.forEach((element) => {
    uiuxObserver.observe(element);
});

// UI UX IMAGE PREVIEW

// const uiuxLightbox = document.getElementById('uiuxLightbox');
// const uiuxPreview = document.getElementById('uiuxPreview');
// const uiuxClose = document.getElementById('uiuxClose');

// document.querySelectorAll('.uiux-image img').forEach((img) => {
//     img.addEventListener('click', () => {
//         uiuxPreview.src = img.src;
//         uiuxLightbox.classList.add('active');
//     });
// });

// uiuxClose.addEventListener('click', () => {
//     uiuxLightbox.classList.remove('active');
// });

// uiuxLightbox.addEventListener('click', (event) => {
//     if (event.target === uiuxLightbox) {
//         uiuxLightbox.classList.remove('active');
//     }
// });




// EXPERIENCE SCROLL ANIMATION

const experienceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-experience");
            experienceObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".experience-heading, .experience-card"
).forEach((element) => {
    experienceObserver.observe(element);
});




// CONTACT FORM ANIMATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const recipient = "YOUR_EMAIL@gmail.com";

    const body =
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    window.location.href =
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});




