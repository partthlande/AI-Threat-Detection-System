import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import IncidentPage from "./pages/IncidentPage";

function App() {

    return (

        <BrowserRouter>

            <MainLayout>

                <Routes>

                    <Route path="/" element={<Dashboard />} />

                    <Route path="/incidents" element={<IncidentPage />} />

                </Routes>

            </MainLayout>

        </BrowserRouter>

    );

}

export default App;