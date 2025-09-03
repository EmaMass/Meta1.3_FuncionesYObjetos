//Genera los "Procesos" que tendremos y los elige de una lista de "comandos validos" (solo utilizando las lineas vista en el ejemplo).
function generarLinea(procesoId, variable, x, y) {
  const lineasBase = [
    `${variable} = ${x} + ${y};`,
    `console.log("${x}+${y}");`,
    `console.log(${variable});`
  ];
  const randomIndex = Math.floor(Math.random() * lineasBase.length);
  return lineasBase[randomIndex];
}

//Inicializacion de los proceso tomando en cuenta el N ingresado. 
function inicializarProcesos(numProcesos) {
  const procesos = [];

  for (let i = 1; i <= numProcesos; i++) {
    const variable = String.fromCharCode(96 + i); //Inicia desde a
    const x = (i * 2) - 1;
    const y = (i * 2);

    
    const numLineas = Math.floor(Math.random() * 2) + 2;
    const lineas = [];

    for (let j = 0; j < numLineas; j++) {
      lineas.push(generarLinea(i, variable, x, y));
    }

    procesos.push({
      id: i,
      lineas,
      actual: 0, //Indice
      terminado: false
    });
  }

  return procesos;
}

//Codigo de Simulacion, arroja todos los resultados. 
function simular(procesos) {
  let procesosActivos = procesos.length;

  while (procesosActivos > 0) {
    for (let proceso of procesos) {
      if (!proceso.terminado) {
        if (proceso.actual < proceso.lineas.length) {
          console.log(`Proceso ${proceso.id}`);
          console.log(`Linea de codigo: ${proceso.lineas[proceso.actual]}`);
          proceso.actual++;
        } else {
          console.log(`Proceso ${proceso.id}`);
          console.log(`Terminado`);
          proceso.terminado = true;
          procesosActivos--;
        }
      }
    }
  }
}

//Inicio de Programa.
console.log("Inicio de Programa");

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log("Error, valor no ingresado, utiliza: node Meta1_3.js <numProcesos>");
  process.exit(1);
}

const numProcesos = parseInt(args[0]);

if (isNaN(numProcesos) || numProcesos <= 0) {
  console.log("Error, numero ingresado no valido, intenta de nuevo");
  process.exit(1);
}

const procesos = inicializarProcesos(numProcesos);
simular(procesos);