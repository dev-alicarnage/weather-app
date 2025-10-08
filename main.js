const weatherForm = document.querySelector('.weather-form');
const cityInput = document.querySelector('input[type="text"]');
const cardBody = document.querySelector('.card-body');

const card = document.querySelector('.card');

const apikey = '8ef12b46e5ff8ea6ab8af8f400f83fdc'

weatherForm.addEventListener('submit',async (e) => {
    e.preventDefault();

    const city = cityInput.value.trim();
    cardBody.innerHTML='';
    card.style.display='none';

    if(city){

        try{
                const weatherData = await getWeatherData(city);
                displayWeatherDataInfo(weatherData);
        }

        catch(error){
            console.log(error)
            displayError(error);
        }

    }
    else{
        displayError('Please enter a city name!');
    }

})


async function getWeatherData(city){

    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

    const response = await fetch(apiurl);

    console.log(response)

    if(!response.ok){
        throw new Error('Please enter a valid city name!');

    }

    return await response.json();


}

function displayWeatherDataInfo(data){

    console.log(data)

    const {name:city, main:{temp,humidity}, weather: [{description,id,icon}]} = data;

    cardBody.textContent='';
    card.style.display='flex';

    const displayCity = document.createElement('h2');
    
    const displayTemp = document.createElement('p');
    const displayHumidity = document.createElement('p');
    const displayDescription = document.createElement('p');
    const displayEmoji = document.createElement('img');
    displayEmoji.src = `http://openweathermap.org/img/wn/${icon}.png`;
    displayEmoji.alt = description;
    displayEmoji.classList.add('weather-emoji');  


    displayCity.classList.add('city-name');




    displayCity.textContent = `${city}`;
    displayTemp.textContent = `${Math.trunc(temp)}°C`;
    displayHumidity.textContent = `Humidity: ${humidity}%`;
    displayDescription.textContent = description[0].toUpperCase() + description.slice(1);
    displayEmoji


    cardBody.appendChild(displayCity);
    cardBody.appendChild(displayTemp);
    cardBody.appendChild(displayHumidity);
    cardBody.appendChild(displayDescription);
    cardBody.appendChild(displayEmoji);
    
}

function displayError(message){
    const errorDisplay = document.createElement('p');

    errorDisplay.classList.add('error-display');
    errorDisplay.textContent = message;

    card.style.display='flex'
    cardBody.appendChild(errorDisplay);
 

    setTimeout(() => {
        card.style.display='none';
        cardBody.innerHTML=''
    }, 3000);




}

