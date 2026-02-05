// ============================================
// SITE MUSIQUE POPULAIRE IVOIRIENNE
// Script JavaScript Principal
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // MENU BURGER
    // ============================================
    const burgerMenu = document.getElementById('burgerMenu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('nav a');
    
    if (burgerMenu) {
        burgerMenu.addEventListener('click', function() {
            burgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Fermer le menu quand on clique sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Fermer le menu quand on clique en dehors
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnBurger = burgerMenu.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnBurger && navMenu.classList.contains('active')) {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // ============================================
    // NAVIGATION ACTIVE
    // ============================================
    function setActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            }
        });
    }
    
    setActiveNav();
    
    // ============================================
    // ANIMATION AU SCROLL
    // ============================================
    function animateOnScroll() {
        const elements = document.querySelectorAll('.article-card, .service-card, .team-member');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, {
            threshold: 0.1
        });
        
        elements.forEach(element => {
            observer.observe(element);
        });
    }
    
    animateOnScroll();
    
    // ============================================
    // VALIDATION DU FORMULAIRE DE CONTACT
    // ============================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nom = document.getElementById('nom').value.trim();
            const email = document.getElementById('email').value.trim();
            const sujet = document.getElementById('sujet').value;
            const message = document.getElementById('message').value.trim();
            
            // Validation
            let isValid = true;
            let errorMessage = '';
            
            if (nom === '') {
                isValid = false;
                errorMessage += '• Le nom est requis\n';
            }
            
            if (email === '') {
                isValid = false;
                errorMessage += '• L\'email est requis\n';
            } else if (!isValidEmail(email)) {
                isValid = false;
                errorMessage += '• L\'email n\'est pas valide\n';
            }
            
            if (sujet === '') {
                isValid = false;
                errorMessage += '• Veuillez sélectionner un sujet\n';
            }
            
            if (message === '') {
                isValid = false;
                errorMessage += '• Le message est requis\n';
            } else if (message.length < 10) {
                isValid = false;
                errorMessage += '• Le message doit contenir au moins 10 caractères\n';
            }
            
            if (isValid) {
                // Afficher message de succès
                showMessage('success', '✓ Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
                contactForm.reset();
            } else {
                // Afficher les erreurs
                showMessage('error', errorMessage);
            }
        });
    }
    
    // ============================================
    // FONCTION DE VALIDATION D'EMAIL
    // ============================================
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // ============================================
    // AFFICHAGE DES MESSAGES
    // ============================================
    function showMessage(type, text) {
        // Supprimer les messages existants
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Créer le nouveau message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.style.padding = '1rem';
        messageDiv.style.borderRadius = '8px';
        messageDiv.style.marginTop = '1rem';
        messageDiv.style.whiteSpace = 'pre-line';
        
        if (type === 'success') {
            messageDiv.style.background = '#d4edda';
            messageDiv.style.color = '#155724';
            messageDiv.style.border = '2px solid #c3e6cb';
        } else {
            messageDiv.style.background = '#f8d7da';
            messageDiv.style.color = '#721c24';
            messageDiv.style.border = '2px solid #f5c6cb';
        }
        
        messageDiv.textContent = text;
        
        // Insérer après le formulaire
        contactForm.insertAdjacentElement('afterend', messageDiv);
        
        // Faire défiler jusqu'au message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Supprimer après 5 secondes
        if (type === 'success') {
            setTimeout(() => {
                messageDiv.style.transition = 'opacity 0.5s';
                messageDiv.style.opacity = '0';
                setTimeout(() => messageDiv.remove(), 500);
            }, 5000);
        }
    }
    
    // ============================================
    // SMOOTH SCROLL POUR LES LIENS D'ANCRAGE
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    
    // ============================================
    // COMPTEUR D'ANIMATIONS (pour la page d'accueil)
    // ============================================
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // Observer pour les statistiques
    const statsElements = document.querySelectorAll('.stat-number');
    if (statsElements.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    const target = parseInt(entry.target.dataset.target);
                    animateCounter(entry.target, target, 2000);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });
        
        statsElements.forEach(element => {
            statsObserver.observe(element);
        });
    }
    
    // ============================================
    // GESTION DES IMAGES LAZY LOADING
    // ============================================
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // ============================================
    // HORLOGE TEMPS RÉEL (pour le header)
    // ============================================
    function updateClock() {
        const clockElement = document.getElementById('clock');
        if (clockElement) {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            clockElement.textContent = now.toLocaleDateString('fr-FR', options);
        }
    }
    
    updateClock();
    setInterval(updateClock, 60000); // Mettre à jour chaque minute
    
    console.log('🎵 Site Musique Populaire Ivoirienne - Scripts chargés avec succès!');
});
