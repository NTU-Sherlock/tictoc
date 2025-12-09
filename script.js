// 遊戲狀態
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, tie: 0 };
let isVsComputer = false;

// DOM 元素
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreTie = document.getElementById('scoreTie');
const pvpBtn = document.getElementById('pvpBtn');
const pvcBtn = document.getElementById('pvcBtn');

// 獲勝組合
const winningConditions = [
    [0, 1, 2], // 橫排
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], // 直排
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], // 對角線
    [2, 4, 6]
];

// 處理格子點擊
function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    // 如果格子已被佔用或遊戲結束，不做任何事
    if (board[index] !== '' || !gameActive) {
        return;
    }

    // 如果是電腦對戰模式且輪到電腦，不讓玩家點擊
    if (isVsComputer && currentPlayer === 'O') {
        return;
    }

    // 更新遊戲狀態
    makeMove(index);

    // 如果是電腦對戰模式且遊戲還在進行，讓電腦下棋
    if (isVsComputer && gameActive && currentPlayer === 'O') {
        setTimeout(computerMove, 500);
    }
}

// 下棋
function makeMove(index) {
    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add(currentPlayer.toLowerCase());
    checkResult();
}

// 電腦下棋 (AI)
function computerMove() {
    if (!gameActive) return;

    let move = findBestMove();
    makeMove(move);
}

// 找最佳走法
function findBestMove() {
    // 1. 檢查電腦是否能贏
    let move = findWinningMove('O');
    if (move !== -1) return move;

    // 2. 檢查是否需要阻擋玩家
    move = findWinningMove('X');
    if (move !== -1) return move;

    // 3. 佔中心
    if (board[4] === '') return 4;

    // 4. 佔角落
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => board[i] === '');
    if (availableCorners.length > 0) {
        return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }

    // 5. 佔邊
    const edges = [1, 3, 5, 7];
    const availableEdges = edges.filter(i => board[i] === '');
    if (availableEdges.length > 0) {
        return availableEdges[Math.floor(Math.random() * availableEdges.length)];
    }

    return -1;
}

// 找獲勝或阻擋的走法
function findWinningMove(player) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        const line = [board[a], board[b], board[c]];

        // 如果有兩個是同一玩家且一個是空的
        if (line.filter(cell => cell === player).length === 2 &&
            line.filter(cell => cell === '').length === 1) {
            // 返回空格的位置
            if (board[a] === '') return a;
            if (board[b] === '') return b;
            if (board[c] === '') return c;
        }
    }
    return -1;
}

// 檢查遊戲結果
function checkResult() {
    let roundWon = false;
    let winningCells = [];

    // 檢查所有獲勝組合
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            winningCells = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        // 顯示獲勝訊息
        if (isVsComputer) {
            statusDisplay.textContent = currentPlayer === 'X' ? '你贏了！' : '電腦贏了！';
        } else {
            statusDisplay.textContent = `${currentPlayer} 獲勝！`;
        }
        statusDisplay.className = `status winner-${currentPlayer.toLowerCase()}`;
        gameActive = false;

        // 標記獲勝格子
        winningCells.forEach(index => {
            cells[index].classList.add('winner');
        });

        // 更新分數
        scores[currentPlayer]++;
        updateScoreDisplay();
        return;
    }

    // 檢查平手
    if (!board.includes('')) {
        statusDisplay.textContent = '平手！';
        statusDisplay.className = 'status tie';
        gameActive = false;
        scores.tie++;
        updateScoreDisplay();
        return;
    }

    // 換下一位玩家
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    if (isVsComputer) {
        statusDisplay.textContent = currentPlayer === 'X' ? '輪到你下棋' : '電腦思考中...';
    } else {
        statusDisplay.textContent = `輪到 ${currentPlayer} 下棋`;
    }
    statusDisplay.className = 'status';
}

// 更新分數顯示
function updateScoreDisplay() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreTie.textContent = scores.tie;
}

// 重新開始遊戲
function restartGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;

    if (isVsComputer) {
        statusDisplay.textContent = '輪到你下棋';
    } else {
        statusDisplay.textContent = '輪到 X 下棋';
    }
    statusDisplay.className = 'status';

    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
}

// 切換遊戲模式
function setMode(vsComputer) {
    isVsComputer = vsComputer;

    if (vsComputer) {
        pvpBtn.classList.remove('active');
        pvcBtn.classList.add('active');
    } else {
        pvpBtn.classList.add('active');
        pvcBtn.classList.remove('active');
    }

    // 重置分數和遊戲
    scores = { X: 0, O: 0, tie: 0 };
    updateScoreDisplay();
    restartGame();
}

// 綁定事件
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

restartBtn.addEventListener('click', restartGame);
pvpBtn.addEventListener('click', () => setMode(false));
pvcBtn.addEventListener('click', () => setMode(true));
