import {

LineChart,
Line,
CartesianGrid,
XAxis,
YAxis,
Tooltip

} from "recharts";

const data=[

{day:"Mon",threats:20},

{day:"Tue",threats:30},

{day:"Wed",threats:18},

{day:"Thu",threats:45},

{day:"Fri",threats:38},

{day:"Sat",threats:50},

{day:"Sun",threats:42}

];

function ThreatTrend(){

return(

<div

style={{

background:"#1E293B",

borderRadius:"20px",

padding:"25px"

}}

>

<h2

style={{

color:"white"

}}

>

📈 Weekly Threat Trend

</h2>

<LineChart

width={500}

height={280}

data={data}

>

<CartesianGrid stroke="#334155"/>

<XAxis dataKey="day"/>

<YAxis/>

<Tooltip/>

<Line

type="monotone"

dataKey="threats"

stroke="#3B82F6"

strokeWidth={4}

/>

</LineChart>

</div>

)

}

export default ThreatTrend;