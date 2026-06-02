// ===== MOBILE MENU TOGGLE =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close menu when clicking on a link
document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SCROLL TO TOP BUTTON =====
const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== PORTFOLIO FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('filter-active'));
        btn.classList.add('filter-active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                item.style.display = 'block';
                setTimeout(() => item.style.opacity = '1', 10);
            } else {
                item.style.opacity = '0';
                setTimeout(() => item.style.display = 'none', 300);
            }
        });
    });
});

// ===== CONTACT FORM SUBMISSION =====
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    console.log('Form submitted:', data);
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});

// ===== NUMBER WRITER =====
function writeNumbers(max) {
    const upper = Number(max);
    if (Number.isNaN(upper) || upper < 0) {
        console.warn('Please provide a non-negative number.');
        return [];
    }

    const numbers = [];
    for (let i = 0; i <= upper; i += 1) {
        numbers.push(i);
    }

    console.log(numbers.join(' '));
    return numbers;
}

window.writeNumbers = writeNumbers;

// ===== ABOUT ME STAT ANIMATION =====
const countElements = document.querySelectorAll('.count-up');
const countedElements = new WeakSet();

function animateCount(element, target, duration = 1400) {
    const start = 0;
    const range = target - start;
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const current = Math.floor(progress * range + start);
        element.textContent = current;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = target;
        }
    }

    window.requestAnimationFrame(step);
}

if (countElements.length) {
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            if (countedElements.has(el)) return;

            countedElements.add(el);
            const target = Number(el.dataset.target) || 0;
            animateCount(el, target);
            observer.unobserve(el);
        });
    }, { threshold: 0.4 });

    countElements.forEach((el) => countObserver.observe(el));
}

// ===== VIDEO PLAYLIST SYSTEM =====
const videoModal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('videoPlayer');
const closeVideoModal = document.getElementById('closeVideoModal');
const prevVideoBtn = document.getElementById('prevVideo');
const nextVideoBtn = document.getElementById('nextVideo');
const modalVideoTitle = document.getElementById('modalVideoTitle');
const modalVideoDesc = document.getElementById('modalVideoDesc');

const videoCards = document.querySelectorAll('.video-card');
let currentVideoIndex = 0;

// Video data
const videos = Array.from(videoCards).map(card => ({
    id: card.getAttribute('data-video-id'),
    url: card.getAttribute('data-video-url'),
    title: card.querySelector('.video-info .text-lg').textContent,
    description: card.querySelector('.video-info p').textContent
}));

// Open video modal
function openVideo(index) {
    if (index < 0 || index >= videos.length) return;
    
    currentVideoIndex = index;
    const video = videos[index];
    
    videoPlayer.src = video.url;
    videoPlayer.load();
    videoPlayer.play().catch(() => {
        // Autoplay may be blocked; controls still allow manual start
    });
    modalVideoTitle.textContent = video.title;
    modalVideoDesc.textContent = video.description;
    
    videoModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close video modal
function closeVideo() {
    videoModal.classList.add('hidden');
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    videoPlayer.src = '';
    document.body.style.overflow = 'auto';
}

// Video card click handlers
videoCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        openVideo(index);
    });
});

// Modal close button
closeVideoModal.addEventListener('click', closeVideo);

// Modal backdrop click
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideo();
    }
});

// Keyboard escape to close
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !videoModal.classList.contains('hidden')) {
        closeVideo();
    }
});

// Previous video button
prevVideoBtn.addEventListener('click', () => {
    let newIndex = currentVideoIndex - 1;
    if (newIndex < 0) newIndex = videos.length - 1; // Loop to last video
    openVideo(newIndex);
});

// Next video button
nextVideoBtn.addEventListener('click', () => {
    let newIndex = currentVideoIndex + 1;
    if (newIndex >= videos.length) newIndex = 0; // Loop to first video
    openVideo(newIndex);
});

// Keyboard navigation (arrow keys)
document.addEventListener('keydown', (e) => {
    if (videoModal.classList.contains('hidden')) return;
    
    if (e.key === 'ArrowLeft') {
        prevVideoBtn.click();
    } else if (e.key === 'ArrowRight') {
        nextVideoBtn.click();
    }
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.2)';
    } else {
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
    }
});

// ===== INTERSECTION OBSERVER FOR GALLERY ITEMS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

galleryItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    observer.observe(item);
});

// ===== VIDEO HOVER PREVIEWS =====
// Ensure preview videos are muted, looped and paused by default
const previewVideos = document.querySelectorAll('.video-card video');
previewVideos.forEach(v => {
    try {
        v.muted = true;
        v.loop = true;
        v.pause();
        v.currentTime = 0;
    } catch (e) {
        // ignore
    }
});

// Play the video on hover (desktop) and stop/reset on leave
videoCards.forEach(card => {
    const vid = card.querySelector('video');
    if (!vid) return;

    card.addEventListener('mouseenter', () => {
        vid.play().catch(() => {});
    });

    card.addEventListener('mouseleave', () => {
        try {
            vid.pause();
            vid.currentTime = 0;
        } catch (e) {}
    });

    // For touch devices: tap to preview briefly (won't interfere with click/modal)
    card.addEventListener('touchstart', () => {
        vid.play().catch(() => {});
    }, { passive: true });
    card.addEventListener('touchend', () => {
        try { vid.pause(); } catch (e) {}
    }, { passive: true });
});
