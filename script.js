// Set up the local time in the footer
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false });
    document.getElementById('current-time').innerText = `TIME: ${timeString}`;
}
setInterval(updateTime, 1000);
updateTime();


// Custom Cursor Logic
const cursor = document.getElementById('custom-cursor');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
}, { passive: true });

function updateCursor() {
    // Center the cursor based on its current width/height
    const rect = cursor.getBoundingClientRect();
    const w = rect.width / 2;
    const h = rect.height / 2;
    cursor.style.transform = `translate3d(${mouseX - w}px, ${mouseY - h}px, 0)`;
    requestAnimationFrame(updateCursor);
}
requestAnimationFrame(updateCursor);

const hoverElements = document.querySelectorAll('a, button, input, textarea, .neo-brutal, .hover-target');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// Scroll Reveal Animation Builder (Optimized with Intersection Observer)
const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-container");

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
}, {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => scrollObserver.observe(el));


// Certifications Logic
const certData = [{ "title": "Foundations of Artificial Intelligence Internship", "issuer": "Microsoft AICTE", "year": "2025", "category": "AI / MACHINE LEARNING", "featured": true }, { "title": "Introduction to Internet of Things (Elite – 79%)", "issuer": "NPTEL", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": true }, { "title": "Geodata Processing using Python and Machine Learning", "issuer": "ISRO", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": true }, { "title": "Hashgraph Developer Course", "issuer": "Hashgraph", "year": "2024", "category": "SOFTWARE & AUTOMATION", "featured": true }, { "title": "Artificial Intelligence", "issuer": "Infosys", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": false }, { "title": "Deep Learning for Developers", "issuer": "Infosys", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": false }, { "title": "Introduction to Deep Learning", "issuer": "Infosys", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": false }, { "title": "Computer Vision 101", "issuer": "Infosys", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": false }, { "title": "Introduction to Natural Language Processing", "issuer": "Infosys", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": false }, { "title": "Introduction to Data Science", "issuer": "Infosys", "year": "2024", "category": "AI / MACHINE LEARNING", "featured": false }, { "title": "Generative AI Unleashing", "issuer": "Infosys", "year": "2024", "category": "GENERATIVE AI", "featured": false }, { "title": "Generative Models for Developers", "issuer": "Infosys", "year": "2024", "category": "GENERATIVE AI", "featured": false }, { "title": "OpenAI GPT Models", "issuer": "Infosys", "year": "2024", "category": "GENERATIVE AI", "featured": false }, { "title": "OpenAI GPT-3 for Developers", "issuer": "Infosys", "year": "2024", "category": "GENERATIVE AI", "featured": false }, { "title": "Prompt Engineering", "issuer": "Infosys", "year": "2024", "category": "GENERATIVE AI", "featured": false }, { "title": "Introduction to Robotic Process Automation", "issuer": "Infosys", "year": "2024", "category": "SOFTWARE & AUTOMATION", "featured": false }, { "title": "Agile Scrum in Practice", "issuer": "Infosys", "year": "2024", "category": "SOFTWARE & AUTOMATION", "featured": false }, { "title": "Email Writing Skills", "issuer": "Infosys", "year": "2024", "category": "PROFESSIONAL SKILLS", "featured": false }, { "title": "Time Management", "issuer": "Infosys", "year": "2024", "category": "PROFESSIONAL SKILLS", "featured": false }];
let currentCertIndex = 0;
let activeCertIndices = certData.map((_, i) => i);

// Modal functions
const modal = document.getElementById('cert-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalIssuer = document.getElementById('modal-issuer');
const modalCategory = document.getElementById('modal-category');
const modalId = document.getElementById('modal-id');
const modalDownload = document.getElementById('modal-download');

window.openModal = function (index) {
    currentCertIndex = activeCertIndices.indexOf(index);
    if (currentCertIndex === -1) currentCertIndex = 0;

    updateModalContent(index);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Custom cursor should look normal here
    if (cursor) cursor.classList.remove('hovering');
};

window.closeModal = function () {
    modal.classList.remove('active');
    document.body.style.overflow = '';
};

window.nextCert = function () {
    currentCertIndex = (currentCertIndex + 1) % activeCertIndices.length;
    updateModalContent(activeCertIndices[currentCertIndex]);
};

window.prevCert = function () {
    currentCertIndex = (currentCertIndex - 1 + activeCertIndices.length) % activeCertIndices.length;
    updateModalContent(activeCertIndices[currentCertIndex]);
};

function updateModalContent(index) {
    const cert = certData[index];
    modalTitle.textContent = cert.title;
    modalIssuer.textContent = cert.issuer + " • " + cert.year;
    modalCategory.textContent = cert.category;
    modalId.textContent = "UID-" + cert.issuer.substring(0, 3).toUpperCase() + "-" + index.toString().padStart(4, '0');

    const bigImgUrl = `https://placehold.co/1200x800/111111/CCFF00/png?text=${encodeURIComponent(cert.title)}`;
    modalImg.src = bigImgUrl;
    modalDownload.href = bigImgUrl;
}

// Modal click outside to close
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextCert();
    if (e.key === 'ArrowLeft') prevCert();
});

// Filtering & Searching
const searchInput = document.getElementById('cert-search');
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.cert-card');
const emptyState = document.getElementById('cert-empty');
let currentFilter = 'all';
let certsExpanded = false;

function filterCertificates() {
    const query = searchInput.value.toLowerCase();
    activeCertIndices = [];
    let visibleCount = 0;

    cards.forEach((card, domIndex) => {
        const title = card.getAttribute('data-title');
        const issuer = card.getAttribute('data-issuer');
        const category = card.getAttribute('data-category');
        const index = parseInt(card.getAttribute('data-index'));
        const isFeatured = certData[index].featured;

        const matchesSearch = title.includes(query) || issuer.includes(query) || category.toLowerCase().includes(query);
        const matchesFilter =
            currentFilter === 'all' ? true :
                currentFilter === 'featured' ? isFeatured :
                    category === currentFilter;

        if (matchesSearch && matchesFilter && (certsExpanded || domIndex < 4)) {
            card.style.display = 'flex';
            // Trigger a tiny reflow animation
            card.style.animation = 'none';
            card.offsetHeight; /* trigger reflow */
            card.style.animation = 'subtle-glow 1s';

            activeCertIndices.push(index);
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    if (visibleCount === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }
}

if (searchInput) {
    searchInput.addEventListener('input', filterCertificates);
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Reset styling for all buttons
        filterBtns.forEach(b => {
            b.classList.remove('active', 'bg-accent', 'text-black', 'border-black');
        });
        // Add active state styling
        btn.classList.add('active', 'bg-accent', 'text-black', 'border-black');

        currentFilter = btn.getAttribute('data-filter');
        filterCertificates();
    });
});

// Set the 'all' button to active on init
const initBtn = document.querySelector('.filter-btn[data-filter="all"]');
if (initBtn) initBtn.classList.add('active', 'bg-accent', 'text-black', 'border-black');

// --- See More / Hide Achievements Logic ---
const seeMoreContainer = document.getElementById('see-more-container');
const seeMoreBtn = document.getElementById('see-more-certs-btn');
const hideCertsContainer = document.getElementById('hide-certs-container');
const hideCertsBtn = document.getElementById('hide-certs-btn');
const certControls = document.getElementById('cert-controls');

// Initially hide all but the first 4 cards
cards.forEach((card, i) => {
    if (i >= 4) {
        card.style.display = 'none';
    }
});

if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', () => {
        certsExpanded = true;
        // Show the hidden items by triggering a filter update
        filterCertificates();

        // Show controls
        if (certControls) {
            certControls.classList.remove('hidden');
            certControls.classList.add('flex');
        }

        // Swap buttons
        seeMoreContainer.style.display = 'none';
        hideCertsContainer.style.display = 'flex';
        hideCertsContainer.classList.remove('hidden');
    });
}

if (hideCertsBtn) {
    hideCertsBtn.addEventListener('click', () => {
        certsExpanded = false;

        // Reset to default featured view
        currentFilter = 'all';
        if (searchInput) searchInput.value = '';

        const initBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (initBtn) {
            filterBtns.forEach(b => b.classList.remove('active', 'bg-accent', 'text-black', 'border-black'));
            initBtn.classList.add('active', 'bg-accent', 'text-black', 'border-black');
        }

        filterCertificates();

        // Hide controls
        if (certControls) {
            certControls.classList.add('hidden');
            certControls.classList.remove('flex');
        }

        // Swap buttons
        seeMoreContainer.style.display = 'flex';
        hideCertsContainer.style.display = 'none';

        // Scroll back up to the certifications section smoothly
        document.getElementById('certifications').scrollIntoView({ behavior: 'smooth' });
    });
}
// ------------------------------------

// Animated Counters
const counters = document.querySelectorAll('.counter');
const speed = 200;

// Add intersection observer to only start counter when visible
const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;

                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + (target >= 10 ? "+" : "");
                }
            };
            updateCount();
            observer.unobserve(counter); // only animate once
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// Simple Particles Implementation in canvas
const initParticles = () => {
    const container = document.getElementById('particles-js');
    if (!container) return;
    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    const ctx = canvas.getContext('2d');

    let width = canvas.width = container.offsetWidth;
    let height = canvas.height = container.offsetHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = container.offsetWidth;
        height = canvas.height = container.offsetHeight;
    });

    const particles = Array.from({ length: 20 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1
    }));

    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = 'rgba(204, 255, 0, 0.4)';

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }
    draw();
};

// Wait for DOM
setTimeout(initParticles, 500);

// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Auto-fill mailto link based on inputs
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const messageInput = document.getElementById('contact-message');
const sendBtn = document.getElementById('send-btn');

function updateMailto() {
    const subject = encodeURIComponent(`Portfolio Contact from ${nameInput.value || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${nameInput.value}\nEmail: ${emailInput.value}\n\nMessage:\n${messageInput.value}`);
    sendBtn.href = `mailto:thanusjagannathan@gmail.com?subject=${subject}&body=${body}`;
}

nameInput.addEventListener('input', updateMailto);
emailInput.addEventListener('input', updateMailto);
messageInput.addEventListener('input', updateMailto);

// Collapsible extra points for Projects
window.toggleExtraPoints = function (event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    const extraPoints = document.getElementById('extra-points');
    const btn = document.getElementById('toggle-points-btn');
    if (extraPoints && btn) {
        const isHidden = extraPoints.classList.contains('hidden');
        if (isHidden) {
            extraPoints.classList.remove('hidden');
            btn.textContent = 'Read Less';
        } else {
            extraPoints.classList.add('hidden');
            btn.textContent = 'Read More';
        }
    }
};