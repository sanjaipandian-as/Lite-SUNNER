import { AreaChart,Area,XAxis,YAxis,Tooltip,ResponsiveContainer } from 'recharts'

export default function MonthlyChart({data}){
return(
<div className="border border-white/15 rounded-3xl p-6 h-[320px]">
<h2 className="text-2xl font-bold mb-5">Monthly Forecast</h2>
<ResponsiveContainer width="100%" height="85%">
<AreaChart data={data}>
<XAxis dataKey="week" stroke="white"/>
<YAxis stroke="white"/>
<Tooltip/>
<Area type="monotone" dataKey="energy" stroke="#ffffff" fill="#ffffff22" strokeWidth={3}/>
</AreaChart>
</ResponsiveContainer>
</div>
)
}
