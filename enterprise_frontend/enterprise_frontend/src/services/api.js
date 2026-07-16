import axios from "axios";

const API = axios.create({

    baseURL: "http://127.0.0.1:8000"

});

export default API;
export const getAttackSource = (incidentId) =>
    axios.get(`${API_URL}/attack-source/${incidentId}`);