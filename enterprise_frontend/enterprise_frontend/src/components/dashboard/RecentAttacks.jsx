function RecentAttacks(){

const attacks=[

{

country:"Russia",

target:"India",

type:"Ransomware"

},

{

country:"China",

target:"USA",

type:"SQL Injection"

},

{

country:"North Korea",

target:"Germany",

type:"APT"

},

{

country:"Brazil",

target:"Japan",

type:"Malware"

}

];

return(

<div

style={{

background:"#1E293B",

padding:"30px",

borderRadius:"20px",

marginTop:"35px",

color:"white"

}}

>

<h2>

Recent Global Threats

</h2>

<br/>

{

attacks.map((item,index)=>(

<div

key={index}

style={{

display:"flex",

justifyContent:"space-between",

padding:"15px",

borderBottom:"1px solid #334155"

}}

>

<div>

🌍 {item.country}

</div>

<div>

➡️

</div>

<div>

{item.target}

</div>

<div>

{item.type}

</div>

</div>

))

}

</div>

)

}

export default RecentAttacks;