import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});

rl.question('Presione Enter para saber el precio mas barato y el mas caro de su lista de precios.', ()=>{
    let listaPrecios=[30, 52, 35, 1, 12, -3];
    let precioMasBarato=Math.min(...listaPrecios);
    let precioMasCaro=Math.max(...listaPrecios);
    console.log(`El precio mas barato es: ${precioMasBarato}`);
    console.log(`El precio mas caro es: ${precioMasCaro}`);
    rl.close();

});
