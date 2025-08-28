document.addEventListener('DOMContentLoaded', () => {
    // --- Elementos do DOM ---
    const petMoodEl = document.getElementById('pet-mood');
    const petImageEl = document.getElementById('pet-image');
    const petNameEl = document.getElementById('pet-name');

    const statusHungerEl = document.getElementById('status-hunger');
    const statusHappinessEl = document.getElementById('status-happiness');
    const statusEnergyEl = document.getElementById('status-energy');
    const statusCleanlinessEl = document.getElementById('status-cleanliness');
    const statusAgeEl = document.getElementById('status-age');
    const statusHealthEl = document.getElementById('status-health');
    const statusCoinsEl = document.getElementById('status-coins');

    const hungerBar = document.getElementById('hunger-bar');
    const happinessBar = document.getElementById('happiness-bar');
    const energyBar = document.getElementById('energy-bar');
    const cleanlinessBar = document.getElementById('cleanliness-bar');
    const healthBar = document.getElementById('health-bar');

    const actionFeedBtn = document.getElementById('action-feed');
    const actionPlayBtn = document.getElementById('action-play');
    const actionSleepBtn = document.getElementById('action-sleep');
    const actionCleanBtn = document.getElementById('action-clean');
    const actionUsePotionBtn = document.getElementById('action-use-potion');
    const actionVisitBtn = document.getElementById('action-visit');

    const saveGameBtn = document.getElementById('save-game-btn');
    const loadGameBtn = document.getElementById('load-game-btn');
    const resetGameBtn = document.getElementById('reset-game-btn');
    const shopBtn = document.getElementById('shop-btn');
    const achievementsBtn = document.getElementById('achievements-btn');
    const themeToggleBtn = document.getElementById('theme-toggle');

    const nameModal = document.getElementById('name-modal');
    const nameInput = document.getElementById('name-input');
    const submitNameBtn = document.getElementById('submit-name-btn');

    const shopModal = document.getElementById('shop-modal');
    const shopCoins = document.getElementById('shop-coins');
    const buyHealthPotionBtn = document.getElementById('buy-health-potion-btn');
    const buyEnergyPotionBtn = document.getElementById('buy-energy-potion-btn');
    const buyHappinessPotionBtn = document.getElementById('buy-happiness-potion-btn');
    const closeShopBtn = document.getElementById('close-shop-btn');

    const potionSelectModal = document.getElementById('potion-select-modal');
    const healthPotionCount = document.getElementById('health-potion-count');
    const energyPotionCount = document.getElementById('energy-potion-count');
    const happinessPotionCount = document.getElementById('happiness-potion-count');
    const useHealthPotionBtn = document.getElementById('use-health-potion-btn');
    const useEnergyPotionBtn = document.getElementById('use-energy-potion-btn');
    const useHappinessPotionBtn = document.getElementById('use-happiness-potion-btn');
    const closePotionSelectBtn = document.getElementById('close-potion-select-btn');

    const gameSelectModal = document.getElementById('game-select-modal');
    const playMemoryBtn = document.getElementById('play-memory-btn');
    const playTictactoeBtn = document.getElementById('play-tictactoe-btn');
    const playNumberGuessBtn = document.getElementById('play-number-guess-btn');
    const playReactionBtn = document.getElementById('play-reaction-btn');
    const playSequenceBtn = document.getElementById('play-sequence-btn');
    const closeGameSelectBtn = document.getElementById('close-game-select-btn');

    const achievementsModal = document.getElementById('achievements-modal');
    const achievementsList = document.getElementById('achievements-list');
    const closeAchievementsBtn = document.getElementById('close-achievements-btn');

    const memoryGameModal = document.getElementById('memory-game-modal');
    const memoryGameBoard = document.getElementById('memory-game-board');
    const memoryGameTimer = document.getElementById('memory-game-timer');
    const closeMemoryGameBtn = document.getElementById('close-memory-game-btn');

    const tictactoeGameModal = document.getElementById('tictactoe-game-modal');
    const tictactoeGameBoard = document.getElementById('tictactoe-game-board');
    const closeTictactoeGameBtn = document.getElementById('close-tictactoe-game-btn');

    const numberGuessModal = document.getElementById('number-guess-modal');
    const numberGuessAttempts = document.getElementById('number-guess-attempts');
    const numberGuessInput = document.getElementById('number-guess-input');
    const submitNumberGuessBtn = document.getElementById('submit-number-guess-btn');
    const closeNumberGuessBtn = document.getElementById('close-number-guess-btn');

    const reactionGameModal = document.getElementById('reaction-game-modal');
    const reactionGameBoard = document.getElementById('reaction-game-board');
    const reactionGameTimer = document.getElementById('reaction-game-timer');
    const reactionTarget = document.getElementById('reaction-target');
    const closeReactionGameBtn = document.getElementById('close-reaction-game-btn');

    const sequenceGameModal = document.getElementById('sequence-game-modal');
    const sequenceGameLevel = document.getElementById('sequence-game-level');
    const sequenceGameBoard = document.getElementById('sequence-game-board');
    const closeSequenceGameBtn = document.getElementById('close-sequence-game-btn');

    const notificationsList = document.getElementById('notifications-list');

    // --- Configurações do Jogo ---
    const GAME_INTERVAL_MS = 1000;
    const AGE_INTERVAL_SECONDS = 10;
    const MAX_STAT = 100;
    const MIN_STAT = 0;
    const LOW_STAT_THRESHOLD = 30;

    // --- Definições do Pet (Evolução e Aparência) ---
    const PET_STAGES = [
        { name: 'Ovo', emoji: '🥚', minAge: 0, maxAge: 1 },
        { name: 'Bebê Feliz', emoji: '🐣', minAge: 1, maxAge: 5, condition: () => tamagotchi.happiness > 80 },
        { name: 'Bebê Triste', emoji: '😢🐣', minAge: 1, maxAge: 5, condition: () => tamagotchi.happiness <= 80 },
        { name: 'Criança Feliz', emoji: '🐥', minAge: 5, maxAge: 15, condition: () => tamagotchi.happiness > 80 },
        { name: 'Criança Triste', emoji: '😢🐥', minAge: 5, maxAge: 15, condition: () => tamagotchi.happiness <= 80 },
        { name: 'Adolescente Feliz', emoji: '🐤', minAge: 15, maxAge: 30, condition: () => tamagotchi.happiness > 80 },
        { name: 'Adolescente Triste', emoji: '😢🐤', minAge: 15, maxAge: 30, condition: () => tamagotchi.happiness <= 80 },
        { name: 'Adulto Feliz', emoji: '🐔', minAge: 30, maxAge: Infinity, condition: () => tamagotchi.happiness > 80 },
        { name: 'Adulto Triste', emoji: '😢🐔', minAge: 30, maxAge: Infinity, condition: () => tamagotchi.happiness <= 80 }
    ];

    // --- Definições dos Humores ---
    const MOOD_EMOJIS = {
        dead: '💀',
        sleeping: '💤',
        sick: '🤢',
        veryHappy: '🤩',
        happy: '😊',
        neutral: '😐',
        sad: '😟',
        verySad: '😭'
    };

    // --- Conquistas ---
    const ACHIEVEMENTS = [
        { id: 'survivor', name: 'Sobrevivente', description: 'Sobreviva por 10 dias', condition: () => tamagotchi.ageDays >= 10 },
        { id: 'playful', name: 'Brincalhão', description: 'Brinque 50 vezes', condition: () => tamagotchi.playCount >= 50 },
        { id: 'wealthy', name: 'Rico', description: 'Coletar 100 moedas', condition: () => tamagotchi.coins >= 100 }
    ];

    // --- Classe Tamagotchi ---
    class Tamagotchi {
        constructor() {
            this.name = 'Ovo';
            this.hunger = MAX_STAT;
            this.happiness = MAX_STAT;
            this.energy = MAX_STAT;
            this.cleanliness = MAX_STAT;
            this.health = MAX_STAT;
            this.ageDays = 0;
            this.coins = 0;
            this.inventory = { healthPotion: 0, energyPotion: 0, happinessPotion: 0 };
            this.achievements = [];
            this.lastUpdateTime = Date.now();
            this.isSleeping = false;
            this.isSick = false;
            this.isAlive = true;
            this.playCount = 0;
        }

        clampStat(stat) {
            return Math.max(MIN_STAT, Math.min(MAX_STAT, stat));
        }

        feed() {
            if (this.energy < 10) return { success: false, message: 'Seu Tamagotchi está muito cansado para comer.' };
            this.hunger = this.clampStat(this.hunger + 20);
            this.happiness = this.clampStat(this.happiness + 5);
            this.energy = this.clampStat(this.energy - 10);
            return { success: true, message: 'Você alimentou seu Tamagotchi!' };
        }

        play() {
            if (this.energy < 10) return { success: false, message: 'Seu Tamagotchi está muito cansado para brincar.' };
            this.happiness = this.clampStat(this.happiness + 25);
            this.energy = this.clampStat(this.energy - 10);
            this.playCount++;
            return { success: true, message: 'Você brincou com seu Tamagotchi!' };
        }

        sleep() {
            if (this.energy === MAX_STAT) return { success: false, message: 'Seu Tamagotchi não está com sono.' };
            this.isSleeping = true;
            return { success: true, message: 'Seu Tamagotchi foi dormir.' };
        }

        clean() {
            if (this.energy < 10) return { success: false, message: 'Seu Tamagotchi está muito cansado para ser limpo.' };
            if (this.cleanliness === MAX_STAT) return { success: false, message: 'Seu Tamagotchi já está limpo.' };
            this.cleanliness = MAX_STAT;
            this.happiness = this.clampStat(this.happiness + 10);
            this.energy = this.clampStat(this.energy - 5);
            return { success: true, message: 'Você limpou seu Tamagotchi!' };
        }

        usePotion(type) {
            if (this.inventory[type] === 0) return { success: false, message: `Sem poções de ${type === 'healthPotion' ? 'saúde' : type === 'energyPotion' ? 'energia' : 'felicidade'} no inventário!` };
            this.inventory[type]--;
            if (type === 'healthPotion') {
                if (!this.isSick && this.health === MAX_STAT) return { success: false, message: 'Seu Tamagotchi não está doente e a saúde está cheia.' };
                this.isSick = false;
                this.health = this.clampStat(this.health + 30);
                return { success: true, message: 'Você usou uma Poção de Saúde! Seu Tamagotchi foi curado.' };
            } else if (type === 'energyPotion') {
                if (this.energy === MAX_STAT) return { success: false, message: 'A energia do seu Tamagotchi já está cheia.' };
                this.energy = this.clampStat(this.energy + 30);
                return { success: true, message: 'Você usou uma Poção de Energia!' };
            } else if (type === 'happinessPotion') {
                if (this.happiness === MAX_STAT) return { success: false, message: 'A felicidade do seu Tamagotchi já está cheia.' };
                this.happiness = this.clampStat(this.happiness + 30);
                return { success: true, message: 'Você usou uma Poção de Felicidade!' };
            }
        }

        visitFriend() {
            if (this.energy < 10) return { success: false, message: 'Seu Tamagotchi está muito cansado para visitar.' };
            this.happiness = this.clampStat(this.happiness + 15);
            this.energy = this.clampStat(this.energy - 5);
            return { success: true, message: 'Seu Tamagotchi visitou um amigo e está mais feliz!' };
        }
    }

    let tamagotchi = new Tamagotchi();
    let gameIntervalId = null;
    let ageCounter = 0;
    let minigameState = null;

    // --- Funções Auxiliares ---
    function showMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = 'notification';
        messageEl.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
        notificationsList.appendChild(messageEl);
        notificationsList.scrollTop = notificationsList.scrollHeight;
    }

    function showNameModal() {
        nameModal.style.display = 'flex';
        nameInput.focus();
    }

    function hideNameModal() {
        nameModal.style.display = 'none';
    }

    function showShopModal() {
        shopCoins.textContent = tamagotchi.coins;
        shopModal.style.display = 'flex';
    }

    function hideShopModal() {
        shopModal.style.display = 'none';
    }

    function showPotionSelectModal() {
        healthPotionCount.textContent = tamagotchi.inventory.healthPotion;
        energyPotionCount.textContent = tamagotchi.inventory.energyPotion;
        happinessPotionCount.textContent = tamagotchi.inventory.happinessPotion;
        potionSelectModal.style.display = 'flex';
    }

    function hidePotionSelectModal() {
        potionSelectModal.style.display = 'none';
    }

    function showGameSelectModal() {
        gameSelectModal.style.display = 'flex';
    }

    function hideGameSelectModal() {
        gameSelectModal.style.display = 'none';
    }

    function showAchievementsModal() {
        achievementsList.innerHTML = '';
        ACHIEVEMENTS.forEach(ach => {
            const li = document.createElement('li');
            li.textContent = tamagotchi.achievements.includes(ach.id) ? ach.description : '???';
            achievementsList.appendChild(li);
        });
        achievementsModal.style.display = 'flex';
    }

    function hideAchievementsModal() {
        achievementsModal.style.display = 'none';
    }

    function updateDisplay() {
        petNameEl.textContent = tamagotchi.name;
        petImageEl.textContent = getPetEmoji();
        petMoodEl.textContent = getPetMoodEmoji();

        statusHungerEl.textContent = `${tamagotchi.hunger}%`;
        statusHappinessEl.textContent = `${tamagotchi.happiness}%`;
        statusEnergyEl.textContent = `${tamagotchi.energy}%`;
        statusCleanlinessEl.textContent = `${tamagotchi.cleanliness}%`;
        statusAgeEl.textContent = `${tamagotchi.ageDays} dias`;
        statusHealthEl.textContent = `${tamagotchi.health}%`;
        statusCoinsEl.textContent = tamagotchi.coins;

        hungerBar.style.width = `${tamagotchi.hunger}%`;
        happinessBar.style.width = `${tamagotchi.happiness}%`;
        energyBar.style.width = `${tamagotchi.energy}%`;
        cleanlinessBar.style.width = `${tamagotchi.cleanliness}%`;
        healthBar.style.width = `${tamagotchi.health}%`;

        hungerBar.classList.toggle('low', tamagotchi.hunger < LOW_STAT_THRESHOLD);
        happinessBar.classList.toggle('low', tamagotchi.happiness < LOW_STAT_THRESHOLD);
        energyBar.classList.toggle('low', tamagotchi.energy < LOW_STAT_THRESHOLD);
        cleanlinessBar.classList.toggle('low', tamagotchi.cleanliness < LOW_STAT_THRESHOLD);
        healthBar.classList.toggle('low', tamagotchi.health < LOW_STAT_THRESHOLD);

        actionSleepBtn.disabled = tamagotchi.isSleeping;
        actionFeedBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionPlayBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionCleanBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionUsePotionBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
        actionVisitBtn.disabled = !tamagotchi.isAlive || tamagotchi.isSleeping;
    }

    function getPetEmoji() {
        if (!tamagotchi.isAlive) return '👻';
        if (tamagotchi.isSleeping) return '😴';

        const eligibleStages = PET_STAGES.filter(stage =>
            tamagotchi.ageDays >= stage.minAge &&
            tamagotchi.ageDays < stage.maxAge &&
            (!stage.condition || stage.condition())
        );
        return eligibleStages.length > 0 ? eligibleStages[0].emoji : PET_STAGES[0].emoji;
    }

    function getPetMoodEmoji() {
        if (!tamagotchi.isAlive) return MOOD_EMOJIS.dead;
        if (tamagotchi.isSleeping) return MOOD_EMOJIS.sleeping;
        if (tamagotchi.isSick) return MOOD_EMOJIS.sick;

        const avgHappiness = (tamagotchi.hunger + tamagotchi.happiness + tamagotchi.energy + tamagotchi.cleanliness) / 4;

        if (avgHappiness > 80) return MOOD_EMOJIS.veryHappy;
        if (avgHappiness > 60) return MOOD_EMOJIS.happy;
        if (avgHappiness > 40) return MOOD_EMOJIS.neutral;
        if (avgHappiness > 20) return MOOD_EMOJIS.sad;
        return MOOD_EMOJIS.verySad;
    }

    function performAction(actionType) {
        if (!tamagotchi.isAlive) {
            showMessage('Seu Tamagotchi não está mais vivo.');
            return;
        }
        if (tamagotchi.isSleeping) {
            showMessage('Seu Tamagotchi está dormindo.');
            return;
        }

        let result;
        switch (actionType) {
            case 'feed':
                result = tamagotchi.feed();
                break;
            case 'play':
                showGameSelectModal();
                return;
            case 'sleep':
                result = tamagotchi.sleep();
                if (result.success) {
                    petImageEl.style.transform = 'scale(0.8)';
                }
                break;
            case 'clean':
                result = tamagotchi.clean();
                break;
            case 'use-potion':
                showPotionSelectModal();
                return;
            case 'visit':
                result = tamagotchi.visitFriend();
                break;
        }
        if (result) {
            showMessage(result.message);
            if (result.success) {
                tamagotchi.coins += 5; // Recompensa por ação bem-sucedida
                updateDisplay();
                saveGame();
            }
        }
    }

    function randomEvent() {
        if (Math.random() < 0.01) {
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 10);
            tamagotchi.coins += 5;
            showMessage('Seu Tamagotchi encontrou algo brilhante e está feliz!');
        } else if (Math.random() < 0.005) {
            tamagotchi.health = tamagotchi.clampStat(tamagotchi.health - 10);
            showMessage('Seu Tamagotchi comeu algo ruim e perdeu saúde!');
        }
    }

    function checkDayNightCycle() {
        const hour = new Date().getHours();
        const isNight = hour >= 18 || hour < 6;
        if (isNight && tamagotchi.energy < 50 && !tamagotchi.isSleeping) {
            performAction('sleep');
        }
        document.body.classList.toggle('night', isNight);
    }

    function checkAchievements() {
        ACHIEVEMENTS.forEach(ach => {
            if (!tamagotchi.achievements.includes(ach.id) && ach.condition()) {
                tamagotchi.achievements.push(ach.id);
                showMessage(`Conquista desbloqueada: ${ach.name}!`);
            }
        });
    }

    function startMinigame(game) {
        if (tamagotchi.energy < 10) {
            showMessage('Seu Tamagotchi está muito cansado para brincar.');
            return { success: false };
        }
        tamagotchi.playCount++;
        hideGameSelectModal();
        switch (game) {
            case 'memory':
                return startMemoryGame();
            case 'tictactoe':
                return startTictactoeGame();
            case 'numberGuess':
                return startNumberGuessGame();
            case 'reaction':
                return startReactionGame();
            case 'sequence':
                return startSequenceGame();
        }
    }

    function startMemoryGame() {
        memoryGameModal.style.display = 'flex';
        minigameState = {
            cards: ['🍎', '🍎', '🍊', '🍊', '🍇', '🍇', '🍉', '🍉'].sort(() => Math.random() - 0.5),
            flipped: [],
            matched: [],
            timer: 30
        };
        memoryGameBoard.innerHTML = '';
        minigameState.cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'minigame-card';
            cardEl.dataset.index = index;
            cardEl.addEventListener('click', () => handleMemoryCardClick(index));
            memoryGameBoard.appendChild(cardEl);
        });
        memoryGameTimer.textContent = minigameState.timer;
        const timerId = setInterval(() => {
            minigameState.timer--;
            memoryGameTimer.textContent = minigameState.timer;
            if (minigameState.timer <= 0 || minigameState.matched.length === minigameState.cards.length) {
                clearInterval(timerId);
                const won = minigameState.matched.length === minigameState.cards.length;
                tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + (won ? 30 : 10));
                tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
                tamagotchi.coins += won ? 20 : 5;
                showMessage(won ? 'Você venceu o jogo de memória!' : 'Tempo esgotado, mas seu Tamagotchi se divertiu!');
                memoryGameModal.style.display = 'none';
                updateDisplay();
                saveGame();
            }
        }, 1000);
        return { success: true };
    }

    function handleMemoryCardClick(index) {
        if (minigameState.flipped.length < 2 && !minigameState.flipped.includes(index) && !minigameState.matched.includes(index)) {
            minigameState.flipped.push(index);
            const cardEl = memoryGameBoard.children[index];
            cardEl.textContent = minigameState.cards[index];
            cardEl.classList.add('flipped');
            if (minigameState.flipped.length === 2) {
                const [first, second] = minigameState.flipped;
                if (minigameState.cards[first] === minigameState.cards[second]) {
                    minigameState.matched.push(first, second);
                    minigameState.flipped = [];
                } else {
                    setTimeout(() => {
                        memoryGameBoard.children[first].textContent = '';
                        memoryGameBoard.children[second].textContent = '';
                        memoryGameBoard.children[first].classList.remove('flipped');
                        memoryGameBoard.children[second].classList.remove('flipped');
                        minigameState.flipped = [];
                    }, 1000);
                }
            }
        }
    }

    function startTictactoeGame() {
        tictactoeGameModal.style.display = 'flex';
        minigameState = {
            board: ['', '', '', '', '', '', '', '', ''],
            playerTurn: true,
            gameOver: false
        };
        tictactoeGameBoard.innerHTML = '';
        for (let i = 0; i < 9; i++) {
            const cell = document.createElement('div');
            cell.className = 'tictactoe-cell';
            cell.dataset.index = i;
            cell.addEventListener('click', () => handleTictactoeClick(i));
            tictactoeGameBoard.appendChild(cell);
        };
        tictactoeGameModal.querySelector('p').textContent = 'Sua vez (X)';
        return { success: true };
    }

    function handleTictactoeClick(index) {
        if (minigameState.gameOver || minigameState.board[index] !== '' || !minigameState.playerTurn) return;
        minigameState.board[index] = 'X';
        minigameState.playerTurn = false;
        tictactoeGameBoard.children[index].textContent = 'X';
        tictactoeGameModal.querySelector('p').textContent = 'Vez do computador (O)';
        if (checkTictactoeWin('X')) {
            minigameState.gameOver = true;
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 30);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 20;
            showMessage('Você venceu o jogo da velha!');
            tictactoeGameModal.style.display = 'none';
            updateDisplay();
            saveGame();
        } else if (minigameState.board.every(cell => cell !== '')) {
            minigameState.gameOver = true;
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 10);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 5;
            showMessage('Empate no jogo da velha!');
            tictactoeGameModal.style.display = 'none';
            updateDisplay();
            saveGame();
        } else {
            setTimeout(computerTictactoeMove, 500);
        }
    }

    function computerTictactoeMove() {
        const available = minigameState.board.map((cell, i) => cell === '' ? i : null).filter(i => i !== null);
        if (available.length === 0) return;
        const index = available[Math.floor(Math.random() * available.length)];
        minigameState.board[index] = 'O';
        tictactoeGameBoard.children[index].textContent = 'O';
        minigameState.playerTurn = true;
        tictactoeGameModal.querySelector('p').textContent = 'Sua vez (X)';
        if (checkTictactoeWin('O')) {
            minigameState.gameOver = true;
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 10);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 5;
            showMessage('O computador venceu o jogo da velha!');
            tictactoeGameModal.style.display = 'none';
            updateDisplay();
            saveGame();
        } else if (minigameState.board.every(cell => cell !== '')) {
            minigameState.gameOver = true;
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 10);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 5;
            showMessage('Empate no jogo da velha!');
            tictactoeGameModal.style.display = 'none';
            updateDisplay();
            saveGame();
        }
    }

    function checkTictactoeWin(player) {
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
            [0, 4, 8], [2, 4, 6] // Diagonais
        ];
        return winConditions.some(condition =>
            condition.every(index => minigameState.board[index] === player)
        );
    }

    function startNumberGuessGame() {
        numberGuessModal.style.display = 'flex';
        minigameState = {
            targetNumber: Math.floor(Math.random() * 10) + 1,
            attempts: 3
        };
        numberGuessAttempts.textContent = minigameState.attempts;
        numberGuessInput.value = '';
        numberGuessInput.focus();
        return { success: true };
    }

    function handleNumberGuess() {
        const guess = parseInt(numberGuessInput.value);
        if (isNaN(guess) || guess < 1 || guess > 10) {
            showMessage('Por favor, insira um número entre 1 e 10.');
            return;
        }
        minigameState.attempts--;
        numberGuessAttempts.textContent = minigameState.attempts;
        if (guess === minigameState.targetNumber) {
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 30);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 20;
            showMessage('Parabéns! Você adivinhou o número!');
            numberGuessModal.style.display = 'none';
            updateDisplay();
            saveGame();
        } else if (minigameState.attempts === 0) {
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 10);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 5;
            showMessage(`Fim do jogo! O número era ${minigameState.targetNumber}.`);
            numberGuessModal.style.display = 'none';
            updateDisplay();
            saveGame();
        } else {
            const hint = guess < minigameState.targetNumber ? 'maior' : 'menor';
            showMessage(`Errado! Tente um número ${hint}.`);
        }
        numberGuessInput.value = '';
        numberGuessInput.focus();
    }

    function startReactionGame() {
        reactionGameModal.style.display = 'flex';
        minigameState = {
            timer: 2,
            clicks: 0,
            maxClicks: 5
        };
        reactionGameTimer.textContent = minigameState.timer;
        moveReactionTarget();
        const timerId = setInterval(() => {
            minigameState.timer -= 0.1;
            reactionGameTimer.textContent = minigameState.timer.toFixed(1);
            if (minigameState.timer <= 0 || minigameState.clicks >= minigameState.maxClicks) {
                clearInterval(timerId);
                const won = minigameState.clicks >= minigameState.maxClicks;
                tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + (won ? 30 : 10));
                tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
                tamagotchi.coins += won ? 20 : 5;
                showMessage(won ? 'Você venceu o jogo de reação!' : 'Tempo esgotado, mas seu Tamagotchi se divertiu!');
                reactionGameModal.style.display = 'none';
                updateDisplay();
                saveGame();
            }
        }, 100);
        return { success: true };
    }

    function moveReactionTarget() {
        if (minigameState.clicks < minigameState.maxClicks) {
            const boardWidth = reactionGameBoard.offsetWidth - 30;
            const boardHeight = reactionGameBoard.offsetHeight - 30;
            const x = Math.random() * boardWidth;
            const y = Math.random() * boardHeight;
            reactionTarget.style.left = `${x}px`;
            reactionTarget.style.top = `${y}px`;
            minigameState.timer = 2;
            reactionGameTimer.textContent = minigameState.timer.toFixed(1);
        }
    }

    function handleReactionClick() {
        minigameState.clicks++;
        if (minigameState.clicks < minigameState.maxClicks) {
            moveReactionTarget();
        }
    }

    function startSequenceGame() {
        sequenceGameModal.style.display = 'flex';
        minigameState = {
            sequence: [],
            playerSequence: [],
            level: 1,
            showingSequence: false
        };
        sequenceGameLevel.textContent = minigameState.level;
        generateSequence();
        showSequence();
        return { success: true };
    }

    function generateSequence() {
        const colors = ['red', 'green', 'blue', 'yellow'];
        minigameState.sequence.push(colors[Math.floor(Math.random() * colors.length)]);
    }

    function showSequence() {
        minigameState.showingSequence = true;
        let index = 0;
        const intervalId = setInterval(() => {
            if (index >= minigameState.sequence.length) {
                clearInterval(intervalId);
                minigameState.showingSequence = false;
                minigameState.playerSequence = [];
                return;
            }
            const color = minigameState.sequence[index];
            const button = sequenceGameBoard.querySelector(`[data-color="${color}"]`);
            button.classList.add('active');
            setTimeout(() => {
                button.classList.remove('active');
            }, 500);
            index++;
        }, 1000);
    }

    function handleSequenceClick(color) {
        if (minigameState.showingSequence) return;
        minigameState.playerSequence.push(color);
        const index = minigameState.playerSequence.length - 1;
        if (minigameState.playerSequence[index] !== minigameState.sequence[index]) {
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 10);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
            tamagotchi.coins += 5;
            showMessage(`Fim do jogo! Você chegou ao nível ${minigameState.level}.`);
            sequenceGameModal.style.display = 'none';
            updateDisplay();
            saveGame();
        } else if (minigameState.playerSequence.length === minigameState.sequence.length) {
            minigameState.level++;
            sequenceGameLevel.textContent = minigameState.level;
            if (minigameState.level > 5) {
                tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 30);
                tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 10);
                tamagotchi.coins += 20;
                showMessage('Você venceu o jogo de sequência!');
                sequenceGameModal.style.display = 'none';
                updateDisplay();
                saveGame();
            } else {
                generateSequence();
                showSequence();
            }
        }
    }

    function gameLoop() {
        if (!tamagotchi.isAlive) {
            clearInterval(gameIntervalId);
            gameIntervalId = null;
            return;
        }

        ageCounter++;
        if (ageCounter >= AGE_INTERVAL_SECONDS) {
            tamagotchi.ageDays++;
            ageCounter = 0;
            const currentStage = PET_STAGES.find(stage =>
                tamagotchi.ageDays >= stage.minAge &&
                tamagotchi.ageDays < stage.maxAge &&
                (!stage.condition || stage.condition())
            );
            if (currentStage && tamagotchi.name !== 'Ovo' && tamagotchi.name !== currentStage.name) {
                showMessage(`Seu Tamagotchi evoluiu para a fase ${currentStage.name}!`);
            }
        }

        if (!tamagotchi.isSleeping) {
            tamagotchi.hunger = tamagotchi.clampStat(tamagotchi.hunger - 1);
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness - 0.5);
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy - 1);
            tamagotchi.cleanliness = tamagotchi.clampStat(tamagotchi.cleanliness - 0.5);
        } else {
            tamagotchi.energy = tamagotchi.clampStat(tamagotchi.energy + 5);
            tamagotchi.happiness = tamagotchi.clampStat(tamagotchi.happiness + 2);
            tamagotchi.health = tamagotchi.clampStat(tamagotchi.health + 1);

            if (tamagotchi.energy >= MAX_STAT) {
                tamagotchi.isSleeping = false;
                petImageEl.style.transform = 'scale(1)';
                showMessage('Seu Tamagotchi acordou!');
            }
        }

        let healthPenalty = 0;
        if (tamagotchi.hunger < LOW_STAT_THRESHOLD) healthPenalty += 5;
        if (tamagotchi.happiness < LOW_STAT_THRESHOLD) healthPenalty += 3;
        if (tamagotchi.energy < LOW_STAT_THRESHOLD) healthPenalty += 2;
        if (tamagotchi.cleanliness < LOW_STAT_THRESHOLD) healthPenalty += 4;

        tamagotchi.health = tamagotchi.clampStat(tamagotchi.health - healthPenalty);

        if (!tamagotchi.isSick && tamagotchi.health < LOW_STAT_THRESHOLD && Math.random() < 0.05) {
            tamagotchi.isSick = true;
            showMessage('Seu Tamagotchi ficou doente! Cuide bem dele.');
        } else if (tamagotchi.isSick && tamagotchi.health >= LOW_STAT_THRESHOLD + 20) {
            tamagotchi.isSick = false;
            showMessage('Seu Tamagotchi se recuperou da doença!');
        }

        if (tamagotchi.health <= MIN_STAT) {
            tamagotchi.isAlive = false;
            showMessage('Seu Tamagotchi faleceu... 😢');
            clearInterval(gameIntervalId);
            gameIntervalId = null;
            updateDisplay();
            saveGame();
            return;
        }

        randomEvent();
        checkDayNightCycle();
        checkAchievements();
        updateDisplay();
        saveGame();
    }

    function saveGame() {
        try {
            localStorage.setItem('tamagotchiSave', JSON.stringify(tamagotchi));
        } catch (e) {
            showMessage('Erro ao salvar o jogo.');
        }
    }

    function loadGame() {
        try {
            const savedState = localStorage.getItem('tamagotchiSave');
            if (savedState) {
                const loadedTamagotchi = JSON.parse(savedState);
                Object.assign(tamagotchi, loadedTamagotchi);
                tamagotchi.lastUpdateTime = Date.now();
                if (tamagotchi.isSleeping) {
                    petImageEl.style.transform = 'scale(0.8)';
                } else {
                    petImageEl.style.transform = 'scale(1)';
                }
                showMessage('Jogo carregado com sucesso!');
                updateDisplay();
                startGameLoop();
            } else {
                showMessage('Nenhum jogo salvo encontrado.');
                if (tamagotchi.ageDays >= 1) showNameModal();
            }
        } catch (e) {
            showMessage('Erro ao carregar o jogo. Iniciando novo jogo.');
            resetGame();
        }
    }

    function resetGame() {
        if (confirm('Tem certeza que deseja reiniciar o jogo? Todo o progresso será perdido!')) {
            clearInterval(gameIntervalId);
            gameIntervalId = null;
            tamagotchi = new Tamagotchi();
            ageCounter = 0;
            localStorage.removeItem('tamagotchiSave');
            petImageEl.style.transform = 'scale(1)';
            showMessage('Jogo reiniciado!');
            updateDisplay();
            startGameLoop();
            showNameModal();
        }
    }

    function startGameLoop() {
        if (gameIntervalId) {
            clearInterval(gameIntervalId);
        }
        gameIntervalId = setInterval(gameLoop, GAME_INTERVAL_MS);
    }

    function buyItem(item, cost) {
        if (tamagotchi.coins >= cost) {
            tamagotchi.coins -= cost;
            tamagotchi.inventory[item]++;
            showMessage(`Você comprou uma Poção de ${item === 'healthPotion' ? 'Saúde' : item === 'energyPotion' ? 'Energia' : 'Felicidade'}!`);
            updateDisplay();
            saveGame();
        } else {
            showMessage('Moedas insuficientes!');
        }
    }

    // --- Event Listeners ---
    actionFeedBtn.addEventListener('click', () => performAction('feed'));
    actionPlayBtn.addEventListener('click', () => performAction('play'));
    actionSleepBtn.addEventListener('click', () => performAction('sleep'));
    actionCleanBtn.addEventListener('click', () => performAction('clean'));
    actionUsePotionBtn.addEventListener('click', () => performAction('use-potion'));
    actionVisitBtn.addEventListener('click', () => performAction('visit'));

    saveGameBtn.addEventListener('click', saveGame);
    loadGameBtn.addEventListener('click', loadGame);
    resetGameBtn.addEventListener('click', resetGame);
    shopBtn.addEventListener('click', showShopModal);
    achievementsBtn.addEventListener('click', showAchievementsModal);
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
    });

    submitNameBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            tamagotchi.name = name;
            hideNameModal();
            updateDisplay();
            saveGame();
        } else {
            showMessage('Por favor, insira um nome válido.');
        }
    });

    buyHealthPotionBtn.addEventListener('click', () => buyItem('healthPotion', 20));
    buyEnergyPotionBtn.addEventListener('click', () => buyItem('energyPotion', 20));
    buyHappinessPotionBtn.addEventListener('click', () => buyItem('happinessPotion', 20));
    closeShopBtn.addEventListener('click', hideShopModal);

    useHealthPotionBtn.addEventListener('click', () => {
        const result = tamagotchi.usePotion('healthPotion');
        showMessage(result.message);
        if (result.success) {
            hidePotionSelectModal();
            updateDisplay();
            saveGame();
        }
    });
    useEnergyPotionBtn.addEventListener('click', () => {
        const result = tamagotchi.usePotion('energyPotion');
        showMessage(result.message);
        if (result.success) {
            hidePotionSelectModal();
            updateDisplay();
            saveGame();
        }
    });
    useHappinessPotionBtn.addEventListener('click', () => {
        const result = tamagotchi.usePotion('happinessPotion');
        showMessage(result.message);
        if (result.success) {
            hidePotionSelectModal();
            updateDisplay();
            saveGame();
        }
    });
    closePotionSelectBtn.addEventListener('click', hidePotionSelectModal);

    playMemoryBtn.addEventListener('click', () => startMinigame('memory'));
    playTictactoeBtn.addEventListener('click', () => startMinigame('tictactoe'));
    playNumberGuessBtn.addEventListener('click', () => startMinigame('numberGuess'));
    playReactionBtn.addEventListener('click', () => startMinigame('reaction'));
    playSequenceBtn.addEventListener('click', () => startMinigame('sequence'));
    closeGameSelectBtn.addEventListener('click', hideGameSelectModal);

    closeAchievementsBtn.addEventListener('click', hideAchievementsModal);
    closeMemoryGameBtn.addEventListener('click', () => {
        memoryGameModal.style.display = 'none';
    });
    closeTictactoeGameBtn.addEventListener('click', () => {
        tictactoeGameModal.style.display = 'none';
    });
    submitNumberGuessBtn.addEventListener('click', handleNumberGuess);
    closeNumberGuessBtn.addEventListener('click', () => {
        numberGuessModal.style.display = 'none';
    });
    reactionTarget.addEventListener('click', handleReactionClick);
    closeReactionGameBtn.addEventListener('click', () => {
        reactionGameModal.style.display = 'none';
    });
    sequenceGameBoard.querySelectorAll('.sequence-button').forEach(button => {
        button.addEventListener('click', () => handleSequenceClick(button.dataset.color));
    });
    closeSequenceGameBtn.addEventListener('click', () => {
        sequenceGameModal.style.display = 'none';
    });

    // Pausar jogo quando a aba está inativa
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearInterval(gameIntervalId);
            gameIntervalId = null;
        } else if (tamagotchi.isAlive) {
            startGameLoop();
        }
    });

    // --- Inicialização ---
    loadGame();
    if (!gameIntervalId) {
        updateDisplay();
        startGameLoop();
        if (tamagotchi.ageDays >= 1 && tamagotchi.name === 'Ovo') showNameModal();
    }
});