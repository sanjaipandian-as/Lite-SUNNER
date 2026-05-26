import { useState } from 'react'
import axios from 'axios'
import DailyChart from './components/DailyChart'
import WeeklyChart from './components/WeeklyChart'
import MonthlyChart from './components/MonthlyChart'

export default function App(){

const [city,setCity]=useState('Madurai')
const [data,setData]=useState(null)

const fetchWeather=async()=>{
try{
const res=await axios.get(`https://lite-sunner.onrender.com/weather/${city}`)
setData(res.data)
}catch(err){
console.log(err)
alert('Error fetching weather data')
}
}

return(
<div className="min-h-screen bg-black text-white p-6 md:p-10">
<div className="max-w-7xl mx-auto">

<div className="flex justify-between items-center mb-10">
<div>
<h1 className="text-5xl font-bold">Lite-SUNNER</h1>
<p className="text-white/50 mt-3">Weather API Solar Dashboard</p>
</div>

<div className="border border-white/15 px-5 py-3 rounded-2xl">
Grid Status: {data?.status || 'Waiting'}
</div>
</div>

<div className="grid lg:grid-cols-2 gap-6">

<div className="border border-white/15 rounded-3xl p-6">
<h2 className="text-2xl font-bold mb-6">Search City</h2>

<div className="flex gap-4">
<input
placeholder="Enter city..."
value={city}
onChange={(e)=>setCity(e.target.value)}
className="flex-1 bg-black border border-white/15 p-4 rounded-2xl"
/>

<button
onClick={fetchWeather}
className="bg-white text-black px-6 rounded-2xl font-bold">
Fetch
</button>
</div>

{data && (
<div className="grid grid-cols-2 gap-4 mt-8">

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50 text-sm">Temperature</p>
<h3 className="text-3xl font-bold mt-2">{data.temperature}°C</h3>
</div>

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50 text-sm">Humidity</p>
<h3 className="text-3xl font-bold mt-2">{data.humidity}%</h3>
</div>

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50 text-sm">Wind Speed</p>
<h3 className="text-3xl font-bold mt-2">{data.windSpeed}</h3>
</div>

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50 text-sm">Cloud Cover</p>
<h3 className="text-3xl font-bold mt-2">{data.cloudCover}%</h3>
</div>

</div>
)}
</div>

<div className="border border-white/15 rounded-3xl p-8">

<p className="text-white/50">Predicted Solar Output</p>

<h2 className="text-7xl font-bold mt-4">
{data?.energy || '0'} kWh
</h2>

<div className="grid grid-cols-2 gap-4 mt-10">

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50">Efficiency</p>
<h3 className="text-3xl font-bold mt-2">{data?.efficiency || '0'}%</h3>
</div>

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50">Confidence</p>
<h3 className="text-3xl font-bold mt-2">{data?.confidence || '0'}%</h3>
</div>

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50">Weather</p>
<h3 className="text-2xl font-bold mt-2">{data?.weather || 'Normal'}</h3>
</div>

<div className="border border-white/10 p-5 rounded-2xl">
<p className="text-white/50">Production</p>
<h3 className="text-2xl font-bold mt-2">{data?.status || 'Stable'}</h3>
</div>

</div>
</div>
</div>

<div className="grid lg:grid-cols-3 gap-6 mt-6">
<DailyChart data={data?.dailyData || []}/>
<WeeklyChart data={data?.weeklyData || []}/>
<MonthlyChart data={data?.monthlyData || []}/>
</div>

</div>
</div>
)
}
