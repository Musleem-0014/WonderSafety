// The Game state
const gameState = {
    currentLevel: 1,
    xp: 0,
    xpToNextLevel: 100,
    streak: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    currentScenario: 0,
    selectedOption: null,
    difficulty: 'beginner',
    badgesEarned: [],
    answered: false
};

// The Scenarios database
const scenarios = [
    {
        title: "Identifying Phishing Emails",
        icon: "fa-envelope",
        content: "You receive an email that appears to be from your bank with the subject 'Urgent: Your Account Has Been Compromised.' The email asks you to click on a link to verify your account details. What should you do?",
        options: [
            { text: "Do not click the link. Contact the bank directly using official contact information to verify the email.", correct: true },
            { text: "Click the link but don't enter any personal information just to see what happens.", correct: false },
            { text: "Click the link and enter your details since the email looks legitimate.", correct: false },
            { text: "Forward the email to a friend to ask their opinion.", correct: false }
        ],
        correctFeedback: "This is the safest approach. Banks never ask for sensitive information via email. Always verify suspicious communications through official channels.",
        incorrectFeedback: "Even clicking the link in a phishing email can compromise your device. Never interact with suspicious emails - contact the organization directly using verified contact information.",
        category: "phishing",
        difficulty: "beginner"
    },
    {
        title: "Creating Strong Passwords",
        icon: "fa-key",
        content: "You're creating a new password for your online banking account. Which of these is the most secure option?",
        options: [
            { text: "Bank1234 (your bank's name with common numbers)", correct: false },
            { text: "J@n3D03!2023 (a mix of letters, symbols, and numbers)", correct: true },
            { text: "password (easy to remember)", correct: false },
            { text: "12345678 (simple numbers)", correct: false }
        ],
        correctFeedback: "Excellent choice! A strong password should be at least 12 characters long and include a mix of uppercase, lowercase, numbers, and symbols. Avoid personal information.",
        incorrectFeedback: "Weak passwords are easily guessed by attackers. The best passwords are long, random, and unique for each account. Consider using a password manager.",
        category: "passwords",
        difficulty: "beginner"
    },
    {
        title: "Public WiFi Security",
        icon: "fa-wifi",
        content: "You're at a coffee shop and need to check your bank account balance. The shop offers free WiFi. What should you do?",
        options: [
            { text: "Connect to the free WiFi and log in as usual.", correct: false },
            { text: "Use your mobile data instead of public WiFi.", correct: true },
            { text: "Connect to WiFi but only check the balance, no transactions.", correct: false },
            { text: "Ask the barista for the password first.", correct: false }
        ],
        correctFeedback: "Great decision! Public WiFi networks are often unsecured. For sensitive activities like banking, always use a trusted network or your mobile data.",
        incorrectFeedback: "Public WiFi is risky for sensitive activities. Hackers can intercept your data on unsecured networks. Use a VPN if you must use public WiFi.",
        category: "wifi",
        difficulty: "intermediate"
    },
    {
        title: "Social Media Privacy",
        icon: "fa-thumbs-up",
        content: "A friend tags you in a post that reveals your hometown, pet's name, and mother's maiden name. What should you do?",
        options: [
            { text: "Like the post and comment 'Thanks for remembering!'.", correct: false },
            { text: "Ask your friend to remove the tag and edit the post to remove personal details.", correct: true },
            { text: "Share the post on your timeline so others can see.", correct: false },
            { text: "Do nothing - it's just harmless information.", correct: false }
        ],
        correctFeedback: "Perfect! These details are commonly used in security questions. Limiting personal information online reduces your risk of identity theft.",
        incorrectFeedback: "These details might seem harmless but are often used in security questions. Oversharing personal information increases your risk of identity theft.",
        category: "social",
        difficulty: "intermediate"
    },
    {
        title: "Suspicious Downloads",
        icon: "fa-download",
        content: "While browsing, you see a pop-up saying 'Your computer is infected! Click here to scan now!' What do you do?",
        options: [
            { text: "Click the pop-up to see what it finds.", correct: false },
            { text: "Close the pop-up and run your trusted antivirus software if concerned.", correct: true },
            { text: "Download the recommended scanner just in case.", correct: false },
            { text: "Take a screenshot and post it on social media to warn friends.", correct: false }
        ],
        correctFeedback: "Smart move! These pop-ups are often scams to install malware. Only use security software from reputable sources you've intentionally installed.",
        incorrectFeedback: "These pop-ups are typically scams. Legitimate security software won't advertise through browser pop-ups. They often install malware instead.",
        category: "malware",
        difficulty: "beginner"
    },
    {
        title: "Data Backup Strategy",
        icon: "fa-save",
        content: "Your computer contains important documents and family photos. What's the best backup approach?",
        options: [
            { text: "Save everything on an external hard drive kept next to your computer.", correct: false },
            { text: "Use cloud storage plus an external drive stored offsite.", correct: true },
            { text: "Email important files to yourself periodically.", correct: false },
            { text: "Don't worry about backups - nothing bad will happen.", correct: false }
        ],
        correctFeedback: "Perfect! The 3-2-1 rule: 3 copies, on 2 different media, with 1 offsite. This protects against device failure, theft, and disasters.",
        incorrectFeedback: "Relying on a single backup method is risky. Follow the 3-2-1 rule: 3 copies, on 2 different media, with 1 offsite for complete protection.",
        category: "backup",
        difficulty: "intermediate"
    }
];

// AI responses database
const aiResponses = {
    hints: {
        phishing: "Look for signs like urgent language, mismatched sender addresses, and requests for sensitive information. Legitimate organizations won't ask for passwords via email.",
        passwords: "A strong password should be long, unpredictable, and unique. Consider using a passphrase with mixed characters or a password manager.",
        wifi: "Public networks are risky because others on the same network might intercept your data. If you must use public WiFi, a VPN adds protection.",
        social: "Information that seems harmless can help attackers guess passwords or security questions. Review privacy settings regularly.",
        malware: "Unexpected security warnings are often scams. Only download software from official websites, not pop-up ads.",
        backup: "The 3-2-1 backup rule ensures you won't lose files to hardware failure, theft, or disasters."
    },
    feedback: {
        correct: [
            "Excellent work! You've demonstrated strong cybersecurity awareness.",
            "Perfect! You recognized the threat and chose the safest response.",
            "Exactly right! This is the secure approach cybersecurity experts recommend."
        ],
        incorrect: [
            "Good attempt! Let me explain why this isn't the most secure choice...",
            "This approach has some risks. Here's what cybersecurity professionals suggest...",
            "I understand why you might choose this, but there's a more secure option..."
        ]
    },
    encouragement: [
        "You're making great progress in your cybersecurity knowledge!",
        "Each challenge makes you more secure online. Keep going!",
        "Cybersecurity is a journey, and you're on the right path!",
        "Your awareness is growing with each scenario. Well done!",
        "Remember, even experts started as beginners. You're learning!"
    ]
};

// DOM elements
const elements = {
    progressPercent: document.getElementById('progress-percent'),
    progressFill: document.getElementById('progress-fill'),
    userLevel: document.getElementById('user-level'),
    userXp: document.getElementById('user-xp'),
    userStreak: document.getElementById('user-streak'),
    userCorrect: document.getElementById('user-correct'),
    scenarioTitle: document.getElementById('scenario-title'),
    scenarioContent: document.getElementById('scenario-content'),
    scenarioIcon: document.getElementById('scenario-icon'),
    optionsContainer: document.getElementById('options'),
    correctFeedback: document.getElementById('correct-feedback'),
    correctFeedbackText: document.getElementById('correct-feedback-text'),
    incorrectFeedback: document.getElementById('incorrect-feedback'),
    incorrectFeedbackText: document.getElementById('incorrect-feedback-text'),
    hintBtn: document.getElementById('hint-btn'),
    nextBtn: document.getElementById('next-btn'),
    aiMessage: document.getElementById('ai-message'),
    aiTyping: document.getElementById('ai-typing'),
    levelUpModal: document.getElementById('level-up'),
    newLevel: document.getElementById('new-level'),
    continueBtn: document.getElementById('continue-btn'),
    difficultyBadge: document.getElementById('difficulty-badge')
};

// Initialize the game
function initGame() {
    updateStats();
    loadScenario(gameState.currentScenario);
    setupEventListeners();
    
    // Reset all progress for fresh start
    gameState.xp = 0;
    gameState.streak = 0;
    gameState.correctAnswers = 0;
    gameState.totalQuestions = 0;
    gameState.badgesEarned = []; // No badges earned initially
    updateStats();
    updateBadges(); // This will clear all badge highlights
}

// Set up event listeners
function setupEventListeners() {
    // Option selection using event delegation
    elements.optionsContainer.addEventListener('click', function(e) {
        if (gameState.answered) return;
        
        const option = e.target.closest('.option');
        if (!option) return;
        
        // Clear previous selection
        if (gameState.selectedOption) {
            gameState.selectedOption.classList.remove('selected');
        }
        
        // Set new selection
        option.classList.add('selected');
        gameState.selectedOption = option;
        
        // Enable check answer button
        elements.nextBtn.disabled = false;
        elements.nextBtn.classList.remove('btn-disabled');
    });
    
    // Hint button
    elements.hintBtn.addEventListener('click', getAIHint);
    
    // Next button
    elements.nextBtn.addEventListener('click', function() {
        if (!gameState.answered) {
            checkAnswer();
        } else {
            loadNextScenario();
        }
    });
    
    // Continue button (level up modal)
    elements.continueBtn.addEventListener('click', function() {
        elements.levelUpModal.classList.remove('active');
        loadNextScenario();
    });
}

// Load a scenario
function loadScenario(index) {
    const scenario = scenarios[index];
    gameState.currentScenario = index;
    gameState.selectedOption = null;
    gameState.answered = false;
    
    // Update UI
    elements.scenarioTitle.textContent = scenario.title;
    elements.scenarioContent.textContent = scenario.content;
    elements.scenarioIcon.className = `fas ${scenario.icon}`;
    elements.correctFeedbackText.textContent = scenario.correctFeedback;
    elements.incorrectFeedbackText.textContent = scenario.incorrectFeedback;
    
    // Clear options
    elements.optionsContainer.innerHTML = '';
    
    // Add new options
    scenario.options.forEach(opt => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.dataset.correct = opt.correct;
        optionEl.innerHTML = `
            <div class="option-radio"></div>
            <div class="option-text">${opt.text}</div>
        `;
        elements.optionsContainer.appendChild(optionEl);
    });
    
    // Hide feedback
    elements.correctFeedback.style.display = 'none';
    elements.incorrectFeedback.style.display = 'none';
    
    // Reset buttons
    elements.nextBtn.disabled = true;
    elements.nextBtn.classList.add('btn-disabled');
    elements.nextBtn.innerHTML = '<span>Check Answer</span><i class="fas fa-arrow-right"></i>';
    
    // Enable hint button
    elements.hintBtn.disabled = false;
    elements.hintBtn.classList.remove('btn-disabled');
    
    // Update difficulty
    gameState.difficulty = scenario.difficulty;
    updateDifficultyBadge();
}

// Load next scenario
function loadNextScenario() {
    const nextIndex = (gameState.currentScenario + 1) % scenarios.length;
    loadScenario(nextIndex);
}

// Check the selected answer
function checkAnswer() {
    if (!gameState.selectedOption) return;
    
    const isCorrect = gameState.selectedOption.dataset.correct === 'true';
    gameState.totalQuestions++;
    gameState.answered = true;
    
    // Mark options
    document.querySelectorAll('.option').forEach(opt => {
        if (opt.dataset.correct === 'true') {
            opt.classList.add('correct');
        } else if (opt === gameState.selectedOption) {
            opt.classList.add('incorrect');
        }
    });
    
    // Show appropriate feedback
    if (isCorrect) {
        elements.correctFeedback.style.display = 'block';
        gameState.correctAnswers++;
        gameState.xp += 20; // XP for correct answer
        showAIFeedback(true);
    } else {
        elements.incorrectFeedback.style.display = 'block';
        gameState.xp += 5; // Some XP even for wrong answers
        showAIFeedback(false);
    }
    
    // Check for level up
    checkLevelUp();
    
    // Update stats
    updateStats();
    
    // Change next button
    elements.nextBtn.innerHTML = '<span>Next Challenge</span><i class="fas fa-arrow-right"></i>';
    
    // Disable hint button
    elements.hintBtn.disabled = true;
    elements.hintBtn.classList.add('btn-disabled');
}

// Get AI hint
function getAIHint() {
    const currentScenario = scenarios[gameState.currentScenario];
    const hint = aiResponses.hints[currentScenario.category] || "Look for unusual requests, verify information through official channels, and trust your instincts about suspicious communications.";
    
    // Show typing indicator
    elements.aiTyping.style.display = 'flex';
    elements.aiMessage.textContent = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        elements.aiTyping.style.display = 'none';
        typeText(elements.aiMessage, `Here's a hint: ${hint}`);
    }, 1500);
}

// Show AI feedback
function showAIFeedback(isCorrect) {
    const currentScenario = scenarios[gameState.currentScenario];
    let feedback;
    
    if (isCorrect) {
        feedback = aiResponses.feedback.correct[Math.floor(Math.random() * aiResponses.feedback.correct.length)];
    } else {
        feedback = aiResponses.feedback.incorrect[Math.floor(Math.random() * aiResponses.feedback.incorrect.length)];
    }
    
    // Add encouragement
    const encouragement = aiResponses.encouragement[Math.floor(Math.random() * aiResponses.encouragement.length)];
    
    // Show typing indicator
    elements.aiTyping.style.display = 'flex';
    elements.aiMessage.textContent = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        elements.aiTyping.style.display = 'none';
        typeText(elements.aiMessage, `${feedback} ${encouragement}`);
    }, 1500);
}

// Type text effect for AI
function typeText(element, text) {
    let i = 0;
    element.textContent = '';
    const typing = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
        }
    }, 20);
}

// Check for level up
function checkLevelUp() {
    if (gameState.xp >= gameState.xpToNextLevel) {
        gameState.xp -= gameState.xpToNextLevel;
        gameState.currentLevel++;
        gameState.xpToNextLevel = Math.floor(gameState.xpToNextLevel * 1.2); // Increase XP needed for next level
        
        // Show level up modal
        elements.newLevel.textContent = gameState.currentLevel;
        elements.levelUpModal.classList.add('active');
        
        // Create confetti effect
        createConfetti();
        
        // Award badge if applicable
        awardBadgeForLevel();
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#2a75bb', '#ffcb05', '#c8102e', '#3c3c3c', '#28a745'];
    const container = elements.levelUpModal;
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -10 + 'px';
        confetti.style.opacity = Math.random();
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        container.appendChild(confetti);
        
        const animationDuration = Math.random() * 3 + 2;
        
        confetti.style.animation = `confettiFall ${animationDuration}s linear forwards`;
        
        // Create keyframes for animation
        const keyframes = `
            @keyframes confettiFall {
                to {
                    top: 100vh;
                    transform: rotate(${Math.random() * 360}deg) translateX(${Math.random() * 200 - 100}px);
                }
            }
        `;
        
        // Add style if not already added
        if (!document.getElementById('confetti-animation')) {
            const style = document.createElement('style');
            style.id = 'confetti-animation';
            style.innerHTML = keyframes;
            document.head.appendChild(style);
        }
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, animationDuration * 1000);
    }
}

// Award badge for reaching certain levels
function awardBadgeForLevel() {
    let badgeToAward = null;
    
    // Badges are awarded sequentially based on levels
    if (gameState.currentLevel === 1 && !gameState.badgesEarned.includes('phishing')) {
        badgeToAward = 'phishing'; // Phishing Expert (First badge)
    } 
    else if (gameState.currentLevel === 2 && !gameState.badgesEarned.includes('passwords')) {
        badgeToAward = 'passwords'; // Password Master
    }
    else if (gameState.currentLevel === 3 && !gameState.badgesEarned.includes('wifi')) {
        badgeToAward = 'wifi'; // WiFi Guardian
    }
    else if (gameState.currentLevel === 4 && !gameState.badgesEarned.includes('social')) {
        badgeToAward = 'social'; // Social Media Pro
    }
    else if (gameState.currentLevel === 5 && !gameState.badgesEarned.includes('malware')) {
        badgeToAward = 'malware'; // Malware Fighter
    }
    else if (gameState.currentLevel === 6 && !gameState.badgesEarned.includes('backup')) {
        badgeToAward = 'backup'; // Data Defender (Last badge)
    }
    
    if (badgeToAward) {
        gameState.badgesEarned.push(badgeToAward);
        updateBadges();
        setTimeout(() => {
            showBadgeNotification(badgeToAward);
        }, 1500);
    }
}

// Show badge notification
function showBadgeNotification(badgeType) {
    const badgeNames = {
        'phishing': 'Phishing Expert',
        'passwords': 'Password Master',
        'wifi': 'WiFi Guardian',
        'social': 'Social Media Pro',
        'malware': 'Malware Fighter',
        'backup': 'Data Defender'
    };
    
    const badgeIcons = {
        'phishing': 'fa-fish',
        'passwords': 'fa-key',
        'wifi': 'fa-wifi',
        'social': 'fa-thumbs-up',
        'malware': 'fa-bug',
        'backup': 'fa-database'
    };
    
    const notification = document.createElement('div');
    notification.className = 'badge-notification';
    notification.innerHTML = `
        <div class="badge-notification-icon">
            <i class="fas ${badgeIcons[badgeType]}"></i>
        </div>
        <div class="badge-notification-content">
            <div class="badge-notification-title">New Badge Unlocked!</div>
            <div class="badge-notification-text">${badgeNames[badgeType]}</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Update badges display
function updateBadges() {
    const badges = {
        'phishing': 0,  // First position in badge grid
        'passwords': 1,
        'wifi': 2,
        'social': 3,
        'malware': 4,
        'backup': 5     // Last position in badge grid
    };
    
    document.querySelectorAll('.badge').forEach((badge, index) => {
        badge.classList.remove('active');
    });
    
    gameState.badgesEarned.forEach(badge => {
        if (badges[badge] !== undefined) {
            document.querySelectorAll('.badge')[badges[badge]].classList.add('active');
        }
    });
}

// Update difficulty badge
function updateDifficultyBadge() {
    const difficultyMap = {
        'beginner': 'Beginner',
        'intermediate': 'Intermediate',
        'advanced': 'Advanced'
    };
    
    elements.difficultyBadge.textContent = difficultyMap[gameState.difficulty] || 'Beginner';
}

// Update all stats
function updateStats() {
    // Calculate percentages
    const progressPercent = Math.min(100, (gameState.xp / gameState.xpToNextLevel) * 100);
    const correctPercent = gameState.totalQuestions > 0 
        ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100)
        : 0;
    
    // Update UI
    elements.progressPercent.textContent = `${Math.round(progressPercent)}%`;
    elements.progressFill.style.width = `${progressPercent}%`;
    elements.userLevel.textContent = gameState.currentLevel;
    elements.userXp.textContent = `${gameState.xp}/${gameState.xpToNextLevel}`;
    elements.userStreak.textContent = `${gameState.streak} day${gameState.streak !== 1 ? 's' : ''}`;
    elements.userCorrect.textContent = `${correctPercent}%`;
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', initGame);