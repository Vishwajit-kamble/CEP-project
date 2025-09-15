// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initCounterAnimations();
    initTabSwitching();
    initQuiz();
    initFormHandling();
    initParallaxEffects();
    initTypeCardInteractions();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (hamburger.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                const bars = hamburger.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll('.info-card, .type-card, .prevention-card, .stat-item, .test-method');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Counter animations
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with commas
        if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString();
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Tab switching functionality
function initTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.detection-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            const targetPanel = document.getElementById(`${targetTab}-panel`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Quiz functionality
function initQuiz() {
    const quizQuestions = [
        {
            question: "What is the most common adulterant in milk?",
            options: ["Water", "Sugar", "Salt", "Oil"],
            correct: "Water",
            explanation: "Water is indeed the most common adulterant in milk, used to increase volume and reduce costs."
        },
        {
            question: "Which test can detect starch in milk?",
            options: ["Water test", "Iodine test", "Urea test", "Color test"],
            correct: "Iodine test",
            explanation: "Adding iodine solution to milk will turn it blue if starch is present, as starch reacts with iodine."
        },
        {
            question: "What happens when you add soybean powder to milk containing urea?",
            options: ["Milk turns blue", "Milk turns yellow", "Milk remains white", "Milk turns red"],
            correct: "Milk turns yellow",
            explanation: "When soybean powder is mixed with milk containing urea, the mixture turns yellow, indicating urea adulteration."
        },
        {
            question: "Which oil adulterant is most dangerous?",
            options: ["Palm oil", "Mineral oil", "Argemone oil", "Vegetable oil"],
            correct: "Argemone oil",
            explanation: "Argemone oil is highly toxic and can cause serious health issues including dropsy and heart problems."
        },
        {
            question: "What is the purpose of adding brick powder to chili powder?",
            options: ["To increase weight", "To improve color", "To enhance taste", "To preserve freshness"],
            correct: "To increase weight",
            explanation: "Brick powder is added to chili powder primarily to increase the weight and volume of the product."
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    function displayQuestion(index) {
        const question = quizQuestions[index];
        const questionElement = document.getElementById('quiz-question');
        const resultElement = document.getElementById('quiz-result');
        
        questionElement.style.display = 'block';
        resultElement.style.display = 'none';
        
        questionElement.innerHTML = `
            <h3>${question.question}</h3>
            <div class="quiz-options">
                ${question.options.map(option => 
                    `<button class="quiz-option" data-answer="${option}">${option}</button>`
                ).join('')}
            </div>
        `;

        // Add event listeners to options
        const options = questionElement.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                const selectedAnswer = option.getAttribute('data-answer');
                const isCorrect = selectedAnswer === question.correct;
                
                if (isCorrect) {
                    score++;
                    option.classList.add('correct');
                } else {
                    option.classList.add('incorrect');
                    // Highlight correct answer
                    options.forEach(opt => {
                        if (opt.getAttribute('data-answer') === question.correct) {
                            opt.classList.add('correct');
                        }
                    });
                }
                
                // Disable all options
                options.forEach(opt => opt.disabled = true);
                
                // Show result after delay
                setTimeout(() => {
                    showResult(isCorrect, question.explanation);
                }, 1000);
            });
        });
    }

    function showResult(isCorrect, explanation) {
        const questionElement = document.getElementById('quiz-question');
        const resultElement = document.getElementById('quiz-result');
        
        questionElement.style.display = 'none';
        resultElement.style.display = 'block';
        
        resultElement.innerHTML = `
            <div class="result-content">
                <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                <h3>${isCorrect ? 'Correct!' : 'Incorrect!'}</h3>
                <p>${explanation}</p>
                <button class="btn btn-primary" onclick="nextQuestion()">
                    ${currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question' : 'View Score'}
                </button>
            </div>
        `;
    }

    // Make nextQuestion globally available
    window.nextQuestion = function() {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            displayQuestion(currentQuestionIndex);
        } else {
            showFinalScore();
        }
    };

    function showFinalScore() {
        const resultElement = document.getElementById('quiz-result');
        const percentage = Math.round((score / quizQuestions.length) * 100);
        
        resultElement.innerHTML = `
            <div class="result-content">
                <i class="fas fa-trophy"></i>
                <h3>Quiz Complete!</h3>
                <p>You scored ${score} out of ${quizQuestions.length} (${percentage}%)</p>
                <p>${percentage >= 80 ? 'Excellent! You have great knowledge about food adulteration.' : 
                   percentage >= 60 ? 'Good job! Keep learning about food safety.' : 
                   'Keep studying! Food safety knowledge is important for your health.'}</p>
                <button class="btn btn-primary" onclick="restartQuiz()">
                    <i class="fas fa-redo"></i>
                    Retake Quiz
                </button>
            </div>
        `;
    }

    // Make restartQuiz globally available
    window.restartQuiz = function() {
        currentQuestionIndex = 0;
        score = 0;
        displayQuestion(0);
    };

    // Initialize first question
    displayQuestion(0);
}

// Form handling
function initFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    const newsletterForm = document.querySelector('.newsletter-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.style.background = 'var(--success-color)';
                
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 2000);
            }, 2000);
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            const submitBtn = newsletterForm.querySelector('button');
            const originalText = submitBtn.innerHTML;
            
            if (email) {
                submitBtn.innerHTML = '<span class="loading"></span>';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i>';
                    submitBtn.style.background = 'var(--success-color)';
                    
                    setTimeout(() => {
                        newsletterForm.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                    }, 2000);
                }, 1500);
            }
        });
    }
}

// Parallax effects
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.food-icon');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Type card interactions
function initTypeCardInteractions() {
    const typeCards = document.querySelectorAll('.type-card');
    
    typeCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function showDetectionMethod(type) {
    // Find the corresponding tab and activate it
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.detection-panel');
    
    // Map type to tab
    const typeToTab = {
        'dairy': 'milk',
        'spices': 'spice',
        'oils': 'oil',
        'grains': 'grain'
    };
    
    const targetTab = typeToTab[type] || type;
    
    // Remove active class from all buttons and panels
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabPanels.forEach(panel => panel.classList.remove('active'));
    
    // Add active class to target button and panel
    const targetButton = document.querySelector(`[data-tab="${targetTab}"]`);
    const targetPanel = document.getElementById(`${targetTab}-panel`);
    
    if (targetButton && targetPanel) {
        targetButton.classList.add('active');
        targetPanel.classList.add('active');
    }
    
    // Scroll to detection section
    scrollToSection('detection');
}

// Food icon hover effects
document.addEventListener('DOMContentLoaded', function() {
    const foodIcons = document.querySelectorAll('.food-icon');
    
    foodIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const foodType = this.getAttribute('data-food');
            this.style.background = 'rgba(255, 255, 255, 0.3)';
            this.style.transform = 'scale(1.2)';
            
            // Add tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = `Check ${foodType} adulteration`;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                transform: translateY(-40px);
            `;
            this.appendChild(tooltip);
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.1)';
            this.style.transform = 'scale(1)';
            
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
});

// Smooth reveal animations for sections
function initSectionReveals() {
    const sections = document.querySelectorAll('section');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(section);
    });
}

// Initialize section reveals when DOM is loaded
document.addEventListener('DOMContentLoaded', initSectionReveals);

// Hero title animation (simplified - no typing effect to avoid HTML tag issues)
function initHeroAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Just add a simple fade-in animation
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 500);
    }
}

// Initialize hero animation
document.addEventListener('DOMContentLoaded', initHeroAnimation);

// Add particle effect to hero section
function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
}

// Initialize particles
document.addEventListener('DOMContentLoaded', createParticles);

// Add loading screen
function initLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.id = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-logo">
                <i class="fas fa-shield-alt"></i>
                <span>FoodGuard</span>
            </div>
            <div class="loading-spinner"></div>
            <p>Loading...</p>
        </div>
    `;
    loadingScreen.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--gradient-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(loadingScreen);
    
    // Hide loading screen after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }, 1000);
    });
}

// Initialize loading screen
document.addEventListener('DOMContentLoaded', initLoadingScreen);

// Add CSS for loading screen
const loadingStyles = `
    .loading-content {
        text-align: center;
        color: white;
    }
    
    .loading-logo {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        font-weight: 700;
        margin-bottom: 2rem;
    }
    
    .loading-logo i {
        margin-right: 10px;
        font-size: 2.5rem;
    }
    
    .loading-spinner {
        width: 50px;
        height: 50px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

// Add loading styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = loadingStyles;
document.head.appendChild(styleSheet);
