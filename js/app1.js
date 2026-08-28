//selecciona el formulario de busqueda
const searchForm=document.querySelector(".search__form");

//selecciona el text para escribir
const cityInput=document.querySelector(".search__input");

//busca la ciudad y obtiene sus coordenadas
async function searchCity(cityName) {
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
        //console.log(response.data);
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
    //console.log(cityName);
    //busca el nombre de la ciudad en la api
    searchCity(cityName);
})

