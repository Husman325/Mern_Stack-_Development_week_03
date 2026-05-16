const apiKey = "2b2a9e886f1241f79ee214038261605";

/* ELEMENTS */

const searchBtn =
document.getElementById("searchBtn");

const cityInput =
document.getElementById("cityInput");

const temperatureElement =
document.getElementById("temperature");

const cityName =
document.getElementById("cityName");

const condition =
document.getElementById("condition");

const humidity =
document.getElementById("humidity");

const wind =
document.getElementById("wind");

const pressure =
document.getElementById("pressure");

const feelsLike =
document.getElementById("feelsLike");

const highTemp =
document.getElementById("highTemp");

const lowTemp =
document.getElementById("lowTemp");

const weatherIcon =
document.getElementById("weatherIcon");

const toggleButtons =
document.querySelectorAll(".temp-toggle span");

const sidebarIcons =
document.querySelectorAll(".icon");

/* DEFAULT UNIT */

let currentUnit = "C";

let currentTemperature = 0;

/* SEARCH BUTTON */

searchBtn.addEventListener("click", () => {

    getWeather();

});

/* ENTER KEY */

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

        getWeather();

    }

});

/* SIDEBAR ACTIVE EFFECT */

sidebarIcons.forEach(icon => {

    icon.addEventListener("click", () => {

        sidebarIcons.forEach(i => {

            i.classList.remove("active");

        });

        icon.classList.add("active");

    });

});

/* TEMPERATURE TOGGLE */

toggleButtons.forEach(button => {

    button.addEventListener("click", () => {

        toggleButtons.forEach(btn => {

            btn.classList.remove("active-temp");

        });

        button.classList.add("active-temp");

        const selectedUnit =
        button.innerText;

        if(selectedUnit === currentUnit){

            return;

        }

        currentUnit = selectedUnit;

        updateTemperature();

    });

});

/* UPDATE TEMPERATURE */

function updateTemperature(){

    if(currentUnit === "C"){

        temperatureElement.innerHTML =
        `${Math.round(currentTemperature)}°C`;

    }

    else{

        const fahrenheit =
        (currentTemperature * 9/5) + 32;

        temperatureElement.innerHTML =
        `${Math.round(fahrenheit)}°F`;

    }

}

/* GET WEATHER */

async function getWeather(){

    const city = cityInput.value.trim();

    if(city === ""){

        showNotification(
            "Please enter city name",
            "error"
        );

        return;
    }

    try{

        showNotification(
            "Loading Weather Data...",
            "loading"
        );

        searchBtn.innerHTML =
        "Loading...";

        const response =
        await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`
        );

        const data =
        await response.json();

        if(data.error){

            throw new Error(data.error.message);

        }

        /* STORE TEMP */

        currentTemperature =
        data.current.temp_c;

        updateTemperature();

        /* UPDATE DATA */

        cityName.innerHTML =
        data.location.name;

        condition.innerHTML =
        data.current.condition.text;

        humidity.innerHTML =
        `${data.current.humidity}%`;

        wind.innerHTML =
        `${data.current.wind_kph} km/h`;

        pressure.innerHTML =
        data.current.pressure_mb;

        feelsLike.innerHTML =
        `Feels like ${Math.round(data.current.feelslike_c)}°`;

        highTemp.innerHTML =
        `Region: ${data.location.region}`;

        lowTemp.innerHTML =
        `Country: ${data.location.country}`;

        weatherIcon.src =
        `https:${data.current.condition.icon}`;

        changeBackground(
            data.current.condition.text
        );

        searchBtn.innerHTML =
        "Search";

        showNotification(
            "Weather Updated Successfully",
            "success"
        );

    }

    catch(error){

        searchBtn.innerHTML =
        "Search";

        showNotification(
            error.message,
            "error"
        );

    }

}
/* DYNAMIC BACKGROUND */

function changeBackground(weather){

    switch(weather){

        case "Clear":

            document.body.style.background =
            "radial-gradient(circle at top left,#1d976c,#093028 70%)";

            break;

        case "Clouds":

            document.body.style.background =
            "radial-gradient(circle at top left,#4b6cb7,#182848 70%)";

            break;

        case "Rain":

            document.body.style.background =
            "radial-gradient(circle at top left,#2c3e50,#000000 70%)";

            break;

        case "Snow":

            document.body.style.background =
            "radial-gradient(circle at top left,#83a4d4,#b6fbff 70%)";

            break;

        case "Thunderstorm":

            document.body.style.background =
            "radial-gradient(circle at top left,#232526,#414345 70%)";

            break;

        default:

            document.body.style.background =
            "radial-gradient(circle at top left,#0f3d2e,#020705 70%)";
    }

}

/* FORECAST ANIMATION */

function updateForecast(){

    const items =
    document.querySelectorAll(".forecast-item");

    items.forEach((item,index) => {

        item.style.opacity = "0";

        setTimeout(() => {

            item.style.opacity = "1";

            item.style.transform =
            "translateY(-5px)";

        }, index * 150);

    });

}

/* OTHER CITIES */

function updateOtherCities(){

    const cards =
    document.querySelectorAll(".city-card");

    cards.forEach(card => {

        card.style.transform =
        "scale(1.03)";

        setTimeout(() => {

            card.style.transform =
            "scale(1)";

        },300);

    });

}

/* NOTIFICATION */

function showNotification(message,type){

    const old =
    document.querySelector(".notification");

    if(old){

        old.remove();

    }

    const notification =
    document.createElement("div");

    notification.className =
    "notification";

    notification.innerHTML =
    message;

    if(type === "success"){

        notification.style.background =
        "linear-gradient(145deg,#11998e,#38ef7d)";

    }

    else if(type === "loading"){

        notification.style.background =
        "linear-gradient(145deg,#2193b0,#6dd5ed)";

    }

    else{

        notification.style.background =
        "linear-gradient(145deg,#ff416c,#ff4b2b)";
    }

    document.body.appendChild(notification);

    setTimeout(() => {

        notification.style.opacity = "0";

        notification.style.transform =
        "translateY(-20px)";

        setTimeout(() => {

            notification.remove();

        },500);

    },2500);

}

/* LOAD DEFAULT CITY */

window.onload = () => {

    cityInput.value = "Lahore";

    getWeather();

};