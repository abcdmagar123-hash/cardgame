// --------------------------
// CHARACTERS DATA with dialogues and IMAGE PATHS
// --------------------------
// Add your JPEG images in an 'images' folder
// For each character, add an 'image' property with the path to their JPEG
const characters = [
    {
        name: "Adarsha",
        emoji: "🕶️",
        dialogue: "Abuiiii",
        role: "Editor",
        image: "images/adarsha.png"  // ← CHANGE THIS PATH to your actual image
    },
    {
        name: "Raj",
        emoji: "👑",
        dialogue: "Kasto Piro Tarkari💪",
        role: "Editor",
        image: "images/raj.jpeg"  // ← CHANGE THIS PATH to your actual image
    },
    {
        name: "Dilip",
        emoji: "🎸",
        dialogue: "Hello Cyber Police 🤘",
        role: "CSR",
        image: "images/dilip.jpeg"  // ← CHANGE THIS PATH to your actual image
    },
    {
        name: "Sijal",
        emoji: "📸",
        dialogue: "Hola Amigo Kaise Ho Thik ho ✨",
        role: "CSR",
        image: "images/sijal.jpg"  // ← CHANGE THIS PATH to your actual image
    },
    {
        name: "Sabin",
        emoji: "⚡",
        dialogue: "Saunf Saunf 🚀",
        role: "Editor",
        image: "images/sabin.jpeg"  // ← CHANGE THIS PATH to your actual image
    },
    {
        name: "Anisha",
        emoji: "🐉",
        dialogue: "Haina Hola",
        role: "Content Creator",
        image: "images/anisha.png"  // ← CHANGE THIS PATH to your actual image
    }
];

// Track which cards have been flipped (twisted)
let flippedStatus = new Array(characters.length).fill(false);
let bossUnlocked = false;
let totalCards = characters.length;

// DOM elements
const cardGrid = document.getElementById('cardGrid');
const bossContainer = document.getElementById('bossContainer');
const flipCounterSpan = document.getElementById('flipCounter');
const toastMsg = document.getElementById('bossUnlockToast');
const resetBtn = document.getElementById('resetAllBtn');
const hardResetBtn = document.getElementById('hardResetBtn');

// ----- Helper: Update flip counter and check unlock condition ----
function updateFlipCounterAndUnlock() {
    const flippedCount = flippedStatus.filter(v => v === true).length;
    if (flipCounterSpan) {
        flipCounterSpan.innerText = `📦 flipped: ${flippedCount} / ${totalCards}`;
    }

    // BOSS UNLOCK CONDITION: all character cards must be flipped (twisted at least once)
    const allFlipped = flippedCount === totalCards;
    if (allFlipped && !bossUnlocked) {
        unlockBossCard();
    } else if (!allFlipped && bossUnlocked) {
        hideBossCard();
    }
}

// ----- Reveal boss card with animation ----
function unlockBossCard() {
    if (bossUnlocked) return;
    bossUnlocked = true;
    
    if (bossContainer) {
        bossContainer.classList.remove('hidden-boss');
    }
    
    // Show toast notification
    if (toastMsg) {
        toastMsg.classList.add('show');
        setTimeout(() => {
            toastMsg.classList.remove('show');
        }, 2200);
    }
    
    // Add shine animation to boss container
    if (bossContainer) {
        bossContainer.style.animation = 'none';
        bossContainer.offsetHeight;
        bossContainer.style.animation = 'glowPulse 0.5s ease-out';
        setTimeout(() => {
            if (bossContainer) bossContainer.style.animation = '';
        }, 500);
    }
    
    console.log("🎉 BOSS UNLOCKED: Sandesh Achar Distributor!");
}

// ----- Hide boss card ----
function hideBossCard() {
    if (!bossUnlocked) return;
    bossUnlocked = false;
    
    if (bossContainer) {
        bossContainer.classList.add('hidden-boss');
    }
    
    // Reset boss's own flip state
    const bossCardElem = document.getElementById('bossCard');
    if (bossCardElem) {
        bossCardElem.classList.remove('flipped');
    }
}

// ----- Function to build all friend cards dynamically with photo on back ----
function buildCards() {
    if (!cardGrid) return;
    cardGrid.innerHTML = '';
    
    // Reset flipped status array for new build
    flippedStatus = new Array(characters.length).fill(false);

    characters.forEach((char, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        cardDiv.setAttribute('data-index', index);

        // Create photo HTML for back side with fallback
        const photoHtml = `
            <div class="back-photo-container">
                <img src="${char.image}" alt="${char.name}" class="back-photo" onerror="this.style.display='none'; this.parentNode.querySelector('.back-emoji-fallback').style.display='flex';">
                <div class="back-emoji-fallback" style="display: none; font-size: 3rem;">${char.emoji}</div>
            </div>
        `;

        // Inner structure: front + back (with photo and dialogue)
        cardDiv.innerHTML = `
            <div class="card-inner">
                <!-- FRONT SIDE -->
                <div class="card-front">
                    <div class="avatar">
                        ${char.emoji}
                    </div>
                    <div class="character-name">${char.name}</div>
                    <div class="role-badge">${char.role}</div>
                    <div style="margin-top: 0.7rem; font-size: 0.7rem; color: #a5642e;">click to twist</div>
                </div>
                <!-- BACK SIDE (PHOTO + DIALOGUE) -->
                <div class="card-back">
                    <div class="photo-dialogue-container">
                        ${photoHtml}
                        <div class="back-dialogue-box">
                            <div class="dialogue-text">“${char.dialogue}”</div>
                            <div class="dialogue-sub">— ${char.name}'s secret —</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add click event for flip/twist
        cardDiv.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(cardDiv.getAttribute('data-index'));
            const isCurrentlyFlipped = cardDiv.classList.contains('flipped');
            
            if (!isCurrentlyFlipped) {
                // Flipping the card (showing photo + dialogue)
                cardDiv.classList.add('flipped');
                if (!flippedStatus[idx]) {
                    flippedStatus[idx] = true;
                    updateFlipCounterAndUnlock();
                }
            } else {
                // Unflipping the card (hiding photo + dialogue)
                cardDiv.classList.remove('flipped');
                if (flippedStatus[idx]) {
                    flippedStatus[idx] = false;
                    updateFlipCounterAndUnlock();
                }
            }
        });

        cardGrid.appendChild(cardDiv);
    });
    
    // Reset unlock status and hide boss when rebuilding
    if (bossUnlocked) {
        bossUnlocked = false;
        if (bossContainer) bossContainer.classList.add('hidden-boss');
    }
    updateFlipCounterAndUnlock();
}

// ----- Reset only cards (keep boss state based on flips) ----
function resetOnlyCards() {
    // Reset flipped status array
    flippedStatus.fill(false);
    
    // Remove flipped class from all friend cards in DOM
    const allFriendCards = document.querySelectorAll('#cardGrid .card');
    allFriendCards.forEach(card => {
        card.classList.remove('flipped');
    });
    
    // Hide boss and reset unlock flag
    if (bossUnlocked) {
        bossUnlocked = false;
        if (bossContainer) bossContainer.classList.add('hidden-boss');
    }
    
    // Reset boss card flip state if visible
    const bossCardElem = document.getElementById('bossCard');
    if (bossCardElem) bossCardElem.classList.remove('flipped');
    
    updateFlipCounterAndUnlock();
}

// ----- Full hard reset (rebuild everything) ----
function hardReset() {
    // Reset all tracking variables
    flippedStatus.fill(false);
    bossUnlocked = false;
    
    // Rebuild friend cards (this will clear grid and recreate)
    buildCards();
    
    // Ensure boss is hidden
    if (bossContainer) bossContainer.classList.add('hidden-boss');
    
    // Reset boss card flip
    const bossCardElem = document.getElementById('bossCard');
    if (bossCardElem) bossCardElem.classList.remove('flipped');
    
    updateFlipCounterAndUnlock();
    
    console.log("🔄 Full reset completed!");
}

// ----- Initialize boss card click event ----
function initBossEvent() {
    const bossCardElem = document.getElementById('bossCard');
    if (!bossCardElem) return;
    
    // Remove any existing listeners to avoid duplicates
    const newBossCard = bossCardElem.cloneNode(true);
    bossCardElem.parentNode.replaceChild(newBossCard, bossCardElem);
    
    newBossCard.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!bossUnlocked) return; // Only clickable when unlocked
        newBossCard.classList.toggle('flipped');
    });
    
    // Update global reference
    window.bossCardElement = newBossCard;
}

// ----- Initialize the game when DOM is ready ----
document.addEventListener('DOMContentLoaded', () => {
    // Build initial cards
    buildCards();
    
    // Initialize boss event (boss container starts hidden)
    initBossEvent();
    
    // Set up reset button listeners
    if (resetBtn) {
        const newResetBtn = resetBtn.cloneNode(true);
        resetBtn.parentNode.replaceChild(newResetBtn, resetBtn);
        newResetBtn.addEventListener('click', resetOnlyCards);
    }
    
    if (hardResetBtn) {
        const newHardBtn = hardResetBtn.cloneNode(true);
        hardResetBtn.parentNode.replaceChild(newHardBtn, hardResetBtn);
        newHardBtn.addEventListener('click', hardReset);
    }
    
    console.log("🎴 Card Game Loaded with PHOTO + DIALOGUE on back!");
    console.log(`📊 Total characters: ${totalCards}`);
    console.log("📸 To add photos: Place JPEG images in 'images' folder and update the 'image' paths in the characters array");
});

// --------------------------
// PUBLIC API for customizing dialogues and images
// --------------------------
window.cardGameAPI = {
    // Update a character's dialogue
    setDialogue: (characterName, newDialogue) => {
        const found = characters.find(c => c.name.toLowerCase() === characterName.toLowerCase());
        if (found) {
            found.dialogue = newDialogue;
            buildCards();
            initBossEvent();
            console.log(`✅ Dialogue for ${characterName} updated to "${newDialogue}"`);
            return true;
        } else {
            console.warn(`❌ Character "${characterName}" not found. Available: ${characters.map(c => c.name).join(', ')}`);
            return false;
        }
    },
    
    // Update character's role
    setRole: (characterName, newRole) => {
        const found = characters.find(c => c.name.toLowerCase() === characterName.toLowerCase());
        if (found) {
            found.role = newRole;
            buildCards();
            initBossEvent();
            console.log(`✅ Role for ${characterName} updated to "${newRole}"`);
            return true;
        }
        return false;
    },
    
    // Update character's emoji (fallback)
    setEmoji: (characterName, newEmoji) => {
        const found = characters.find(c => c.name.toLowerCase() === characterName.toLowerCase());
        if (found) {
            found.emoji = newEmoji;
            buildCards();
            initBossEvent();
            console.log(`✅ Emoji for ${characterName} updated to "${newEmoji}"`);
            return true;
        }
        return false;
    },
    
    // Update character's image path
    setImage: (characterName, imagePath) => {
        const found = characters.find(c => c.name.toLowerCase() === characterName.toLowerCase());
        if (found) {
            found.image = imagePath;
            buildCards();
            initBossEvent();
            console.log(`✅ Image for ${characterName} updated to "${imagePath}"`);
            return true;
        }
        return false;
    },
    
    // Add a new character with image support
    addCharacter: (name, emoji, dialogue, role = "Friend", imagePath = null) => {
        if (!name || !emoji || !dialogue) {
            console.warn("Please provide name, emoji, and dialogue for the new character");
            return false;
        }
        const newChar = { name, emoji, dialogue, role };
        if (imagePath) newChar.image = imagePath;
        characters.push(newChar);
        totalCards = characters.length;
        flippedStatus = new Array(totalCards).fill(false);
        buildCards();
        initBossEvent();
        console.log(`➕ Added new character: ${name}`);
        return true;
    },
    
    // Remove a character by name
    removeCharacter: (characterName) => {
        const index = characters.findIndex(c => c.name.toLowerCase() === characterName.toLowerCase());
        if (index !== -1) {
            const removed = characters.splice(index, 1)[0];
            totalCards = characters.length;
            flippedStatus = new Array(totalCards).fill(false);
            buildCards();
            initBossEvent();
            console.log(`🗑️ Removed character: ${removed.name}`);
            return true;
        }
        console.warn(`Character "${characterName}" not found`);
        return false;
    },
    
    // Get current list of characters
    getCharacters: () => [...characters],
    
    // Get flip progress
    getProgress: () => {
        const flippedCount = flippedStatus.filter(v => v === true).length;
        return { flipped: flippedCount, total: totalCards, bossUnlocked: bossUnlocked };
    },
    
    // Manually unlock boss
    forceUnlockBoss: () => {
        if (!bossUnlocked) {
            unlockBossCard();
        }
        return bossUnlocked;
    }
};

// Console usage examples
console.log("🎴 Card Game Loaded with PHOTO + DIALOGUE on back!");
console.log("📝 Commands you can use:");
console.log("   cardGameAPI.setImage('Adarsha', 'images/new_adarsha.jpg')");
console.log("   cardGameAPI.setDialogue('Raj', 'New dialogue')");
console.log("   cardGameAPI.addCharacter('NewFriend', '🌟', 'Hello!', 'Role', 'images/friend.jpg')");
console.log("   cardGameAPI.getProgress()");