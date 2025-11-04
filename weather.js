const API_KEY="1c0585a9032a651638848a4d05894855"
let city='london'
const weath=document.getElementById('weath')
const wind=document.getElementById('wind')
const hum=document.getElementById('hum')
const ins=document.getElementById('ins')



const getWeather=(req,res)=>{
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ins.value}&appid=${API_KEY}&units=metric`)
    .then((res)=>res.json())
    .then((res)=>{
     
        weath.textContent=`weather ${res.main.temp}`
        wind.textContent=`wind speed ${res.wind.speed}`
        hum.textContent=`humidity ${res.main.humidity}`
    })

}