const casella = document.querySelectorAll('.col-campo');
const board = document.querySelector('.contenitore-gioco');
const punteggio = document.querySelector('.score');
const caselleConBombe = [];
let punti = 0;

function displayDeath() {
    board.classList.add('flex-column');
    board.classList.add('text-center')
    board.innerHTML = `
    <img class="row" id="morte" src="game-over-svgrepo-com.svg" alt="gameover">
    
    <div class="row">
        <h2 class="pixelify-sans-font score">Score: ${punti}</h2>
        <button class="btn btn-riprova pixelify-sans-font">Try again</button>
    </div>`
    const bottoneRiprova = document.querySelector('.btn-riprova');
    bottoneRiprova.addEventListener(
        'click', function () {
            location.reload();
        });
}

function changeColor() {
    //toglie il colore giallo
    this.classList.add('back-none');

    //se becchi una casella maledetta (con la bomba)
    if (this.classList.contains('maledetta')) {
        console.log("hai perso");
        setTimeout(displayDeath, 300);
    } else {
        punti += 1;
        punteggio.innerHTML = `Score: ${punti}`
    }
}

//genero le caselle con le bombe

while (caselleConBombe.length < 16) {
    currentNumber = Math.floor(Math.random() * 100);

    if (!caselleConBombe.includes(currentNumber)) {
        caselleConBombe.push(currentNumber);
    }
}

console.log(caselleConBombe);



for (let i = 0; i < casella.length; i++) {

    for (let x = 0; x < caselleConBombe.length; x++) {
        if (i === caselleConBombe[x]) {
            casella[i].innerHTML = '<img id="bomb-image" src="bomb-svgrepo-com.svg" alt="bomb">';
            casella[i].classList.add('maledetta')
        }
    }


    casella[i].addEventListener(
        'click', changeColor
    )
}

