import IncidentDetails from "../components/incidents/IncidentDetails";
import IncidentTable from "../components/incidents/IncidentTable";

function IncidentPage(){

    return(

        <div>

            <h1

                style={{

                    color:"white",

                    marginBottom:"25px"

                }}

            >

                Incident Management

            </h1>

            <IncidentDetails/>

            <IncidentTable/>

        </div>

    );

}

export default IncidentPage;