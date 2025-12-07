const words = [
    'Pike Place',
    'Light Rail',
    'Seattle Colleges',
    'Seattle Central College',
    'North Seattle College',
    'South Seattle College',
    'SODO',
    'Roosevelt',
    'Westlake',
    'Capitol Hill',
    'Columbia City',
    'Beacon Hill',
    'Seattle Tacoma Intl Airport',
    'South Center Mall',
    'UDub',
    'University of Washington',
    'Seattle University',
    'U District',
    'Downtown',
    'The Spheres',
    'Amazon',
    'Microsoft',
    'Chinatown',
    'Space Needle',
    'Lake Union',
    'Lake Washington',
    'The Museum of Flight',
    'Bill Gates',
    'Vashon Island',
    'Bainbridge Island',
    'Angle Lake',
    'Lynnwood',
    'Seattle Aquarium',
    'University District',
    'Shoreline',
    'Northgate',
    'Bellevue',
    'Starbucks',
    'Gum Wall',
    'Ballard',
    'Fremont',
    'Green Lake',
    'Alki Beach',
    'Discovery Park',
    'Gas Works Park',
    'Kerry Park',
    'Woodland Park Zoo',
    'Seattle Art Museum',
    'MoPOP',
    'Chihuly Garden and Glass',
    'Olympic Sculpture Park',
    'Seattle Great Wheel',
    'T-Mobile Park',
    'Lumen Field',
    'Seattle Waterfront',
    'International District',
    'Rainier Beach',
    'Mount Rainier',
    'Cascade Mountains',
    'Puget Sound',
    'Seattle Public Library',
    'Smith Tower',
    'First Hill',
    'Magnolia',
    'Queen Anne',
    'Ballard Locks',
    'Fishermen’s Terminal',
    'Seattle Monorail',
    'Seattle Center',
    'Elliott Bay',
    'Burke Museum',
    'Henry Art Gallery',
    'Seattle Symphony',
    'Benaroya Hall',
    'Seattle Mariners',
    'Seattle Seahawks',
    'Seattle Storm',
    'Seattle Kraken'
];

    let currentWord = '';
    let typedText = '';
    let score = 0;
    let mistakes = 0;
    let time = 60;
    let timerId;
    let gameActive = false;
    let bgMusic = null;

    const welcomeScreen = document.getElementById('welcomeScreen');
    const countdownScreen = document.getElementById('countdownScreen');
    const gameScreen = document.getElementById('gameScreen');
    const countdownEl = document.getElementById('countdown');

    const wordEl = document.getElementById('word');
    const scoreEl = document.getElementById('score');
    const timerEl = document.getElementById('timer');
    const feedbackEl = document.getElementById('feedback');
    const mistakesEl = document.getElementById('mistakes');
    const startBtn = document.getElementById('startBtn');
    const playAgainBtn = document.getElementById('playAgainBtn');

    function isAlphabet(key) {
        return (key >= 'a' && key <= 'z') || (key >= 'A' && key <= 'Z') || key === ' ';
    }

    function setNewWord() {
        currentWord = words[Math.floor(Math.random() * words.length)];
        typedText = '';
        updateWordDisplay();
        feedbackEl.textContent = '';
        feedbackEl.classList.remove('mistake-animation');
    }

    function updateWordDisplay() {
        let displayWord = '';
        for (let i = 0; i < currentWord.length; i++) {
            let char = currentWord[i];
            let displayChar = char === ' ' ? '_' : char;
            
            if (i < typedText.length) {
                displayWord += `<span style="color: #90EE90;">${displayChar}</span>`;
            } else {
                displayWord += `<span style="color: #000;">${displayChar}</span>`;
            }
        }
        wordEl.innerHTML = displayWord;
    }

    function showCountdown() {
        welcomeScreen.classList.add('hidden');
        countdownScreen.classList.remove('hidden');
        gameScreen.classList.add('hidden');
        
        const countdownAudio = new Audio('../soundeffect/countdown.mp3');
        countdownAudio.play();

        let count = 3;
        countdownEl.textContent = count;

        const countdownInterval = setInterval(() => {
            count--;
            if (count > 0) {
                countdownEl.textContent = count;
            } else {
                clearInterval(countdownInterval);
                startGame();
            }
        }, 1000);
    }

    function startGame() {
        score = 0;
        mistakes = 0;
        time = 30;
        gameActive = true;
        scoreEl.textContent = 'Score: 0';
        scoreEl.style.fontSize = '1.2em';
        mistakesEl.textContent = 'Mistakes: 0';
        mistakesEl.style.fontSize = '1.2em';
        timerEl.textContent = 'Time left: 30 seconds';
        timerEl.classList.remove('hidden');
        
        countdownScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');

        bgMusic = new Audio('../soundeffect/bgMusic.mp3');
        bgMusic.loop = true;
        bgMusic.volume = 0.5;
        bgMusic.play();

        setNewWord();

        timerId = setInterval(() => {
            time--;
            timerEl.textContent = `Time left: ${time} seconds`;
            
            if (time === 1) {
                const fadeOutInterval = setInterval(() => {
                    if (bgMusic.volume > 0) {
                        bgMusic.volume = Math.max(0, bgMusic.volume - 0.1);
                    } else {
                        clearInterval(fadeOutInterval);
                        bgMusic.pause();
                    }
                }, 100);
            }
            
            if (time <= 0) {
                clearInterval(timerId);
                gameActive = false;
                wordEl.innerHTML = 'Game Over! Great job';
                if (bgMusic) bgMusic.pause();
                endGame();
            }
        }, 1000);
    }

    function endGame() {
        playAgainBtn.classList.remove('hidden');
        
        scoreEl.style.fontSize = '2em';
        mistakesEl.style.fontSize = '2em';
        timerEl.classList.add('hidden');
    }

    document.addEventListener('keydown', function(event) {
        if (!gameActive) return;

        const key = event.key;

        if (key.length === 1 && isAlphabet(key)) {
            const expectedChar = currentWord[typedText.length];

            if (key === expectedChar) {
                typedText += key;
                updateWordDisplay();
                feedbackEl.textContent = '';
                
                score++;
                scoreEl.textContent = `Score: ${score}`;
                
                const pointAudio = new Audio('../soundeffect/point.mp3');
                pointAudio.play();
                
                if (typedText === currentWord) {
                    setNewWord();
                }
            } else {
                mistakes++;
                mistakesEl.textContent = `Mistakes: ${mistakes}`;
                
                const incorrectAudio = new Audio('../soundeffect/incorrect.mp3');
                incorrectAudio.play();
                
                feedbackEl.classList.remove('mistake-animation');
                void feedbackEl.offsetWidth;
                feedbackEl.textContent = 'Mistake!';
                feedbackEl.classList.add('mistake-animation');
                
                setTimeout(() => {
                    feedbackEl.textContent = '';
                    feedbackEl.classList.remove('mistake-animation');
                }, 1000);
            }
        }
    });

    startBtn.addEventListener('click', showCountdown);
    playAgainBtn.addEventListener('click', () => {
        playAgainBtn.classList.add('hidden');
        showCountdown();
    });