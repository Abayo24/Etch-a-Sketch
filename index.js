const container = document.querySelector("#container");
const button = document.createElement('button');
button.style.backgroundColor = 'red';
button.textContent = 'Reset Grid';
container.insertAdjacentElement('beforebegin',button);

button.addEventListener('click', () => {
    let squares =  prompt("How many squares per side for the grid(Max 100)?");
    squares = parseInt(squares);
    if (squares > 0 && squares <=100){
        createGrid(squares);
    } else {
        alert("please enter a valid number between 1 and 100")
    }
   
});

let getRandomColor = () => {
    let random = Math.floor(Math.random() * 256);
    const red = random;
    const green = random;
    const blue = random;

    return `rgb(${red}, ${green}, ${blue})`;
}

const createGrid = (n) => {
    container.innerHTML = '';

    let totalSquares = n * n;

    for (let i = 0; i < totalSquares; i++){
        const square = document.createElement("div");

        square.style.width = `calc(100% / ${n})`;
        square.style.height = `calc(100% / ${n})`;

        square.classList.add('grid');
        container.appendChild(square);

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = getRandomColor();
        });
    }
    
}
createGrid(16);
