// JavaScript Document

fetch(
'https://api.open-meteo.com/v1/forecast?latitude=45.42&longitude=-75.69&current=temperature_2m'
)
.then(r => r.json())
.then(data => {

    document.getElementById('temp').innerHTML =
        `${data.current.temperature_2m}°C`;

});
