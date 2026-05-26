import { LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer } from 'recharts'

export default function DailyChart({data}){
return(
<div className="border border-white/15 rounded-3xl p-6 h-[320px]">
<h2 className="text-2xl font-bold mb-5">Daily Forecast</h2>
<ResponsiveContainer width="100%" height="85%">
<LineChart data={data}>
<XAxis dataKey="time" stroke="white"/>
<YAxis stroke="white"/>
<Tooltip/>
<Line type="monotone" dataKey="energy" stroke="#ffffff" strokeWidth={3}/>
</LineChart>
</ResponsiveContainer>
</div>
)
}
