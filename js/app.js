//selecciona el formulario de busqueda
const searchForm=document.querySelector(".search__form");

//selecciona el text para escribir
const cityInput=document.querySelector(".search__input");

//selecciona el p de error
const searchError=document.querySelector("#searchError");

//busca la ciudad y obtiene sus coordenadas
async function searchCity(cityName) {
    searchError.textContent=""
    try{
        //realiza la petición al endpoint de geocodificación
        const response=await axios.get("https://geocoding-api.open-meteo.com/v1/search",
            {
                params: {
                    name:cityName,
                    count:1,
                    language:"es",
                    format: "json"
                }
            }
        );
      
        if(!response.data.results || response.data.results.length ===0){
            searchError.textContent="No encontramos esa ciudad, intenta nuevamente.";
            cityInput.value="";
            cityInput.focus();
            return;
        }
        //guarda el primer resultado encontrado
        const city=response.data.results[0];
        //obtiene las coordenadas de la ciudad
        const latitude=city.latitude;
        const longitude=city.longitude;
        //envía los datos a la página del clima
        window.location.href=`./weather.html?city=${city.name}&lat=${latitude}&lon=${longitude}`;
    } catch (error){
        //muestra el error en consola
        console.error("Error al buscar la ciudad", error);
    }    
}

//verifica envío de formulario
searchForm.addEventListener("submit",(event)=> {
    //evita que la pagina se recargue al enviar el formulario.
    event.preventDefault();
    //obtiene el nombre de la ciudad y elimina espacios innecesarios
    const cityName= cityInput.value.trim();

    //busca el nombre de la ciudad en la api
    searchCity(cityName);
});
cityInput.addEventListener("input", () =>{
    searchError.textContent="";
    console.log("escribiendo");
    console.log(searchError);
    searchError.textContent="";
});

