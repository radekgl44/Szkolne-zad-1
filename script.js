const words = [
    { word: 'programowanie', hint: 'Tworzenie kodu źródłowego' },
    { word: 'komputer', hint: 'Elektroniczna maszyna cyfrowa' },
    { word: 'javascript', hint: 'Popularny język skryptowy' },
    { word: 'algorytm', hint: 'Zestaw instrukcji do rozwiązania problemu' },
    { word: 'interfejs', hint: 'Miejsce styku użytkownika z programem' },
    { word: 'przegladarka', hint: 'Służy do wyświetlania stron WWW' },
    { word: 'system', hint: 'Np. Windows, Linux, Android' },
    { word: 'internet', hint: 'Globalna sieć komputerowa' }
];

let secret = '';
let hint = '';
let display = [];
let tries = 6;
let used = new Set();
let hintUsed = false;

const canvas = document.getElementById('hangman');
const ctx = canvas.getContext('2d');

function startGame() {
    const item = words[Math.floor(Math.random() * words.length)];
    secret = item.word;
    hint = item.hint;
    
    display = Array(secret.length).fill('_');
    tries = 6;
    used.clear();
    hintUsed = false;

    document.getElementById('result').textContent = '';
    document.getElementById('result').className = 'result';
    
    const input = document.getElementById('letterInput');
    input.value = '';
    input.disabled = false;
    input.focus();

    document.getElementById('hintText').textContent = '';
    const hintBtn = document.getElementById('hintBtn');
    hintBtn.disabled = false;
    hintBtn.textContent = '💡 Podpowiedź (-1 życie)';
    
    drawHangman(0);
    createKeyboard();
    updateUI();
}

function createKeyboard() {
    const kb = document.getElementById('keyboard');
    kb.innerHTML = '';
    const chars = 'qwertyuiopasdfghjkląćęłńóśżźzxcvbnm';
    
    chars.split('').forEach(char => {
        const btn = document.createElement('div');
        btn.className = 'key';
        btn.textContent = char;
        btn.onclick = () => {
            document.getElementById('letterInput').value = char;
            checkGuess();
        };
        kb.appendChild(btn);
    });
}

function updateUI() {
    document.getElementById('word').textContent = display.join(' ');
    document.getElementById('tries').textContent = tries;
    
    const usedStr = used.size > 0 ? [...used].join(', ') : '-';
    document.getElementById('usedLetters').textContent = usedStr;
    
    document.querySelectorAll('.key').forEach(k => {
        const letter = k.textContent;
        k.className = 'key';
        
        if (used.has(letter)) {
            k.classList.add('used');
            if (secret.includes(letter)) {
                k.classList.add('correct');
            } else {
                k.classList.add('wrong');
            }
        }
    });
}

function drawHangman(stage) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.lineWidth = 4; 
    ctx.strokeStyle = '#333';
    ctx.lineCap = 'round';
    ctx.beginPath();

    if (stage > 0) {
        ctx.moveTo(20, 180); 
        ctx.lineTo(140, 180); 
    }
    if (stage > 1) {
        ctx.moveTo(40, 180); 
        ctx.lineTo(40, 20); 
        ctx.lineTo(100, 20); 
        ctx.lineTo(100, 40); 
    }
    if (stage > 2) {
        ctx.moveTo(120, 60); 
        ctx.arc(100, 60, 20, 0, Math.PI * 2); 
    }
    if (stage > 3) {
        ctx.moveTo(100, 80); 
        ctx.lineTo(100, 140); 
    }
    if (stage > 4) {
        ctx.moveTo(100, 90); 
        ctx.lineTo(70, 120); 
        ctx.moveTo(100, 90); 
        ctx.lineTo(130, 120); 
    }
    if (stage > 5) {
        ctx.moveTo(100, 140); 
        ctx.lineTo(80, 170); 
        ctx.moveTo(100, 140); 
        ctx.lineTo(120, 170); 
    }
    
    ctx.stroke();
}

function showHint() {
    if (!hintUsed && tries > 1 && display.includes('_')) {
        tries--;
        hintUsed = true;
        
        document.getElementById('hintText').textContent = `Oto podpowiedź: ${hint}`;
        
        const btn = document.getElementById('hintBtn');
        btn.textContent = 'Podpowiedź użyta';
        btn.disabled = true;
        
        drawHangman(6 - tries);
        updateUI();
        checkEnd();
    }
}

function checkGuess() {
    const input = document.getElementById('letterInput');
    const letter = input.value.toLowerCase().trim();
    input.value = '';

    if (!letter || used.has(letter) || tries <= 0 || !display.includes('_')) {
        input.focus();
        return;
    }

    used.add(letter);

    if (secret.includes(letter)) {
        for (let i = 0; i < secret.length; i++) {
            if (secret[i] === letter) {
                display[i] = letter;
            }
        }
    } else {
        tries--;
        drawHangman(6 - tries);
    }

    updateUI();
    checkEnd();
    input.focus();
}

function checkEnd() {
    const result = document.getElementById('result');
    
    if (!display.includes('_')) {
        result.textContent = 'GRATULACJE! WYGRAŁEŚ! 🎉';
        result.className = 'result win';
        endGame();
    } else if (tries <= 0) {
        result.textContent = 'KONIEC GRY! Hasło to: ' + secret.toUpperCase();
        result.className = 'result lose';
        endGame();
    }
}

function endGame() {
    document.getElementById('letterInput').disabled = true;
    document.getElementById('hintBtn').disabled = true;
}

startGame();