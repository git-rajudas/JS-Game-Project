const board = document.querySelector('.board');
const blockHeight = 20;
const blockWidth = 20;
const boardCols = Math.floor(board.clientWidth / blockWidth);
const boardRows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];

let direction = 'down';
let intervalId = null;

let btnStart = document.querySelector('.btn-start');
let modal = document.querySelector('.modal');
let startgameModal = document.querySelector('.start-game');
let gameOverModal = document.querySelector('.game-over');
let restartBtn = document.querySelector('.btn-restart');



let food = { x: Math.floor(Math.random() * boardRows), y: Math.floor(Math.random() * boardCols) };
// console.log(food);


let snake = [
    { x: 2, y: 30 },
    { x: 2, y: 31 },
    { x: 2, y: 32 },
    { x: 2, y: 33 },
];

for (let i = 0; i < boardRows; i++) {
    for (let j = 0; j < boardCols; j++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerHTML = `${i},${j}`;
        blocks[`${i},${j}`] = block;
    }
}



function render() {

    blocks[`${food.x},${food.y}`].classList.add('food');


    //running snake remove fill 
    let head = null;
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

   

    // food eaten
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x},${food.y}`].classList.remove('food');
        food = { x: Math.floor(Math.random() * boardRows), y: Math.floor(Math.random() * boardCols) };
        blocks[`${food.x},${food.y}`].classList.add('food');
        snake.unshift(head);

    }


    // snake.forEach(element => {
    //     blocks[`${element.x},${element.y}`].classList.remove('fill');
    // });

    snake.unshift(head);
    snake.pop();


    // applysnakefill
    // snake.forEach(element => {
    //     blocks[`${element.x},${element.y}`].classList.add('fill');
    // });


     if (head.x < 0 || head.x >= boardRows || head.y < 0 || head.y >= boardCols) {
        alert('Game Over');
        // modal.style.display = 'flex';
        // startgameModal.style.display = 'none';
        // gameOverModal.style.display = 'flex';
        // clearInterval(intervalId);
        // return;
    };

}



btnStart.addEventListener('click', () => {
    modal.style.display = 'none';
    intervalId = setInterval(() => render(),400);
});

// restartBtn.addEventListener('click', restartGame);
 
// function restartGame() {
//     modal.style.display = 'none';
//     snake = [
//         { x: 2, y: 30 },
//         { x: 2, y: 31 },
//         ];
//     food = { x: Math.floor(Math.random() * boardRows), y: Math.floor(Math.random() * boardCols) };
//     intervalId = setInterval(() => {
//         render();
//     }, 400);

//     clearInterval(intervalId);
// }




addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        direction = 'left';
    } else if (e.key === 'ArrowRight') {
        direction = 'right';
    } else if (e.key === 'ArrowUp') {
        direction = 'up';
    } else if (e.key === 'ArrowDown') {
        direction = 'down';
    }
});


