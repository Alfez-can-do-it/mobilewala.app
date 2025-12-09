// --- Page Navigation Logic ---
function nextPage(nextPageId) {
    // Current active page ko hide karo
    const currentActive = document.querySelector('.page.active');
    if (currentActive) {
        currentActive.classList.remove('active');
    }

    // Next page ko show karo
    const nextActive = document.getElementById(nextPageId);
    if (nextActive) {
        nextActive.classList.add('active');
    }
}

// --- NO Button Movement Logic (move_no function ka web version) ---
function moveNo(buttonId) {
    const button = document.getElementById(buttonId);
    
    // Limits jo aapne Python mein set kiye the (720x500 window ke liye)
    const minX = 50;
    const maxX = 550; // (720 - 170 button width/margin)
    const minY = 150;
    const maxY = 400; // (500 - 100 button height/margin)

    // Random number generate karna
    const randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    const randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;

    // Position apply karna CSS ke through
    // 'px' lagana zaroori hai
    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
}