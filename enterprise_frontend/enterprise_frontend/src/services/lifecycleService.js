import axios from "axios";

const API = "http://127.0.0.1:8000";

export const getLifecycle = (incidentId) =>
    axios.get(`${API}/lifecycle/${incidentId}`);