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
                cellContent = 'X';
            } else if (cellValue === 'circle') {
                cellContent = 'O';
            }
            
            html += `<td onclick="makeMove(${index})">${cellContent}</td>`;
        }
        html += '</tr>';
    }
    
    gameBoard.innerHTML = html;
}

function makeMove(index) {
    // Platzhalter für die Spiellogik
    if (fields[index] === null) {
        fields[index] = 'cross'; // Beispiel: setze cross
        render();
    }
}

// Initial rendern beim Laden der Seite
document.addEventListener('DOMContentLoaded', function() {
    render();
});