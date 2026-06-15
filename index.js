const  apikey="9a8adbb6de97bc0be96bbc1d0839d7aa";
const  apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox=document.querySelector(".search input");
const searchbtn=document.querySelector(".search button");
const wheatherIcon=document.querySelector(".weather-icon");

async function checkWheather(city){
    const response=await fetch(apiUrl+city+`&appid=${apikey}`);

    if(response.status==404){
      document.querySelector(".error").style.display="block";
      document.querySelector(".Wheather").style.display="none";
    }else{
      var data= await response.json();
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°c";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";
     if(data.weather[0].main=="Clouds"){
        wheatherIcon.src="images/clouds.png";
     }
    else if(data.weather[0].main=="Clear"){
        wheatherIcon.src="images/clear.png";
     }
     else if(data.weather[0].main=="Rain"){
        wheatherIcon.src="images/rain.png";
     }
     else if(data.weather[0].main=="Drizzle"){
        wheatherIcon.src="images/drizzle.png";
     }
     else if(data.weather[0].main=="Mist"){
        wheatherIcon.src="images/mist.png";
     }
     document.querySelector(".Weather").style.display="block"
      document.querySelector(".error").style.display="none";

    }

    
}
searchbtn.addEventListener("click",()=>{
    console.log("clicked")
    checkWheather(searchBox.value);
})
