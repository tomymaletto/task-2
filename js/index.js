const contenedorElementos = document.getElementById('elementos');

mostrarTarjetas(data.events, contenedorElementos);

function mostrarTarjetas(arrayDatos, contenedor){

    let tarjetas = '';

    for(let evento of arrayDatos){

        tarjetas += `

        <div class="ta1">

            <img src="${evento.image}" class="logoa" alt="${evento.name}">

            <h3 class="tituloarriba">
                ${evento.name}
            </h3>

            <p>
                ${evento.description}
            </p>

            <button>
                +info
            </button>

        </div>

        `;
    }

    contenedor.innerHTML = tarjetas;
}