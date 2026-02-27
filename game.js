// 2048 Game Logic
class Game2048 {
    constructor() {
        this.size = 4;
        this.grid = [];
        this.score = 0;
        this.bestScore = parseInt(localStorage.getItem('bestScore')) || 0;
        this.previousGrid = null;
        this.previousScore = 0;
        this.init();
    }

    init() {
        this.grid = Array(this.size).fill().map(() => Array(this.size).fill(0));
        this.score = 0;
        this.updateScoreDisplay();
        this.addRandomTile();
        this.addRandomTile();
        this.render();
    }

    addRandomTile() {
        const emptyCells = [];
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j] === 0) {
                    emptyCells.push({x: i, y: j});
                }
            }
        }

        if (emptyCells.length > 0) {
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.grid[randomCell.x][randomCell.y] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    render() {
        const gridElement = document.getElementById('grid');
        gridElement.innerHTML = '';

        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                const value = this.grid[i][j];
                if (value !== 0) {
                    cell.textContent = value;
                    cell.setAttribute('data-value', value);
                }
                gridElement.appendChild(cell);
            }
        }
    }

    saveState() {
        this.previousGrid = this.grid.map(row => [...row]);
        this.previousScore = this.score;
    }

    undo() {
        if (this.previousGrid) {
            this.grid = this.previousGrid.map(row => [...row]);
            this.score = this.previousScore;
            this.previousGrid = null;
            this.updateScoreDisplay();
            this.render();
        }
    }

    move(direction) {
        this.saveState();
        let moved = false;
        const newGrid = this.grid.map(row => [...row]);

        if (direction === 'left' || direction === 'right') {
            for (let i = 0; i < this.size; i++) {
                let row = [...newGrid[i]];
                if (direction === 'right') row.reverse();
                
                const result = this.processLine(row);
                row = result.line;
                this.score += result.score;
                
                if (direction === 'right') row.reverse();
                
                for (let j = 0; j < this.size; j++) {
                    if (newGrid[i][j] !== row[j]) moved = true;
                    newGrid[i][j] = row[j];
                }
            }
        } else {
            for (let j = 0; j < this.size; j++) {
                let col = [];
                for (let i = 0; i < this.size; i++) {
                    col.push(newGrid[i][j]);
                }
                
                if (direction === 'down') col.reverse();
                
                const result = this.processLine(col);
                col = result.line;
                this.score += result.score;
                
                if (direction === 'down') col.reverse();
                
                for (let i = 0; i < this.size; i++) {
                    if (newGrid[i][j] !== col[i]) moved = true;
                    newGrid[i][j] = col[i];
                }
            }
        }

        if (moved) {
            this.grid = newGrid;
            this.addRandomTile();
            this.render();
            this.updateScoreDisplay();
            
            if (this.checkWin()) {
                setTimeout(() => alert('恭喜你达到 2048！继续挑战更高分吧！'), 100);
            } else if (this.checkGameOver()) {
                this.showGameOver();
            }
        }
    }

    processLine(line) {
        // Remove zeros
        let newLine = line.filter(x => x !== 0);
        let score = 0;

        // Merge adjacent equal numbers
        for (let i = 0; i < newLine.length - 1; i++) {
            if (newLine[i] === newLine[i + 1]) {
                newLine[i] *= 2;
                score += newLine[i];
                newLine.splice(i + 1, 1);
            }
        }

        // Add zeros back
        while (newLine.length < this.size) {
            newLine.push(0);
        }

        return { line: newLine, score: score };
    }

    checkWin() {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j] === 2048) return true;
            }
        }
        return false;
    }

    checkGameOver() {
        // Check for empty cells
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j] === 0) return false;
            }
        }

        // Check for possible merges
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const current = this.grid[i][j];
                if ((i < this.size - 1 && this.grid[i + 1][j] === current) ||
                    (j < this.size - 1 && this.grid[i][j + 1] === current)) {
                    return false;
                }
            }
        }

        return true;
    }

    showGameOver() {
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOver').classList.add('show');
    }

    updateScoreDisplay() {
        document.getElementById('score').textContent = this.score;
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('bestScore', this.bestScore);
        }
        document.getElementById('best-score').textContent = this.bestScore;
    }
}

// Initialize game
let game;

function newGame() {
    document.getElementById('gameOver').classList.remove('show');
    game = new Game2048();
}

function undoMove() {
    if (game) game.undo();
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!game) return;
    
    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            e.preventDefault();
            game.move('up');
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            e.preventDefault();
            game.move('down');
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            e.preventDefault();
            game.move('left');
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            e.preventDefault();
            game.move('right');
            break;
    }
});

// Touch controls for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    if (!game) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const dx = touchEndX - touchStartX;
    const dy = touchEndY - touchStartY;
    
    const minSwipeDistance = 50;
    
    if (Math.abs(dx) > Math.abs(dy)) {
        if (Math.abs(dx) > minSwipeDistance) {
            if (dx > 0) {
                game.move('right');
            } else {
                game.move('left');
            }
        }
    } else {
        if (Math.abs(dy) > minSwipeDistance) {
            if (dy > 0) {
                game.move('down');
            } else {
                game.move('up');
            }
        }
    }
});

// Start game on load
window.onload = newGame;