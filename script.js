// This script handles the single-page application navigation and form submission.

document.addEventListener('DOMContentLoaded', () => {
    // Select all elements needed for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const ctaButtons = document.querySelectorAll('.cta-button');
    const sections = document.querySelectorAll('.section');
    const phenomenaCards = document.querySelectorAll('.phenomena-card');
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');

    /**
     * Shows a specific page section and updates the active navigation link.
     * @param {string} pageId The ID of the section to display.
     */
    function showPage(pageId) {
        // Hide all sections first
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show the requested section
        const targetSection = document.getElementById(pageId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update active class on nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Add event listeners for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.dataset.page;
            showPage(pageId);
        });
    });

    // Add event listeners for CTA buttons
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = button.dataset.page;
            showPage(pageId);
        });
    });

    // Add event listener for phenomena cards
    phenomenaCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = card.dataset.page;
            showPage(pageId);
        });
    });

    // Handle contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent the default form submission
            
            // Clear the form fields
            contactForm.reset();
            
            // Display the success message
            successMessage.style.display = 'block';
            
            // Hide the message after a few seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        });
    }
    
    // Set the initial active navigation link on page load
    const initialPage = 'home';
    const initialNavLink = document.querySelector(`.nav-link[data-page="${initialPage}"]`);
    if (initialNavLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        initialNavLink.classList.add('active');
    }
});
