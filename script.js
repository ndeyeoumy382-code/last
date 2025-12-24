// Données détaillées des produits
const productDetails = {
    congelateur: {
        name: "Congélateur Armoire",
        price: "349.900 FCFA",
        oldPrice: "399.900 FCFA",
        description: "Ce congélateur armoire offre une capacité généreuse de 250L avec une organisation optimale de votre espace de stockage. Idéal pour les familles nombreuses ou pour ceux qui aiment faire des provisions.",
        features: [
            "Classe énergétique A++ pour une consommation réduite",
            "Fonction super gel pour une congélation rapide",
            "Alarme de température en cas de panne",
            "Température minimale de -24°C",
            "Éclairage intérieur LED",
            "Système No Frost - pas de dégivrage nécessaire",
            "Garantie 3 ans pièces et main d'œuvre"
        ],
        image: "images/congel2.jpg",
        category: "Appareils de froid"
    },
    frigo: {
        name: "Réfrigérateur Combiné",
        price: "459.900 FCFA",
        description: "Réfrigérateur double porte avec distributeur d'eau et de glaçons intégré. Technologie No Frost pour un réfrigérateur toujours propre et sans givre.",
        features: [
            "Classe énergétique A+++ (la plus économe)",
            "Technologie No Frost dans les deux compartiments",
            "Distributeur d'eau et de glaçons à l'avant",
            "Zone fraîcheur pour fruits et légumes",
            "Compartiment à viandes avec température réglable",
            "Affichage numérique de la température",
            "Mode vacances pour économie d'énergie"
        ],
        image: "images/frigo1.jpg",
        category: "Appareils de froid"
    },
    microonde: {
        name: " Micro-ondes",
        price: "79.900 FCFA",
        description: "Four micro-ondes multifonctions avec fonction grill intégrée. Idéal pour réchauffer, décongeler et cuire rapidement vos plats.",
        features: [
            "Capacité de 25 litres",
            "10 niveaux de puissance (100-800W)",
            "Fonction grill intégrée",
            "Programmation numérique avec minuteur",
            "5 programmes automatiques (popcorn, pizza, etc.)",
            "Plateau tournant en verre",
            "Design avec poignée chromée"
        ],
        image: "images/micro-onde.jpg",
        category: "Cuisine"
    },
    cuisiere: {
        name: "Cuisinière 6 Feux",
        price: "129.900 FCFA",
        description: "Cuisinière mixte gaz et électricité avec four multifonctions. Table en verre trempé facile à nettoyer et design moderne.",
        features: [
            "6 brûleurs à gaz de différentes tailles",
            "Four électrique multifonctions (chaleur tournante, grill, convection)",
            "Minuterie intégrée avec alarme sonore",
            "Éclairage du four",
            "Porte froide au toucher",
            "Grille de refroidissement pour sécurité optimale",
            "Nettoyage catalyse du four"
        ],
        image: "images/cusiniere6 feux.jpg",
        category: "Cuisine"
    },
    bouilloir: {
        name: "Bouilloire Électrique",
        price: "24.900 FCFA",
        description: "Bouilloire électrique rapide avec arrêt automatique. Base rotative à 360° pour une utilisation facile et sécurisée.",
        features: [
            "Capacité 1.7L pour jusqu'à 8 tasses",
            "Arrêt automatique quand l'eau bout",
            "Indicateur lumineux de niveau d'eau",
            "Base rotative à 360° sans cordon",
            "Filtre amovible anti-calcaire",
            "Corps en acier inoxydable brossé",
            "Ouverture large pour un remplissage facile"
        ],
        image: "images/bouilloir2.jpg",
        category: "Cuisine"
    },
    cafe: {
        name: "Machine à Café Automatique",
        price: "189.900 FCFA",
        description: "Machine à café entièrement automatique avec mousseur à lait intégré. Prépare un café parfait à partir de grains ou de café moulu.",
        features: [
            "Pression de 15 bars pour un espresso parfait",
            "Broyeur intégré réglable (12 niveaux)",
            "Mousseur à lait intégré pour cappuccino et latte",
            "Réservoir d'eau amovible de 1.8L",
            "Programmable pour jusqu'à 2 tasses",
            "Fonction de rinçage et de détartrage automatique",
            "Plateau chauffant pour tasses"
        ],
        image: "",
        category: "Cuisine"
    },
    lavage: {
        name: "Machine à Laver 8kg",
        price: "329.900 FCFA",
        description: "Machine à laver frontale silencieuse et économe en énergie. Dotée de nombreuses fonctions automatiques pour un lavage parfait.",
        features: [
            "Capacité 8kg - idéale pour famille de 4 personnes",
            "Classe énergétique A+++",
            "Vitesse d'essorage jusqu'à 1400 tours/min",
            "15 programmes automatiques (lainage, délicat, rapide, etc.)",
            "Fonction départ différé (jusqu'à 24h)",
            "Affichage numérique avec temps restant",
            "Technologie anti-vibration pour un fonctionnement silencieux"
        ],
        image: "images/lave linge.jpg",
        category: "Lavage"
    },
    vaisselle: {
        name: "Lave-vaisselle 12 Couverts",
        price: "279.900 FCFA",
        description: "Lave-vaisselle compact mais spacieux avec 12 couverts de capacité. Programmes éco pour économiser eau et énergie.",
        features: [
            "Capacité 12 couverts",
            "Classe énergétique A++",
            "Programme éco (30% moins d'énergie)",
            "Programme rapide 30 minutes",
            "Séchage par condensation",
            "Panier supérieur réglable en hauteur",
            "Indicateur de sel et de liquide de rinçage",
            "Fonction départ différé"
        ],
        image: "images/vaisselle.jpg",
        category: "Lavage"
    },
    airfryer: {
        name: "Friteuse sans Huile Airfryer",
        price: "89.900 FCFA",
        description: "Friteuse à air chaud qui permet de frire, griller et rôtir avec jusqu'à 80% moins de graisse. Parfaite pour une cuisine saine.",
        features: [
            "Capacité 5.5L - pour 4-5 personnes",
            "8 programmes pré-réglés (frites, poulet, poisson, etc.)",
            "Écran numérique avec minuterie et réglage de température",
            "Chauffage rapide - prêt en 3 minutes",
            "Fonction de secouage automatique (optionnelle)",
            "Nettoyage facile - panier et tiroir lavables au lave-vaisselle",
            "Garantie 2 ans"
        ],
        image: "images/airfryer.jpg",
        category: "Cuisine"
    }
};

// Initialisation du DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM chargé - Initialisation du site');
    
    // Fermer la bannière Black Friday
    const closeBannerBtn = document.getElementById('closeBanner');
    const blackFridayBanner = document.getElementById('blackFridayBanner');
    
    if (closeBannerBtn && blackFridayBanner) {
        closeBannerBtn.addEventListener('click', function() {
            blackFridayBanner.style.display = 'none';
            console.log('Bannière Black Friday fermée');
        });
    }
    
    // Menu mobile
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const isActive = navMenu.classList.contains('active');
            menuToggle.innerHTML = isActive 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
            console.log('Menu mobile ' + (isActive ? 'ouvert' : 'fermé'));
        });
        
        // Fermer le menu en cliquant sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                console.log('Menu fermé après clic sur lien');
            });
        });
        
        // Fermer le menu en cliquant à l'extérieur
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
    
    // Filtrage des produits
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    if (filterButtons.length > 0 && productCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                console.log('Filtrage des produits par catégorie: ' + filterValue);
                
                productCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'block';
                        // Petit délai pour l'animation
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // Gestion des modales produit
    const productButtons = document.querySelectorAll('.product-btn');
    const productModal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.getElementById('modalClose');
    
    if (productButtons.length > 0 && productModal && modalContent) {
        productButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productKey = this.getAttribute('data-product');
                const product = productDetails[productKey];
                
                if (product) {
                    modalContent.innerHTML = `
                        <div class="modal-product">
                            <div class="modal-product-image">
                                <img src="${product.image}" alt="${product.name}">
                            </div>
                            <div class="modal-product-info">
                                <h3>${product.name}</h3>
                                <div class="modal-price">${product.price}</div>
                                ${product.oldPrice ? `<div class="modal-old-price">${product.oldPrice}</div>` : ''}
                                <p class="modal-category">Catégorie: ${product.category}</p>
                                <p>${product.description}</p>
                                <h4>Caractéristiques principales:</h4>
                                <ul class="modal-features">
                                    ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                                </ul>
                                <button class="cta-button modal-contact-btn" data-product="${productKey}">Demander plus d'informations</button>
                            </div>
                        </div>
                    `;
                    
                    productModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    console.log('Modal produit ouvert: ' + product.name);
                    
                    // Ajouter l'événement au bouton dans la modale
                    const modalContactBtn = modalContent.querySelector('.modal-contact-btn');
                    if (modalContactBtn) {
                        modalContactBtn.addEventListener('click', function() {
                            productModal.classList.remove('active');
                            document.body.style.overflow = 'auto';
                            console.log('Redirection vers contact pour produit: ' + productKey);
                            document.getElementById('contact').scrollIntoView({behavior: 'smooth'});
                        });
                    }
                } else {
                    console.error('Produit non trouvé: ' + productKey);
                }
            });
        });
    }
    
    // Fermer la modale produit
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            if (productModal) {
                productModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                console.log('Modal produit fermé');
            }
        });
    }
    
    // Fermer la modale produit en cliquant à l'extérieur
    if (productModal) {
        productModal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
                console.log('Modal produit fermé (clic extérieur)');
            }
        });
    }
    
    // Gestion du formulaire d'inscription
    const subscriptionForm = document.getElementById('subscriptionForm');
    const confirmationModal = document.getElementById('confirmationModal');
    const confirmationClose = document.getElementById('confirmationClose');
    const confirmationOk = document.getElementById('confirmationOk');
    
    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs du formulaire
            const name = document.getElementById('subsName').value;
            const email = document.getElementById('subsEmail').value;
            const interest = document.getElementById('subsInterest').value;
            
            // Validation simple
            if (!name || !email || !interest) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Mettre à jour le message de confirmation
            const confirmationTitle = document.getElementById('confirmationTitle');
            const confirmationMessage = document.getElementById('confirmationMessage');
            
            if (confirmationTitle && confirmationMessage) {
                confirmationTitle.textContent = 'Inscription réussie!';
                
                let interestText = '';
                switch(interest) {
                    case 'froid': interestText = 'les appareils de froid'; break;
                    case 'cuisine': interestText = "l'électroménager de cuisine"; break;
                    case 'lavage': interestText = 'les machines à laver et lave-vaisselle'; break;
                    default: interestText = 'tous nos produits'; break;
                }
                
                confirmationMessage.textContent = 
                    `Merci ${name}! Vous recevrez bientôt nos offres exclusives sur ${interestText} à l'adresse ${email}.`;
                
                // Afficher la modale de confirmation
                confirmationModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                console.log('Formulaire inscription soumis pour: ' + name);
                
                // Réinitialiser le formulaire
                subscriptionForm.reset();
            }
        });
    }
    
    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs du formulaire
            const name = document.getElementById('contactName').value;
            const subject = document.getElementById('contactSubject').value;
            
            // Validation simple
            if (!name || !subject) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Mettre à jour le message de confirmation
            const confirmationTitle = document.getElementById('confirmationTitle');
            const confirmationMessage = document.getElementById('confirmationMessage');
            
            if (confirmationTitle && confirmationMessage) {
                confirmationTitle.textContent = 'Message envoyé!';
                
                let subjectText = '';
                switch(subject) {
                    case 'info': subjectText = 'une demande d\'information'; break;
                    case 'quote': subjectText = 'une demande de devis'; break;
                    case 'support': subjectText = 'un support technique'; break;
                    default: subjectText = 'votre demande'; break;
                }
                
                confirmationMessage.textContent = 
                    `Merci ${name}! Nous avons bien reçu ${subjectText}. Notre équipe vous répondra dans les plus brefs délais.`;
                
                // Afficher la modale de confirmation
                confirmationModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                console.log('Formulaire contact soumis par: ' + name);
                
                // Réinitialiser le formulaire
                contactForm.reset();
            }
        });
    }
    
    // Fermer la modale de confirmation
    if (confirmationClose) {
        confirmationClose.addEventListener('click', function() {
            confirmationModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            console.log('Modal confirmation fermée');
        });
    }
    
    if (confirmationOk) {
        confirmationOk.addEventListener('click', function() {
            confirmationModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            console.log('Modal confirmation fermée (bouton OK)');
        });
    }
    
    // Fermer la modale de confirmation en cliquant à l'extérieur
    if (confirmationModal) {
        confirmationModal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
                console.log('Modal confirmation fermée (clic extérieur)');
            }
        });
    }
    
    // Navigation fluide
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                console.log('Navigation vers: ' + targetId);
            }
        });
    });
    
    // Mettre en surbrillance l'élément de navigation actif
    const sections = document.querySelectorAll('section[id]');
    
    if (sections.length > 0) {
        const navLinks = document.querySelectorAll('.nav-link');
        
        function highlightNavLink() {
            let currentSection = '';
            const scrollPosition = window.scrollY + 100; // Offset pour la hauteur du header
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const linkHref = link.getAttribute('href').substring(1);
                if (linkHref === currentSection) {
                    link.classList.add('active');
                }
            });
        }
        
        // Appeler une fois au chargement
        highlightNavLink();
        
        // Et à chaque défilement
        window.addEventListener('scroll', highlightNavLink);
    }
    
    // Animation au défilement
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observer les cartes de produits et témoignages
    document.querySelectorAll('.product-card, .testimonial-card').forEach(card => {
        observer.observe(card);
    });
    
    // Initialisation terminée
    console.log('Site initialisé avec succès');
});

// Gestion des erreurs
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript: ', e.error);
});

// Gestion des images manquantes
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.warn('Image non chargée: ' + e.target.src);
        e.target.src = 'https://images.unsplash.com/photophoto-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
        e.target.alt = 'Image de remplacement';
    }
}, true);
  function init() {
        // Afficher les produits
        displayProducts();
        
        // Mettre à jour le compteur du panier
        updateCartCount();
        
        // Afficher les articles du panier
        displayCartItems();
        
        // Configurer le compte à rebours Black Friday
        startCountdown();
        
        // Configurer les événements
        setupEventListeners();
    }

    
