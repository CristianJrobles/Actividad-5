const questions = [
    {
        icon: '🫀',
        question: '¿Qué sistema se encarga de bombear la sangre por todo el cuerpo?',
        options: ['Sistema Respiratorio', 'Sistema Cardiovascular', 'Sistema Digestivo', 'Sistema Nervioso'],
        correct: 1,
        explanation: 'El sistema cardiovascular incluye el corazón y los vasos sanguíneos que llevan sangre a todo el cuerpo.'
    },
    {
        icon: '🫁',
        question: '¿Cuál es el órgano principal del sistema respiratorio?',
        options: ['El estómago', 'Los pulmones', 'El corazón', 'El cerebro'],
        correct: 1,
        explanation: 'Los pulmones son los órganos donde intercambiamos oxígeno y dióxido de carbono.'
    },
    {
        icon: '🧠',
        question: '¿Qué sistema controla todos los movimientos y pensamientos de nuestro cuerpo?',
        options: ['Sistema Nervioso', 'Sistema Muscular', 'Sistema Óseo', 'Sistema Circulatorio'],
        correct: 0,
        explanation: 'El sistema nervioso incluye el cerebro, la médula espinal y los nervios que envían mensajes por todo el cuerpo.'
    },
    {
        icon: '🦴',
        question: '¿Cuántos huesos tiene aproximadamente el cuerpo humano adulto?',
        options: ['150 huesos', '206 huesos', '300 huesos', '100 huesos'],
        correct: 1,
        explanation: 'El cuerpo adulto tiene 206 huesos que forman el sistema óseo o esqueleto.'
    },
    {
        icon: '💪',
        question: '¿Qué sistema permite que nuestro cuerpo se mueva?',
        options: ['Sistema Digestivo', 'Sistema Muscular', 'Sistema Respiratorio', 'Sistema Nervioso'],
        correct: 1,
        explanation: 'El sistema muscular tiene más de 600 músculos que trabajan junto con los huesos para producir movimiento.'
    },
    {
        icon: '🫀',
        question: '¿Cuál es el órgano que bombea la sangre?',
        options: ['Los pulmones', 'El cerebro', 'El corazón', 'El estómago'],
        correct: 2,
        explanation: 'El corazón late aproximadamente 100,000 veces al día bombeando sangre a todo el cuerpo.'
    },
    {
        icon: '🫁',
        question: '¿Qué gas respiramos del aire que necesitamos para vivir?',
        options: ['Dióxido de carbono', 'Nitrógeno', 'Oxígeno', 'Hidrógeno'],
        correct: 2,
        explanation: 'Respiramos oxígeno del aire, que nuestro cuerpo necesita para producir energía.'
    },
    {
        icon: '🧠',
        question: '¿Qué parte del sistema nervioso controla el pensamiento y la memoria?',
        options: ['El cerebro', 'La médula espinal', 'Los nervios', 'El corazón'],
        correct: 0,
        explanation: 'El cerebro es el centro de control que procesa información, almacena recuerdos y controla el pensamiento.'
    },
    {
        icon: '🦴',
        question: '¿Qué protege el cráneo?',
        options: ['Los pulmones', 'El corazón', 'El cerebro', 'El estómago'],
        correct: 2,
        explanation: 'El cráneo es un conjunto de huesos que protege nuestro cerebro de golpes y lesiones.'
    },
    {
        icon: '💪',
        question: '¿Qué necesitan los músculos para funcionar correctamente?',
        options: ['Solo agua', 'Oxígeno y nutrientes', 'Solo aire', 'Solo sueño'],
        correct: 1,
        explanation: 'Los músculos necesitan oxígeno (del aire que respiramos) y nutrientes (de los alimentos) para tener energía y funcionar.'
    }
];

let currentQuestion = 0;
let score = 0;
let correctCount = 0;

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('systemIcon').textContent = q.icon;
    document.getElementById('questionText').textContent = q.question;
    document.getElementById('current').textContent = currentQuestion + 1;
    document.getElementById('total').textContent = questions.length;
    
    const optionsGrid = document.getElementById('optionsGrid');
    optionsGrid.innerHTML = '';
    
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index);
        optionsGrid.appendChild(btn);
    });

    document.getElementById('feedback').classList.remove('show', 'correct', 'incorrect');
    document.getElementById('nextBtn').classList.remove('show');
    
    updateProgress();
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback');
    
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === q.correct) {
            btn.classList.add('correct');
        }
        if (index === selected && selected !== q.correct) {
            btn.classList.add('incorrect');
        }
    });

    if (selected === q.correct) {
        score += 10;
        correctCount++;
        feedback.textContent = '✅ ' + q.explanation;
        feedback.classList.add('correct');
    } else {
        feedback.textContent = '❌ Incorrecto. ' + q.explanation;
        feedback.classList.add('incorrect');
    }

    feedback.classList.add('show');
    document.getElementById('score').textContent = score;
    document.getElementById('nextBtn').classList.add('show');
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showFinalScreen();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = progress + '%';
    progressFill.textContent = Math.round(progress) + '%';
}

function showFinalScreen() {
    document.getElementById('questionArea').style.display = 'none';
    document.getElementById('finalScreen').classList.add('show');
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctAnswers').textContent = correctCount;
}

function restartGame() {
    currentQuestion = 0;
    score = 0;
    correctCount = 0;
    document.getElementById('score').textContent = 0;
    document.getElementById('questionArea').style.display = 'block';
    document.getElementById('finalScreen').classList.remove('show');
    loadQuestion();
}

loadQuestion();