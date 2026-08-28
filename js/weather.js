//obtiene los datos enviados desde index.html
const params=new URLSearchParams(window.location.search);
const cityName=params.get("city");
const lat=params.get("lat");
const lon=params.get("lon");
const weatherResult=document.querySelector("#weatherResult");
//selecciona contenedor para pronostóstico diario
const forecastList=document.querySelector("#forecastList");

//obtiene el clima utilizando las coordenadas de la ciudad
async function getWeather(latitude, longitude) {
    try{
        //realiza la petición al endpoint de pronosticos
        const response=await axios.get(
          "https://api.open-meteo.com/v1/forecast",
          {
            params:{
                latitude:latitude,
                longitude:longitude,
                current:"temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
                daily:"weather_code,temperature_2m_max,temperature_2m_min",
                timezone:"auto"
            }
          } 
        );
        //Muestra en consola para comprobar
        console.log(response.data);
        //muestra los datos en la página
        showWeather(response.data);
        showForecast(response.data);
    }catch(error){
        //muestra un error si la peticion falla
        console.error("Error al obtener el clima",error);
        weatherResult.innerHTML=`
        <P class="weather-detail__error">No pudimos obtener la información del clima. Intenta nuevamente.
        </P>`;
    }
}

//devuelve el icono
function getWeatherIcon(code){
    switch(code){
        case 0:
            return "☀️";
        case 1:
        case 2:
            return "⛅️";
        case 3:
            return "☁️";
        case 45:
        case 48:
             return "🌫️";
        case 51:
        case 53:   
        case 55: 
        case 61:                  
        case 63: 
        case 65: 
            return "🌧️";
        case 71: 
        case 73: 
        case 75:
             return "❄️"; 
        case 80: 
        case 81: 
        case 82: 
             return "🌦️";
        case 95: 
        case 96: 
        case 99: 
             return "⛈️";
        default:
             return "🌡️";
    }
}
function formatDate(date){
    const newDate=new Date (`${date}T12:00:00`);
    return newDate.toLocaleDateString("es-MX",{
        weekday:"long",
        day:"numeric",
        month:"long"
    });
}
//consulta el clima al cargar la página
getWeather(lat,lon);

//muestra la información del clima
function showWeather(weatherData){
    const currentWeather=weatherData.current;
    //obtiene el ícono
    const weatherIcon=getWeatherIcon(currentWeather.weather_code);
    //vanilla Js y template literals
    weatherResult.innerHTML=`
    <h2 class="weather-detail__city">${cityName}</h2>
    <div class="weather-detail__icon">${weatherIcon}</div>
    <p class="weather-detail__temperature">${currentWeather.temperature_2m} °C </P>
    <p class="weather-detail__info">Sensación Térmica:${currentWeather.apparent_temperature} °C</p>
    <p class="weather-detail__info">Humedad:${currentWeather.relative_humidity_2m} %</p>
    <p class="weather-detail__info">Viento:${currentWeather.wind_speed_10m} km/h</p>
    `;
}

//muestra el pronóstico de los próximos días
function showForecast(weatherData){
    const dailyWeather=weatherData.daily;
    

    //limpia contenido anterior
    forecastList.innerHTML="";
    //recorre cada día del pronostico
    dailyWeather.time.forEach((date,index) => {
        //obtiene el icono
        const weatherIcon=getWeatherIcon(dailyWeather.weather_code[index]);
        const formattedDate=formatDate(date);
        forecastList.innerHTML +=`<article class="forecast__card">
            <h3 class="forecast__date">${formattedDate}</h3>
            <div class="forecast__icon">${weatherIcon}</div>
            <p class="forecast__temperature">
            Máx:${dailyWeather.temperature_2m_max[index]}°C
            </p>
            <p class="forecast__temperature">
            Min:${dailyWeather.temperature_2m_min[index]}°C
            </p>
            </article>`;
    });
}