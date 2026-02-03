const buscar = document.getElementById("buscar");
const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("inputBuscar");
const contentData = document.getElementById("contentData");



const obtenerDatos = async()=>{
    const valor = inputBuscar.value;

    const response = await fetch (`https://dog.ceo/api/breed/${valor}/images/random`);
    console.log(response);
    const data = await response.json();
    console.log(data);

    contentData.innerHTML =  "<h2>Datos Obtenidos</h2>";

    const divX = document.createElement("div");
        divX.classList.add("col-md-4");

        divX.innerHTML = `<div class="card" style="width: 18rem;">
                    <img src="${data.message}" class="card-img-top" alt="perrito">
                    <div class="card-body">
                    <h5 class="card-title">Foto aleatoria del perro</h5>
                    <p class="card-text">Status:  ${data.status}</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                    </div>
                    </div>`    
      contentData.appendChild(divX);

}

btnBuscar.addEventListener("click", obtenerDatos);