import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});

rl.question('Presione Enter para generar un número aleatorio entre 0 y 29.', ()=>{
    let numAleatorio=Math.floor(Math.random()*30);
    console.log(`El número aleatorio generado es: ${numAleatorio}`);
    rl.close();

});