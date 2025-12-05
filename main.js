// ===== Initialize AOS =====
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ===== DOM Elements =====
const loader = document.getElementById('loader');
const navbar = document.getElementById('mainNav');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const pricingToggle = document.getElementById('pricingToggle');
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');
const newsletterForm = document.querySelector('.newsletter-form');

// ===== Page Load =====
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 1500);
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to Top Button
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// ===== Back to Top =====
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Navigation Link =====
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Contact Form =====
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'alert alert-success mt-3';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        Thank you for your message! We'll get back to you within 24 hours.
    `;
    
    // Insert after form
    this.appendChild(successMessage);
    
    // Reset form
    this.reset();
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
});

// ===== Pricing Toggle =====
pricingToggle.addEventListener('change', function() {
    const monthlyPrices = document.querySelectorAll('.amount.monthly');
    const yearlyPrices = document.querySelectorAll('.amount.yearly');
    
    if (this.checked) {
        monthlyPrices.forEach(price => price.style.display = 'none');
        yearlyPrices.forEach(price => price.style.display = 'inline');
    } else {
        monthlyPrices.forEach(price => price.style.display = 'inline');
        yearlyPrices.forEach(price => price.style.display = 'none');
    }
});

// ===== Testimonial Slider =====
const testimonialItems = document.querySelectorAll('.testimonial-item');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialItems.forEach(item => item.classList.remove('active'));
    testimonialItems[index].classList.add('active');
}

prevTestimonial.addEventListener('click', () => {
    currentTestimonial--;
    if (currentTestimonial < 0) {
        currentTestimonial = testimonialItems.length - 1;
    }
    showTestimonial(currentTestimonial);
});

nextTestimonial.addEventListener('click', () => {
    currentTestimonial++;
    if (currentTestimonial >= testimonialItems.length) {
        currentTestimonial = 0;
    }
    showTestimonial(currentTestimonial);
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial++;
    if (currentTestimonial >= testimonialItems.length) {
        currentTestimonial = 0;
    }
    showTestimonial(currentTestimonial);
}, 5000);

// ===== Newsletter Form =====
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'alert alert-success mt-3';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            Successfully subscribed with ${email}!
        `;
        
        // Insert after form
        this.appendChild(successMessage);
        
        // Reset form
        this.reset();
        
        // Remove message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// ===== Service Cards Click Handler =====
document.querySelectorAll('.service-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get service name
        const serviceName = this.closest('.service-card').querySelector('h3').textContent;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${serviceName}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <h6>Service Details</h6>
                        <p>Our ${serviceName} service includes comprehensive solutions tailored to your specific needs. We work closely with you to ensure the best possible outcomes.</p>
                        
                        <h6 class="mt-4">What's Included:</h6>
                        <ul>
                            <li>Initial consultation and requirements gathering</li>
                            <li>Custom solution design</li>
                            <li>Development and implementation</li>
                            <li>Testing and quality assurance</li>
                            <li>Deployment and launch</li>
                            <li>Ongoing support and maintenance</li>
                        </ul>
                        
                        <h6 class="mt-4">Timeline:</h6>
                        <p>Typical project timeline: 4-12 weeks depending on complexity</p>
                        
                        <h6 class="mt-4">Pricing:</h6>
                        <p>Starting from $5,000 - Contact us for a custom quote</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <a href="#contact" class="btn btn-primary">Get Quote</a>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        
        modal.addEventListener('hidden.bs.modal', function() {
            document.body.removeChild(modal);
        });
    });
});

// ===== Team Member Social Links =====
document.querySelectorAll('.member-social a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        // In a real application, these would link to actual social profiles
        console.log('Social link clicked');
    });
});

// ===== Pricing Cards CTA =====
document.querySelectorAll('.pricing-card .btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const planName = this.closest('.pricing-card').querySelector('h3').textContent;
        
        // Scroll to contact form
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill service selection
        setTimeout(() => {
            const serviceSelect = document.querySelector('#contactForm select');
            if (serviceSelect) {
                serviceSelect.value = planName.includes('Starter') ? 'Web Development' : 
                                     planName.includes('Professional') ? 'Mobile Apps' : 
                                     'Cloud Solutions';
            }
        }, 500);
    });
});

// ===== Dynamic Year in Footer =====
document.addEventListener('DOMContentLoaded', () => {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .team-member, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Counter Animation =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.ceil(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.textContent);
            animateCounter(entry.target, target);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item h3, .stat h3').forEach(stat => {
    statsObserver.observe(stat);
});

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== Mouse Move Effect for Cards =====
document.querySelectorAll('.service-card, .pricing-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// ===== Console Welcome Message =====
console.log('%c🚀 Welcome to TechFlow Solutions!', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cBuilt with passion and modern web technologies', 'font-size: 14px; color: #764ba2;');