import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer } from 'recharts'

export default function WeeklyChart({data}){
return(
<div className="border border-white/15 rounded-3xl p-6 h-[320px]">
<h2 className="text-2xl font-bold mb-5">Weekly Forecast</h2>
<ResponsiveContainer width="100%" height="85%">
<BarChart data={data}>
<XAxis dataKey="day" stroke="white"/>
<YAxis stroke="white"/>
<Tooltip/>
<Bar dataKey="energy" fill="#ffffff"/>
</BarChart>
</ResponsiveContainer>
</div>
)
}
