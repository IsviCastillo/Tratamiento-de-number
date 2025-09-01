import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});

rl.question('Ingrese el numero de habitacion en la que se encuentra: ',(num)=>{
    let numero=Number(num);
    let piso=Math.ceil(numero/10);
    console.log(`Usted se encuentra en el piso: ${piso}`);

    rl.close();
});
