// All sections in order
const sections = ['home', 'about', 'education', 'skills', 'achievements', 'projects', 'contact'];
let currentIndex = 0;
const scrollBtn = document.getElementById('sectionScrollBtn');

function updateActiveNav() {
    let currentSectionId = '';
    for (let sec of sections) {
        const element = document.getElementById(sec);
        if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom >= 100) {
                currentSectionId = sec;
                break;
            }
        }
    }
    if (!currentSectionId && window.scrollY < 100) currentSectionId = 'home';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href') ? link.getAttribute('href').substring(1) : '';
        if (href === currentSectionId) link.classList.add('active-nav');
        else link.classList.remove('active-nav');
    });
    const idx = sections.indexOf(currentSectionId);
    if (idx !== -1) currentIndex = idx;
    if (scrollBtn) {
        scrollBtn.style.display = currentSectionId === 'home' ? 'none' : 'flex';
    }
}

function scrollToSection(index) {
    if (index < 0) index = 0;
    if (index >= sections.length) index = sections.length - 1;
    const target = document.getElementById(sections[index]);
    if (target) target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    currentIndex = index;
}

// SCROLL TO PREVIOUS SECTION BUTTON
if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
        let prevIdx = currentIndex - 1;
        if (prevIdx < 0) prevIdx = 0;
        scrollToSection(prevIdx);
    });
}

// Logo click navigates to home (first section)
document.getElementById('logoHomeBtn').addEventListener('click', () => scrollToSection(0));

// Nav click handling
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const idx = sections.indexOf(targetId);
        if (idx !== -1) scrollToSection(idx);
    });
});

// Highlight on scroll + update index
window.addEventListener('scroll', () => {
    updateActiveNav();
});
window.addEventListener('load', () => {
    updateActiveNav();
    const hash = window.location.hash.substring(1);
    if (hash && sections.includes(hash)) scrollToSection(sections.indexOf(hash));
    else scrollToSection(0);
});

// Resume & message demo
document.getElementById('resumeBtn') && document.getElementById('resumeBtn').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Resume demo — PDF ready.');
}); // contact form localstorage
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('nameInput').value.trim();
        const email = document.getElementById('emailInput').value.trim();
        const subject = document.getElementById('subjectInput').value.trim();
        const message = document.getElementById('msgInput').value.trim();
        if (!name || !email || !subject || !message) return alert('⚠ Please fill all fields.');
        const msgObj = {
            name,
            email,
            subject,
            message,
            date: new Date().toLocaleString()
        };
        let msgs = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
        msgs.push(msgObj);
        localStorage.setItem('portfolio_messages', JSON.stringify(msgs));
        alert('✓ Message sent! Thank you for reaching out.');
        form.reset();
        console.log('Message saved:', msgObj);
    });
}