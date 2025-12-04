const reveals = document.querySelectorAll('.reveal');
const onScroll = () => {
  const t = window.innerHeight * 0.92;
  reveals.forEach(el=>{
    const pos = el.getBoundingClientRect().top;
    if(pos < t) el.classList.add('show');
  });
};
document.addEventListener('scroll', onScroll);
document.addEventListener('DOMContentLoaded', onScroll);

const cookie = document.getElementById('cookie');
const consent = localStorage.getItem('cookie-consent');
const showCookie = () => { if(!consent) cookie.style.display='block'; };
if (document.getElementById('cookie-accept')) {
    document.getElementById('cookie-accept').addEventListener('click', ()=>{
        localStorage.setItem('cookie-consent','accepted');
        cookie.style.display='none';
    });
}
if (document.getElementById('cookie-decline')) {
    document.getElementById('cookie-decline').addEventListener('click', ()=>{
        localStorage.setItem('cookie-consent','declined');
        cookie.style.display='none';
    });
}
document.addEventListener('DOMContentLoaded', showCookie);

// ===== GALLERY FILTER & LIGHTBOX =====
function initGalleryFilter() {
    console.log('Gallery filter initialized');
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = lightbox?.querySelector('.close');
    const prevBtn = lightbox?.querySelector('.prev');
    const nextBtn = lightbox?.querySelector('.next');
    
    if (!filterBtns.length || !galleryItems.length) {
        console.warn('Filter buttons or gallery items not found');
        return;
    }
    
    let currentIndex = 0;
    let visibleItems = Array.from(galleryItems);

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = btn.getAttribute('data-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });

            visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        });
    });

    // Gallery item click - open lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const img = item.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightbox.setAttribute('aria-hidden', 'false');
                currentIndex = index;
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close lightbox
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
        });
    }

    // Navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) prevIndex = galleryItems.length - 1;
            const prevItem = galleryItems[prevIndex];
            if (prevItem?.style.display !== 'none') {
                const prevImg = prevItem.querySelector('img');
                if (prevImg) {
                    lightboxImg.src = prevImg.src;
                    currentIndex = prevIndex;
                }
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let nextIndex = currentIndex + 1;
            if (nextIndex >= galleryItems.length) nextIndex = 0;
            const nextItem = galleryItems[nextIndex];
            if (nextItem?.style.display !== 'none') {
                const nextImg = nextItem.querySelector('img');
                if (nextImg) {
                    lightboxImg.src = nextImg.src;
                    currentIndex = nextIndex;
                }
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox?.getAttribute('aria-hidden') === 'false') {
            if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
            if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
            if (e.key === 'Escape' && closeBtn) closeBtn.click();
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGalleryFilter);
} else {
    initGalleryFilter();
}

// ===== MOBILE MENU =====
function openMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.add('active');
}

function closeMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.remove('active');
}