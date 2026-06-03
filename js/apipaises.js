function consumirApi() {
    var url = "https://restcountries.com/v3.1/independent?status=true"

fetch(url)
.then(respuesta => respuesta.json())
.then(paises => {

    poblarTabla(paises);
})

function poblarTabla(paises) {

    var tablaPaises = document .getElementById("tablaPaises");
    for (const pais of paises){

       var fila = tablaPaises.insertRow(-1);
       var imagen = crearElementoImagen(pais.flags.png, pais.flags.alt);
       var columnaNombreComun = fila.insertCell(0);
       var columnaNombreOficial = fila.insertCell(1);
       var columnaBandera = fila.insertCell(2);

       columnaNombreComun.innerHTML = pais.name.common;
       columnaNombreOficial.innerHTML = pais.name.official;
adicionarElementoAContenedor(imagen, columnaBandera);
    }
}

}