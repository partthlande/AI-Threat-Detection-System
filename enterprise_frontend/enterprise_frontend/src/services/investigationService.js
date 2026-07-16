import axios from "axios";

const API = "http://127.0.0.1:8000";

export const addNote = (data) =>
    axios.post(`${API}/investigation/add`, data);

export const getNotes = (incidentId) =>
    axios.get(`${API}/investigation/${incidentId}`);