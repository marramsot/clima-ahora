//selecciona el formulario de busqueda
const searchForm=document.querySelector(".search__form");

//selecciona el text para escribir
const cityInput=document.querySelector(".search__input");

//selecciona el p de error
const searchError=document.querySelector("#searchError");

const searchResults=document.querySelector("#searchResults");
const searchLoading=document.querySelector("#searchLoading");

//busca la ciudad y obtiene sus coordenadas
async function searchCity(cityName) {
    searchError.textContent="";
    searchResults.innerHTML="";
    searchLoading.textContent="Buscando...";
    try{
        //realiza la petición al endpoint de geocodificación
        const response=await axios.get("https://geocoding-api.open-meteo.com/v1/search",
            {
                params: {
                    name:cityName,
                    count:5,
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
       
        searchResults.innerHTML="";
        response.data.results.forEach((city) => {
            const option=document.createElement("button");
            option.type="button";
            option.classList.add("search__result");
            option.textContent=`${city.name}, ${city.admin1 || ""}, ${city.country ||""}`;
            option.addEventListener("click",()=>{
                window.location.href=`./weather.html?city=${encodeURIComponent(city.name)} &lat=${city.latitude}&lon=${city.longitude}`;
            });
            searchResults.appendChild(option);
        });
    } catch (error){
        //muestra el error en consola
        console.error("Error al buscar la ciudad", error);
    }  finally{
        searchLoading.textContent=""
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
    //console.log("escribiendo");
   // console.log(searchError);
    searchError.textContent="";
});

