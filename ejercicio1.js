import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});

rl.question('Ingrese un numero:', (num)=>{
    let numero=Number(num);
    let cuadrado=Math.pow(numero,2);
    let raizCuadrada=Math.sqrt(numero);
    console.log(`El cuadrado de ${numero} es de: ${cuadrado}`);
    console.log(`La raiz cuadrada de ${numero} es de: ${raizCuadrada}`);

    rl.close();
});