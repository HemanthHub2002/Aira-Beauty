/* booking.js - Elite Booking Logic */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.querySelector('.booking-modal');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.querySelector('.booking-form');
    const serviceInput = document.querySelector('#service-input');
    const nameInput = document.querySelector('#name-input');
    const dateInput = document.querySelector('#date-input');

    // Intercept all "Book" links
    const bookButtons = document.querySelectorAll('a[href*="https://wa.me"]');
    
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Extract service name from the button's message or context
            let serviceValue = "";
            const url = new URL(btn.href);
            const text = url.searchParams.get('text');
            
            if (text) {
                // Precise mapping of Ritual names
                if (text.includes("Threading")) serviceValue = "Precision Threading";
                else if (text.includes("Hydra Glow")) serviceValue = "Hydra Glow Ritual";
                else if (text.includes("Pedicure")) serviceValue = "Elite Pedicure";
                else if (text.includes("Manicure")) serviceValue = "Silk Manicure";
                else if (text.includes("Silken Skin")) serviceValue = "Silken Skin Waxing";
                else if (text.includes("Haircut")) serviceValue = "Signature Haircut";
                else if (text.includes("Tonal Art")) serviceValue = "Tonal Art Coloring";
                else if (text.includes("Relaxation")) serviceValue = "Crown Relaxation Ritual";
                else if (text.includes("Traditional")) serviceValue = "Artisan Traditional";
                else if (text.includes("Bridal")) serviceValue = "Bridal Loft Couture";
            }

            // Set the dropdown to the pre-selected ritual
            if (serviceValue) {
                serviceInput.value = serviceValue;
            } else {
                serviceInput.selectedIndex = 0; // Reset to "Select a Ritual" or default
            }

            // Open modal
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
        });
    });

    // Close Modal
    const closeModalFunc = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 600);
    };

    closeBtn.addEventListener('click', closeModalFunc);
    window.addEventListener('click', (e) => { if (e.target === modal) closeModalFunc(); });

    // Magazine Reveal Logic
    const viewMoreBtn = document.getElementById('btn-view-more');
    const hiddenCards = document.querySelectorAll('.hidden-card');

    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            hiddenCards.forEach(card => {
                card.classList.remove('hidden-card');
                // Trigger reveal animation for newly visible cards
                if (typeof observer !== 'undefined') observer.observe(card);
            });
            // Hide the reveal button container after use
            viewMoreBtn.parentElement.style.display = 'none';
        });
    }

    // Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = nameInput.value;
        const service = serviceInput.value;
        const date = dateInput.value;
        const phoneNumber = "916369953421"; // Aira's specific number

        if (!name || !date || !service) {
            alert("Please complete the Glow Consultation form.");
            return;
        }

        // Professional Message Formatting
        const message = `Hello Aira! ✨%0A%0A` +
                        `I would like to book an Elite Consultation.%0A%0A` +
                        `*Name:* ${name}%0A` +
                        `*Service:* ${service}%0A` +
                        `*Requested Date:* ${date}%0A%0A` +
                        `Please let me know if this slot is available at the studio!`;

        const waUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        
        // Open WhatsApp and close modal
        window.open(waUrl, '_blank');
        closeModalFunc();
    });
});
