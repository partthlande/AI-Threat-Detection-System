import axios from "axios";

const API = "http://127.0.0.1:8000";

export const captureAttackSource = (data) =>
    axios.post(`${API}/attack-source/capture`, data);

export const getAttackSource = (incidentId) =>
    axios.get(`${API}/attack-source/${incidentId}`);