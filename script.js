let fields = [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
];

function generateCircleSVG() {
    return `
        <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
            <circle cx="35" cy="35" r="30" fill="none" stroke="#00B0EF" stroke-width="5" 
                    stroke-dasharray="188.4" stroke-dashoffset="188.4">
                <animate attributeName="stroke-dashoffset" 
                         from="188.4" to="0" 
                         dur="0.5s" 
                         fill="freeze"/>
            </circle>
        </svg>
    `;
}

function generateCrossSVG() {
    return `
        <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
            <line x1="15" y1="15" x2="55" y2="55" stroke="#FFC000" stroke-width="5" 
                  stroke-dasharray="56.57" stroke-dashoffset="56.57">
                <animate attributeName="stroke-dashoffset" 
                         from="56.57" to="0" 
                         dur="0.5s" 
                         fill="freeze"/>
            </line>
            <line x1="55" y1="15" x2="15" y2="55" stroke="#FFC000" stroke-width="5" 
                  stroke-dasharray="56.57" stroke-dashoffset="56.57">
                <animate attributeName="stroke-dashoffset" 
                         from="56.57" to="0" 
                         dur="0.5s" 
                         fill="freeze"/>
            </line>
        </svg>
    `;
}

function isGameOver() {
    // Alle möglichen Gewinnkombinationen
    const winningCombinations = [
        [0, 1, 2], // Erste Zeile
        [3, 4, 5], // Zweite Zeile
        [6, 7, 8], // Dritte Zeile
        [0, 3, 6], // Erste Spalte
        [1, 4, 7], // Zweite Spalte
        [2, 5, 8], // Dritte Spalte
        [0, 4, 8], // Diagonale links oben nach rechts unten
        [2, 4, 6]  // Diagonale rechts oben nach links unten
    ];

    // Prüfe jede Gewinnkombination
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (fields[a] !== null && fields[a] === fields[b] && fields[b] === fields[c]) {
            return combination; // Gib die Gewinnkombination zurück
        }
    }
    
    return null; // Kein Gewinner
}

function drawWinningLine(combination) {
    const content = document.getElementById('content');
    
    // Hole die tatsächlichen Zellpositionen
    const [start, , end] = combination;
    const startCell = document.getElementById(`cell-${start}`);
    const endCell = document.getElementById(`cell-${end}`);
    
    if (!startCell || !endCell) return;
    
    // Berechne die Positionen relativ zum content-Container
    const startRect = startCell.getBoundingClientRect();
    const endRect = endCell.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    
    const x1 = startRect.left + startRect.width / 2 - contentRect.left;
    const y1 = startRect.top + startRect.height / 2 - contentRect.top;
    const x2 = endRect.left + endRect.width / 2 - contentRect.left;
    const y2 = endRect.top + endRect.height / 2 - contentRect.top;
    
    // Erstelle ein SVG-Overlay für die Gewinnlinie
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', 'white');
    line.setAttribute('stroke-width', '3');
    
    svg.appendChild(line);
    
    // Setze content auf relative Position und füge SVG hinzu
    content.style.position = 'relative';
    content.appendChild(svg);
}

function render() {
    const gameBoard = document.getElementById('game-board');

    // Erzeuge HTML für das 3x3 Spielfeld
    let html = '';

    for (let i = 0; i < 3; i++) {
        html += '<tr>';
        for (let j = 0; j < 3; j++) {
            const index = i * 3 + j;
            const cellValue = fields[index];

            let cellContent = '';
            if (cellValue === 'cross') {
                cellContent = generateCrossSVG();
            } else if (cellValue === 'circle') {
                cellContent = generateCircleSVG();
            }

            html += `<td id="cell-${index}" onclick="handleClick(${index})">${cellContent}</td>`;
        }
        html += '</tr>';
    }

    gameBoard.innerHTML = html;
}

let currentPlayer = 'circle';
let gameEnded = false;

function handleClick(index) {
    if (gameEnded || fields[index] !== null) {
        return;
    }
    
    if (fields[index] === null) {
        // Füge abwechselnd circle oder cross in das Array ein
        fields[index] = currentPlayer;
        
        // Hole das angeklickte td-Element
        const cell = document.getElementById(`cell-${index}`);
        
        // Füge den SVG-Code mit innerHTML ein
        if (currentPlayer === 'circle') {
            cell.innerHTML = generateCircleSVG();
        } else {
            cell.innerHTML = generateCrossSVG();
        }
        
        // Entferne das onclick-Attribut
        cell.removeAttribute('onclick');
        
        // Wechsle den Spieler
        currentPlayer = currentPlayer === 'circle' ? 'cross' : 'circle';
        
        // Prüfe, ob das Spiel vorbei ist
        const winningCombination = isGameOver();
        if (winningCombination) {
            gameEnded = true;
            drawWinningLine(winningCombination);
            showRestartButton();
        }
    }
}

function showRestartButton() {
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.style.display = 'block';
}

function restartGame() {
    // Setze das Spielfeld zurück
    fields = [null, null, null, null, null, null, null, null, null];
    currentPlayer = 'circle';
    gameEnded = false;
    
    // Entferne alle SVG-Elemente (Gewinnlinien)
    const content = document.getElementById('content');
    const svgs = content.querySelectorAll('svg');
    svgs.forEach(svg => svg.remove());
    
    // Verstecke den Restart-Button
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.style.display = 'none';
    
    // Rendere das Spielfeld neu
    render();
}

// Initial rendern beim Laden der Seite
document.addEventListener('DOMContentLoaded', function () {
    render();
    
    // Event-Listener für Restart-Button
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', restartGame);
});