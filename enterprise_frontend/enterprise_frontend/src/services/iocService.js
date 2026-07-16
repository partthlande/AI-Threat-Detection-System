import axios from "axios";

const API = "http://127.0.0.1:8000";

export const addIOC = (data) =>
    axios.post(`${API}/ioc/add`, data);

export const getIOC = (incidentId) =>
    axios.get(`${API}/ioc/${incidentId}`);