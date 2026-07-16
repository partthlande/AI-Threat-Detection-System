import axios from "axios";

const API="http://127.0.0.1:8000";

export const isolate=(id)=>
axios.post(`${API}/response/isolate/${id}`);

export const blockIP=(id)=>
axios.post(`${API}/response/block-ip/${id}`);

export const escalate=(id)=>
axios.post(`${API}/response/escalate/${id}`);

export const closeIncident=(id)=>
axios.post(`${API}/response/close/${id}`);

export const reopenIncident=(id)=>
axios.post(`${API}/response/reopen/${id}`);

import{

isolate,

blockIP,

escalate,

closeIncident,

reopenIncident

}

from "../../services/responseService";

const isolateMachine=async()=>{

await isolate(incident.incident_id);

alert("Host Isolated");

}