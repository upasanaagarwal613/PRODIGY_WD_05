async function getWeather(){

const city = document.getElementById("city").value;
const weatherDiv = document.getElementById("weather");

if(city === ""){
weatherDiv.innerHTML="⚠ Please enter a city name";
return;
}

try{

const geoUrl=`https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
const geoRes=await fetch(geoUrl);
const geoData=await geoRes.json();

if(!geoData.results){
weatherDiv.innerHTML="City not found";
return;
}

const lat=geoData.results[0].latitude;
const lon=geoData.results[0].longitude;

getWeatherData(lat,lon,city);

}
catch{
weatherDiv.innerHTML="Error fetching data";
}

}

async function getWeatherData(lat,lon,city){

const weatherDiv=document.getElementById("weather");

const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

const res=await fetch(url);
const data=await res.json();

const temp=data.current_weather.temperature;
const wind=data.current_weather.windspeed;
const time=data.current_weather.time;

weatherDiv.innerHTML=`
<h2>${city}</h2>
<p>🌡 Temperature: ${temp}°C</p>
<p>🌬 Wind Speed: ${wind} km/h</p>
<p>⏰ Time: ${time}</p>
`;

}

function getLocationWeather(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(position=>{

const lat=position.coords.latitude;
const lon=position.coords.longitude;

getWeatherData(lat,lon,"Your Location");

});

}
}