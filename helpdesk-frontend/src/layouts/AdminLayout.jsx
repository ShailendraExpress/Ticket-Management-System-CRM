import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AdminLayout({ children }) {

    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="d-flex">

            <Sidebar sidebarOpen={sidebarOpen} />

            <div className="content-area flex-grow-1">

                <Navbar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                <div className="p-4">
                    {children}
                </div>

            </div>

        </div>
    );
}

export default AdminLayout;