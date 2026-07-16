import API from "../../services/api";




function IncidentDrawer({

    incident,

    onClose

}) {

    if (!incident) return null;

const [timeline, setTimeline] = useState([]);

const [lifecycle, setLifecycle] = useState([]);

const [activities, setActivities] = useState([]);

const [note, setNote] = useState("");

const [notes, setNotes] = useState([]);

const [iocs, setIOCs] = useState([]);

const [iocType, setIOCType] = useState("");

const [iocValue, setIOCValue] = useState("");

const [intel, setIntel] = useState(null);

const [summary, setSummary] = useState(null);

const [recommendation, setRecommendation] = useState(null);

const [attackSource, setAttackSource] = useState(null);

const [ticket, setTicket] = useState(null);

const [mitre, setMitre] = useState(null);

const [executiveReport, setExecutiveReport] = useState(null);

const [analytics, setAnalytics] = useState(null);

const [loading, setLoading] = useState(false);

const [error, setError] = useState(null);


useEffect(() => {




getLifecycle(incident.incident_id)
.then(res=>{
    setLifecycle(res.data);
})
.catch(()=>{});
getIOC(incident.incident_id)
.then(res=>{
    setIOCs(res.data);
})
.catch(()=>{});
getNotes(incident.incident_id)
.then((res) => {
    setNotes(res.data);
})
.catch(() => {});
getAttackSource(incident.incident_id)
    .then(res => {
        setAttackSource(res.data);
})
    .catch(() => {});
API.get(

`/investigation/${incident.incident_id}`

)

.then((res)=>{

setNotes(res.data);

});
API.get(

`/recommendation/${incident.incident_id}`

)

.then((res)=>{

setRecommendation(res.data);

})

.catch((err)=>{

console.log(err);

});
API.get(

`/summary/${incident.incident_id}`

)

.then((res)=>{

setSummary(res.data);

});

API.get(`/threat-intel/${incident.incident_id}`)

.then((res)=>{

setIntel(res.data);

});

API.get(

`/ioc/${incident.incident_id}`

)

.then((res)=>{

setIOCs(res.data);

});
    API.get(

`/investigation/notes/${incident.incident_id}`

)

.then((res)=>{

setNotes(res.data);

});
    if (!incident) return;

    API.get(`/timeline/${incident.incident_id}`)

        .then((res) => {

            setTimeline(res.data);

        })

        .catch((err) => {

            console.log(err);

        });
        API.get(`/lifecycle/${incident.incident_id}`)

.then((res)=>{

    setLifecycle(res.data);

})

.catch((err)=>{

    console.log(err);

});
API.get(`/analyst/${incident.incident_id}`)

.then((res)=>{

    setActivities(res.data);

})

.catch((err)=>{

    console.log(err);

});
}, [incident]);
const isolateHost = async () => {

    try {

        await API.post(

            `/response/isolate/${incident.incident_id}`

        );

        alert("Host Isolated Successfully");

        window.location.reload();

    }

    catch (err) {

        console.log(err);

        alert("Unable to Isolate Host");

    }

};


const blockIP = async () => {

    try {

        await API.post(

            `/response/block-ip/${incident.incident_id}`

        );

        alert("IP Blocked Successfully");

        window.location.reload();

    }

    catch (err) {

        console.log(err);

        alert("Unable to Block IP");

    }

};


const escalateIncident = async () => {

    try {

        await API.post(

            `/response/escalate/${incident.incident_id}`

        );

        alert("Incident Escalated");

        window.location.reload();

    }

    catch (err) {

        console.log(err);

        alert("Unable to Escalate");

    }

};
const saveInvestigationNote = async () => {

    if (!note.trim()) return;

    try {

        await addNote({

            incident_id: incident.incident_id,

            analyst: "Senior Analyst",

            note: note

        });

        setNote("");

        const res = await getNotes(
            incident.incident_id
        );

        setNotes(res.data);

    } catch (err) {

        console.log(err);

    }

};
    return (

        <div

            style={{

                position: "fixed",

                right: 0,

                top: 0,

                width: "480px",

                height: "100vh",

                background: "#111827",

                borderLeft: "1px solid #334155",

                padding: "30px",

                color: "white",

                overflowY: "auto",

                zIndex: 999

            }}

        >

            <button

                onClick={onClose}

                style={{

                    background: "#EF4444",

                    color: "white",

                    border: "none",

                    padding: "10px 18px",

                    borderRadius: "10px",

                    cursor: "pointer",

                    marginBottom: "25px"

                }}

            >

                Close

            </button>

            <h2>

                Incident #{incident.incident_id}

            </h2>

            <hr />

            <br />

            <p>

                <b>Prediction</b>

            </p>

            <h3>

                {incident.prediction}

            </h3>

            <br />

            <p>

                <b>Risk Level</b>

            </p>

            <h3>

                {incident.risk_level}

            </h3>

            <br />

            <p>

                <b>Status</b>

            </p>

            <h3>

                {incident.status}

            </h3>

            <br />

            <p>

                <b>Priority</b>

            </p>

            <h3>

                {incident.priority}

            </h3>

            <br />

            <p>

                <b>Assigned Analyst</b>
                <hr/>

<br/>

<h2>

AI Incident Summary

</h2>

<div

style={{

background:"#1E293B",

padding:"20px",

borderRadius:"15px",

marginTop:"15px"

}}

>

{

summary ?

summary.summary

:

"No AI Summary Available"

}

</div>

            </p>

            <h3>

                {incident.assigned_analyst}

            </h3>
                <hr />

<br />
<hr />

<br />
<hr />

<br />

<h2>Threat Intelligence</h2>

<div
style={{
background:"#1E293B",
padding:"20px",
borderRadius:"15px",
marginTop:"15px"
}}
>

{
intel ?

<>

<p><b>IP Address</b></p>
<p>{intel.ip_address}</p>

<br/>

<p><b>Country</b></p>
<p>{intel.country}</p>

<br/>

<p><b>City</b></p>
<p>{intel.city}</p>

<br/>

<p><b>Reputation</b></p>
<p>{intel.reputation}</p>

<br/>

<p><b>Confidence</b></p>
<p>{intel.confidence}%</p>

<br/>

<p><b>Threat Source</b></p>
<p>{intel.threat_source}</p>

</>

:

<p>No Threat Intelligence Found</p>

}

</div>
<hr />

<br />

<h2>

Investigation Timeline

</h2>

<div

style={{

background:"#1E293B",

borderRadius:"15px",

padding:"20px",

marginTop:"15px"

}}

>

{

timeline.length===0

?

<p>No Timeline Found</p>

:

timeline.map((item,index)=>(

<div

key={index}

style={{

padding:"12px",

borderBottom:"1px solid #334155"

}}

>

🟢 {item.event}

</div>

))

}

</div>
<hr/>

<br/>

<h2>

Incident Lifecycle

</h2>

<div

style={{

background:"#1E293B",

padding:"20px",

borderRadius:"15px",

marginTop:"15px"

}}

>

{

lifecycle.length===0

?

<p>No Lifecycle Found</p>

:

lifecycle.map((item,index)=>(

<div

key={index}

style={{

padding:"15px",

borderBottom:"1px solid #334155"

}}

>

<div

style={{

fontWeight:"bold",

color:"#38BDF8"

}}

>

{item.stage}

</div>
{
lifecycle.map(item=>(
<div key={item.lifecycle_id}>

Stage :
{item.stage}

<br/>

Status :
{item.status}

<br/>

Time :
{item.created_at}

</div>
))
} 

<div>

Updated By :

{item.updated_by}

</div>

<div>

Remarks :

{item.remarks}

</div>

</div>

))

}

</div>
<hr />

<br />
<hr/>

<br/>

<h2>

Analyst Activity

</h2>

<div

style={{

background:"#1E293B",

padding:"20px",

borderRadius:"15px",

marginTop:"15px"

}}

>

{

activities.length===0

?

<p>No Analyst Activity</p>

:

activities.map((item,index)=>(

<div

key={index}

style={{

padding:"15px",

borderBottom:"1px solid #334155"

}}

>

<div

style={{

fontWeight:"bold",

color:"#38BDF8"

}}

>

{item.analyst}

</div>

<div>

{item.activity}

</div>

</div>

))

}

</div>
<h3 style={{ marginTop: "25px" }}>
Investigation Notes
</h3>

<textarea
    rows="4"
    value={note}
    onChange={(e) => setNote(e.target.value)}
    placeholder="Write investigation findings..."
    style={{
        width: "100%",
        padding: "10px",
        borderRadius: "8px"
    }}
/>

<button
    onClick={saveInvestigationNote}
    style={{
        marginTop: "10px"
    }}
>
Save Note
</button>
<div style={{ marginTop: "20px" }}>

{
notes.map((item) => (

<div
key={item.note_id}
style={{

padding:"12px",

marginBottom:"10px",

background:"#20242d",

borderRadius:"8px"

}}
>

<strong>{item.analyst}</strong>

<br/>

{item.note}

<br/>

<small>

{item.created_at}

</small>

</div>

))
}

</div>
<h3>

Previous Notes

</h3>

{

notes.map((item,index)=>(

<div

key={index}

style={{

background:"#1E293B",

padding:"15px",

marginTop:"10px",

borderRadius:"10px"

}}

>

<b>{item.analyst}</b>

<br/>

{item.note}

</div>

))
}
<hr />

<br />

<h2>

Indicators of Compromise

</h2>

<div

style={{

background:"#1E293B",

padding:"20px",

borderRadius:"15px",

marginTop:"15px"

}}

>

{

iocs.length===0

?

<p>No IOC Found</p>

:

iocs.map((ioc,index)=>(

<div

key={index}

style={{

padding:"15px",

borderBottom:"1px solid #334155"

}}

>

<div

style={{

fontWeight:"bold",

color:"#38BDF8"

}}

>

{ioc.ioc_type}

</div>

<div>

{ioc.ioc_value}

</div>

<div

style={{

color:"#EF4444"

}}

>

{ioc.severity}

</div>

</div>

))

}

</div>
<hr />

<br />

<h2>

Response Actions

</h2>

<div

style={{

display:"grid",

gridTemplateColumns:"1fr 1fr",

gap:"15px",

marginTop:"20px"

}}

>

<button

style={{

padding:"14px",

background:"#EF4444",

color:"white",

border:"none",

borderRadius:"10px",

cursor:"pointer"

}}

>

Isolate Host

</button>

<button



onClick={isolateHost}

style={{

padding:"14px",

background:"#EF4444",

color:"white",

border:"none",

borderRadius:"10px",

cursor:"pointer"

}}

>

Isolate Host

</button>


<button

    onClick={closeIncident}

    style={{

        padding:"14px",

        background:"#10B981",

        color:"white",

        border:"none",

        borderRadius:"10px",

        cursor:"pointer"

    }}

>

    Close Incident

</button>

<button

style={{

padding:"14px",

background:"#F59E0B",

color:"white",

border:"none",

borderRadius:"10px",

cursor:"pointer"

}}

>

Escalate

</button>
<button

    onClick={reopenIncident}

    style={{

        padding:"14px",

        background:"#3B82F6",

        color:"white",

        border:"none",

        borderRadius:"10px",

        cursor:"pointer"

    }}

>

    Reopen

</button>

</div>



<h2>


MITRE ATT&CK

</h2>

<div

    style={{

        background:"#1E293B",

        padding:"20px",

        borderRadius:"15px",

        marginTop:"15px"

    }}

>

Technique

T1190

<br/>

Exploit Public Facing Application

</div>
<h3>Attack Source</h3>

{attackSource ? (
<div>

<p><b>IP:</b> {attackSource.ip_address}</p>

<p><b>Country:</b> {attackSource.country}</p>

<p><b>City:</b> {attackSource.city}</p>

<p><b>Latitude:</b> {attackSource.latitude}</p>

<p><b>Longitude:</b> {attackSource.longitude}</p>

<p><b>ISP:</b> {attackSource.isp}</p>

<p><b>Browser:</b> {attackSource.browser}</p>

<p><b>Operating System:</b> {attackSource.operating_system}</p>

</div>
) : (

<p>No attack source available.</p>

)}
<h3
    style={{
        marginTop: "25px"
    }}
>
    AI Recommendation
</h3>
<div

style={{

background:"#1E293B",

padding:"20px",

borderRadius:"15px",

marginTop:"15px"

}}

>

{

recommendation ?

<pre

style={{

whiteSpace:"pre-wrap",

fontFamily:"inherit",

margin:0,

color:"white"

}}

>

{recommendation.recommendation}

</pre>

:

"No Recommendation Generated"

}

</div>
    <h3 style={{marginTop:"25px"}}>
Attack Source Intelligence
</h3>

<div className="drawer-card">

<p><strong>IP Address:</strong> {attackSource?.ip_address}</p>

<p><strong>Country:</strong> {attackSource?.country}</p>

<p><strong>City:</strong> {attackSource?.city}</p>

<p><strong>ISP:</strong> {attackSource?.isp}</p>

<p><strong>Hostname:</strong> {attackSource?.hostname}</p>

<p><strong>Browser:</strong> {attackSource?.browser}</p>

<p><strong>Operating System:</strong> {attackSource?.operating_system}</p>

<p><strong>User Agent:</strong> {attackSource?.user_agent}</p>

<p><strong>Captured:</strong> {attackSource?.captured_at}</p>

</div>
        </div>

    );

}

export default IncidentDrawer;

const closeIncident = async () => {

    try {

        await API.post(
            `/response/close/${incident.incident_id}`
        );

        alert("Incident Closed");

        window.location.reload();

    }

    catch (err) {

        console.log(err);

        alert("Unable to Close Incident");

    }

};


const reopenIncident = async () => {

    try {

        await API.post(
            `/response/reopen/${incident.incident_id}`
        );

        alert("Incident Reopened");

        window.location.reload();

    }

    catch (err) {

        console.log(err);

        alert("Unable to Reopen Incident");

    }

};
const saveNotes=async()=>{

await API.post(

"/investigation/notes",

{

incident_id:incident.incident_id,

analyst:"SOC Analyst",

note:note

}

);

alert("Notes Saved");

window.location.reload();

}

const saveNote=async()=>{

await API.post(

"/investigation/add",

{

incident_id:incident.incident_id,

analyst:"SOC Analyst",

note:note

}

);

alert("Note Saved");

window.location.reload();

}

const saveIOC = async () => {

    await addIOC({

        incident_id: incident.incident_id,

        ioc_type: iocType,

        ioc_value: iocValue,

        severity: incident.risk_level

    });

    setIOCType("");

    setIOCValue("");

    const res = await getIOC(incident.incident_id);

    setIOCs(res.data);

}