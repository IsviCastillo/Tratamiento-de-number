import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
});

rl.question('Ingrese un numero: ',(num)=>{
    let numero=Number(num);

    console.log(`\nNumero ingresado: ${numero}`);

    //console.log(`Math.round(${numero}) = ${Math.round(numero)}`); //redondea al entero más cercano
    //console.log(`Math.floor(${numero}) = ${Math.floor(numero)}`); //redondea hacia abajo
    //console.log(`Math.ceil(${numero}) = ${Math.ceil(numero)}`); //redondea hacia arriba
    //console.log(`Math.sqrt(${numero}) = ${Math.sqrt(numero)}`); //raiz cuadrada
    //console.log(`Math.pow(${numero}) = ${Math.pow(numero,3)}`); //potencia
    //console.log(`Math.abs(${numero}) = ${Math.abs(numero)}`); //valor absoluto
    //console.log(`Math.max(${numero},10,-5) = ${Math.max(numero,10,-5)}`); //selecciona el mayor
    //console.log(`Math.min(${numero},10,-5) = ${Math.min(numero,-5,30)}`); //selecciona el menor
    //console.log(`Math.random() = ${Math.random()}`); //genera un número aleatorio
    //let ramdonNum=Math.floor(Math.random()*numero)+1;
    //console.log(`Numero aleatorio entre 1 y 20: ${ramdonNum}`);
    
    //console.log(`toFixed(2):${numero.toFixed(2)}`); //formatea el número a 2 decimales
    //console.log(`toPrecision(4):${numero.toPrecision(4)}`); //para cifras significativas en este caso 4
    //console.log(`toExponential(2):${numero.toExponential(2)}`); //para exponentes en este caso 2
    console.log(`toString(2):${numero.toString(2)}`); //Psra poder expresarlo con notacion cientifica
    console.log(`toString(16):${numero.toString(16)}`); //Para poder expresarlo en hexadecimal




    rl.close();
});
