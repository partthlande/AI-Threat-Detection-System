import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {

    return (

        <div

            style={{

                display: "flex",

                background: "#0F172A",

                minHeight: "100vh"

            }}

        >

            <Sidebar />

            <div

                style={{

                    flex: 1,

                    display: "flex",

                    flexDirection: "column"

                }}

            >

                <Navbar />

                <div

                    style={{

                        padding: "30px",

                        flex: 1,

                        overflowY: "auto"

                    }}

                >

                    {children}

                </div>

            </div>

        </div>

    );

}

export default MainLayout;