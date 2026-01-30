// 'Etch-a-sketch'-like program where the user can fill in a grid
//  by clicking on the squares; progressively darkens as you click the squares
//  The button at the top will create a new grid based on user input

const gridSize = 20;
const containerClass = '.container';
const squareClass = '.basic-square';

createGrid('.container', gridSize);
attachEvents('.container', 'basic-square');

function createGrid(containerClass, gridSize) {
    // Main function to create and size the grid
    // Params:
    //   containerClass (str) - name of the container holding the blocks
    //   gridSize (int) - n x n size of the grid
    
    const container = document.querySelector(containerClass);
    const square = document.createElement('div');
    const containerWidth = 960;
    const gapSize = 2;
    const squareSize = calcSquareSize(
        containerWidth, 
        gapSize, 
        gridSize
    );

    setSizes(container, square, squareSize, containerWidth);
    container.style['gap'] = gapSize + 'px';

    square.classList.add('basic-square');
    container.appendChild(square);
    
    for (let i = 0; i < gridSize ** 2 - 1; i++) {
        container.appendChild(square.cloneNode(true));
    };
};

function calcSquareSize(divWidth, gapSize, gridSize) {
    // Wrapper function to properly size the squares
    // Params:
    //   divWidth (int) - width in px of the container
    //   gapSize (int) - width in px of the gap between blocks
    //   gridSize (int) - n x n size of the grid of blocks

    return Math.floor(divWidth / gridSize) - gapSize;
};

function setSizes(container, square, squareSize, containerWidth) {
    // Wrapper function to set the size attributes of the squares and container
    // Params:
    //   container (obj) - container object
    //   square (obj) - square object
    //   squareSize (int) - height or width of the square in px
    //   containerWidth (int) - width of the container in px
    
    container.style.width = containerWidth + 'px';
    square.style.width = squareSize + 'px';
    square.style.height = squareSize + 'px';
};

function attachEvents(containerClass, squareClass) {
    // Adds click events to the squares and button
    // Params:
    //   containerClass (str) - class name of the container
    //   squareClass (str) - class name of a square
    
    const button = document.querySelector('button');
    let squareClean = squareClass;

    if (squareClean.includes('.')) {
        squareClean = squareClean.slice(1);
    }
    
    const container = document.querySelector(containerClass);
    container.addEventListener('click', (event) => {
        if (event.target.classList.contains(squareClean)) {
            updateOpacity(event.target, 0.07);
        };
    });

    button.addEventListener('click', () => {
        removeGrid();
        const gridSize = parseInt(prompt('Please enter the grid size'));
        createGrid('.container', gridSize);
    });
};

function updateOpacity(target, minOpacity) {
    // Changes the opacity of a clicked square
    // Params:
    //   target (obj) - target of the click event
    //   minOpacity (float) - the minimum opacity of a square
    
    const compStyles = window.getComputedStyle(target);
    const currentOpacity = parseFloat(compStyles.getPropertyValue('opacity'));
    const stepSize = 0.2;
    let newOpacity = 0

    if (currentOpacity < stepSize) {
        newOpacity = stepSize;
    } else if (currentOpacity === 1) {
        newOpacity = minOpacity;
    } else {
        newOpacity = currentOpacity + stepSize;
    };

    target.style.opacity = newOpacity.toString();
};

function removeGrid() {
    const container = document.querySelector('.container');
    container.replaceChildren();
};

