// 遊戲狀態
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, tie: 0 };

// DOM 元素
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreTie = document.getElementById('scoreTie');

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

    // 更新遊戲狀態
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    // 檢查遊戲結果
    checkResult();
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
        statusDisplay.textContent = `${currentPlayer} 獲勝！`;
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
    statusDisplay.textContent = `輪到 ${currentPlayer} 下棋`;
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
    statusDisplay.textContent = '輪到 X 下棋';
    statusDisplay.className = 'status';

    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
}

// 綁定事件
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

restartBtn.addEventListener('click', restartGame);
