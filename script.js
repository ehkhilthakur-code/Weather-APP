console.log("JavaScript connected!");
const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");

getWeatherBtn.addEventListener("click", () => {

const city = cityInput.value;

if(city === "") return;

/* loading */
weatherResult.textContent = "Loading...";

/* API call */
fetch(`https://wttr.in/${city}?format=j1`)
.then(response => response.json())
.then(data => {

const temp = data.current_condition[0].temp_C;
const condition = data.current_condition[0].weatherDesc[0].value;

weatherResult.innerHTML = `
📍 ${city} <br>
🌡 Temperature: ${temp}°C <br>
🌥 Condition: ${condition}
`;

})
.catch(() => {
weatherResult.textContent = "Error fetching weather";
});

});
