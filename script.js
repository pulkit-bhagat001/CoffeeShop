// Mobile navigation toggle
const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileNavToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileNavToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileNavToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = mobileNavToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    }
});

// Smooth scrolling for navigation links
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

// Menu tab functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const menuColumns = document.querySelectorAll('.menu-column');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Here you would typically show/hide different menu content
            // For now, we'll just log the selected tab
            console.log('Selected tab:', this.textContent);
        });
    });
});

// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Here you would typically send the data to a server
            console.log('Contact form submitted:', data);
            
            // Show success message
            showNotification('Message sent successfully!', 'success');
            
            // Reset form
            this.reset();
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                // Here you would typically send the email to a server
                console.log('Newsletter subscription:', email);
                
                // Show success message
                showNotification('Subscribed to newsletter!', 'success');
                
                // Reset form
                this.reset();
            }
        });
    }
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27AE60' : '#3498DB'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.coffee-card, .event-card, .testimonial-card, .location-card');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Add to cart functionality
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.coffee-card .btn-primary');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.coffee-card');
            const productName = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            
            // Here you would typically add to cart
            console.log('Added to cart:', productName, price);
            
            // Show success message
            showNotification(`${productName} added to cart!`, 'success');
            
            // Animate button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Event registration functionality
document.addEventListener('DOMContentLoaded', function() {
    const eventButtons = document.querySelectorAll('.event-card .btn-primary');
    
    eventButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.event-card');
            const eventName = card.querySelector('h3').textContent;
            
            // Here you would typically handle event registration
            console.log('Event registration:', eventName);
            
            // Show success message
            showNotification(`Registered for ${eventName}!`, 'success');
            
            // Animate button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchIcon = document.querySelector('.nav-actions .fa-search');
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            // Create search overlay
            const searchOverlay = document.createElement('div');
            searchOverlay.className = 'search-overlay';
            searchOverlay.innerHTML = `
                <div class="search-content">
                    <div class="search-header">
                        <h3>Search</h3>
                        <button class="search-close">&times;</button>
                    </div>
                    <div class="search-input-container">
                        <input type="text" placeholder="Search for coffee, events, or anything..." class="search-input">
                        <button class="search-submit">
                            <i class="fas fa-search"></i>
                        </button>
                    </div>
                    <div class="search-suggestions">
                        <h4>Popular Searches</h4>
                        <div class="suggestion-tags">
                            <span class="suggestion-tag">Ethiopian Coffee</span>
                            <span class="suggestion-tag">Latte Art</span>
                            <span class="suggestion-tag">Coffee Workshop</span>
                            <span class="suggestion-tag">Cold Brew</span>
                        </div>
                    </div>
                </div>
            `;
            
            // Add styles
            searchOverlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            const searchContent = searchOverlay.querySelector('.search-content');
            searchContent.style.cssText = `
                background: white;
                padding: 2rem;
                border-radius: 12px;
                width: 90%;
                max-width: 600px;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            `;
            
            // Add to page
            document.body.appendChild(searchOverlay);
            
            // Animate in
            setTimeout(() => {
                searchOverlay.style.opacity = '1';
                searchContent.style.transform = 'scale(1)';
            }, 100);
            
            // Focus on input
            const searchInput = searchOverlay.querySelector('.search-input');
            searchInput.focus();
            
            // Close functionality
            const closeBtn = searchOverlay.querySelector('.search-close');
            closeBtn.addEventListener('click', () => {
                searchOverlay.style.opacity = '0';
                searchContent.style.transform = 'scale(0.9)';
                setTimeout(() => searchOverlay.remove(), 300);
            });
            
            // Close on overlay click
            searchOverlay.addEventListener('click', (e) => {
                if (e.target === searchOverlay) {
                    searchOverlay.style.opacity = '0';
                    searchContent.style.transform = 'scale(0.9)';
                    setTimeout(() => searchOverlay.remove(), 300);
                }
            });
            
            // Search functionality
            const searchSubmit = searchOverlay.querySelector('.search-submit');
            searchSubmit.addEventListener('click', () => {
                const query = searchInput.value.trim();
                if (query) {
                    console.log('Search query:', query);
                    showNotification(`Searching for: ${query}`, 'info');
                    searchOverlay.remove();
                }
            });
            
            // Enter key support
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    searchSubmit.click();
                }
            });
        });
    }
});

// Add some CSS for the search overlay
const searchStyles = document.createElement('style');
searchStyles.textContent = `
    .search-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .search-header h3 {
        margin: 0;
        color: #2C3E50;
    }
    
    .search-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background-color 0.3s ease;
    }
    
    .search-close:hover {
        background-color: #f0f0f0;
    }
    
    .search-input-container {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
    }
    
    .search-input {
        flex: 1;
        padding: 0.75rem;
        border: 2px solid #E5E5E5;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
    }
    
    .search-input:focus {
        outline: none;
        border-color: #D4A574;
    }
    
    .search-submit {
        background: #D4A574;
        color: white;
        border: none;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }
    
    .search-submit:hover {
        background: #B8860B;
    }
    
    .search-suggestions h4 {
        color: #666;
        margin-bottom: 1rem;
        font-size: 0.875rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
    
    .suggestion-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .suggestion-tag {
        background: #f0f0f0;
        color: #666;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.875rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .suggestion-tag:hover {
        background: #D4A574;
        color: white;
    }
`;

document.head.appendChild(searchStyles);

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    console.log('Artisan Brew website loaded successfully!');
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
