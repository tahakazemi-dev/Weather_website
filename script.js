const apiKey = "4349d54162a24b16950101849261205";
const baseUrl = "https://api.weatherapi.com/v1/current.json?key=";

//global var
const searchBtn = document.querySelector("#search-btn")
const cityInput = document.querySelector("#city-input")
const weatherCard = document.querySelector("#weather-card")
const loader = document.querySelector("#loader")
const errorMessage = document.querySelector("#error-msg")
const temperature = document.querySelector("#temperature")
const humidity = document.querySelector("#humidity")
const windSpeed = document.querySelector("#wind-speed")
const visibility = document.querySelector("#visibility")
const pressure = document.querySelector("#pressure")
const cityName = document.querySelector("#city-name")
const countryCode = document.querySelector("#country-code")
const weatherDesc = document.querySelector("#weather-desc")
const weatherDate = document.querySelector("#weather-date")


const searchHandler = async () => {

    if (cityInput.value === "" || cityInput.value === null || cityInput.value === undefined || cityInput.value === Number) {
        alert("نام شهر را به درستی وارد کنید")
    } else {
        let cityInputValue = cityInput.value


        errorMessage.classList.add("hidden")
        weatherCard.classList.add("hidden")
        loader.classList.remove("hidden")

        const res = await fetch(`${baseUrl}${apiKey}&q=${encodeURIComponent(cityInputValue)}`);
        const data = await res.json()
        loader.classList.add("hidden")


        let infor = data.current;
        let inforLocation = data.location;



        if (res.status === 200) {
            weatherCard.classList.remove("hidden")
            temperature.innerHTML = infor.temp_c
            humidity.innerHTML = infor.humidity
            windSpeed.innerHTML = infor.wind_kph
            visibility.innerHTML = infor.vis_miles
            pressure.innerHTML = infor.pressure_in
            weatherDate.innerHTML = infor.last_updated
            cityName.innerHTML = inforLocation.name
            countryCode.innerHTML = inforLocation.country


        } else if (res.status === 400) {
            errorMessage.classList.remove("hidden")
        }



    }


}


searchBtn.addEventListener("click", searchHandler)
