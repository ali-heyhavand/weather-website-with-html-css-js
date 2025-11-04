const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';
const apiKey = '&appid=d0b4b92afad20f06769b4bc5796d8458';
const imgIcon = document.querySelector('.weather-icon')
const input = document.querySelector('input')
const btn = document.querySelector('.btn');

btn.addEventListener('click' , ()=> {
    async function weatherData() {
        let respons = await fetch(apiUrl + input.value + apiKey);
        if(respons.ok){
            let result = await respons.json();
            document.querySelector('.temp').innerHTML = Math.round(result.main.temp) + '°C'
            document.querySelector('.city').innerHTML = result.name
            document.querySelector('.humidity').innerHTML = result.main.humidity + '%'
            document.querySelector('.wind').innerHTML = Math.round(result.wind.speed) + 'km/h'
    
            if(result.weather[0].main === 'Clear') {
                imgIcon.src = 'images/clouds.png'
            }else if(result.weather[0].main === 'Rain'){
                imgIcon.src = 'images/rain.png'
            }else if(result.weather[0].main === 'Clouds'){
                imgIcon.src = 'images/clear.png'
            }else if(result.weather[0].main === 'Drizzle'){
                imgIcon.src = 'images/drizzle.png'
            }else if(result.weather[0].main === 'Mist'){
                imgIcon.src = 'images/mist.png'
            }else if(result.weather[0].main === 'Snow'){
                imgIcon.src = 'images/snow.png'
            }
    
            document.querySelector('.weather').style.display = 'block'
            document.querySelector('.eror').style.display = 'none'
        }else {
            document.querySelector('.weather').style.display = 'none'
            document.querySelector('.eror').style.display = 'block'
            
        }
    }
    weatherData()
    
})

