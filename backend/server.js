import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import axios from 'axios'

dotenv.config()

const app=express()

app.use(cors({
  origin: ['https://lite-sunner.vercel.app', 'http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())

const PORT=process.env.PORT || 5000

function clamp(value,min,max){
return Math.max(min,Math.min(max,value))
}

function getSeed(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function getPseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateMockWeatherData(city) {
  const seed = getSeed(city.toLowerCase());
  const r1 = getPseudoRandom(seed);
  const r2 = getPseudoRandom(seed + 1);
  const r3 = getPseudoRandom(seed + 2);
  const r4 = getPseudoRandom(seed + 3);

  const temp = Math.round(15 + r1 * 25);
  const humidity = Math.round(30 + r2 * 60);
  const windSpeed = Math.round((1 + r3 * 11) * 10) / 10;
  const cloudCover = Math.round(r4 * 100);

  return {
    main: {
      temp: temp,
      humidity: humidity
    },
    wind: {
      speed: windSpeed
    },
    clouds: {
      all: cloudCover
    }
  };
}

app.get('/', (req, res) => {
  res.send('Lite-SUNNER Weather API Backend is running.');
});

app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

app.get('/weather/:city',async(req,res)=>{

try{

const city=req.params.city

let data;
try {
  const response=await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
  )
  data=response.data
} catch (apiError) {
  console.warn(`Weather API call failed for ${city}: ${apiError.message}. Using seed-based mock data.`);
  data=generateMockWeatherData(city);
}

const temperature=data.main.temp
const humidity=data.main.humidity
const windSpeed=data.wind.speed
const cloudCover=data.clouds.all

const irradiance=clamp(
100-cloudCover+temperature*0.8,
20,
150
)

const solarFactor=
irradiance*0.82+
temperature*1.35

const weatherLoss=
humidity*0.42+
cloudCover*0.55

const windBoost=
windSpeed*0.18

const stabilityFactor=
1+((100-cloudCover)/1000)

let energy=
(solarFactor-weatherLoss+windBoost)
*stabilityFactor

energy=clamp(energy,0,250)

const efficiency=clamp(
Math.round((energy/250)*100),
72,
99
)

const confidence=clamp(
Math.round(
88+
((100-humidity)/20)-
(cloudCover/25)
),
80,
99
)

let weather='Optimal'

if(cloudCover>60) weather='Cloudy'
else if(humidity>70) weather='Humid'
else if(temperature>42) weather='Hot'

let status='Stable'

if(energy<40) status='Low Production'
if(energy>180) status='Peak Output'

const dailyData=[
{time:'6AM',energy:22},
{time:'9AM',energy:58},
{time:'12PM',energy:96},
{time:'3PM',energy:82},
{time:'6PM',energy:40}
]

const weeklyData=[
{day:'Mon',energy:120},
{day:'Tue',energy:140},
{day:'Wed',energy:135},
{day:'Thu',energy:160},
{day:'Fri',energy:150},
{day:'Sat',energy:180},
{day:'Sun',energy:170}
]

const monthlyData=[
{week:'Week 1',energy:850},
{week:'Week 2',energy:920},
{week:'Week 3',energy:980},
{week:'Week 4',energy:1010}
]

res.json({
city,
temperature,
humidity,
windSpeed,
cloudCover,
energy:energy.toFixed(2),
efficiency,
confidence,
weather,
status,
dailyData,
weeklyData,
monthlyData
})

}catch(err){

console.log(err)

res.status(500).json({
message:'Error fetching weather data'
})

}

})

app.listen(PORT,()=>{
console.log(`Server running on port ${PORT}`)
})
