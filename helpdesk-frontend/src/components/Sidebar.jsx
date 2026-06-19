import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

function Sidebar({ sidebarOpen }) {

    const [ticketMenu, setTicketMenu] = useState(false);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const role = user?.role;

    return (
        <div
            className="sidebar text-white"
            style={{
                width: sidebarOpen ? "250px" : "70px",
                transition: "all 0.3s ease"
            }}
        >

            {/* Logo */}

            <div className="p-3 border-bottom">

                {
                    sidebarOpen
                        ? (
                            <span className="brand">
                                HelpDesk Pro
                            </span>
                        )
                        : (
                            <span className="brand">
                                HP
                            </span>
                        )
                }

            </div>

            <ul className="nav flex-column p-2">

                {/* Dashboard */}

                <li className="nav-item">

                    <NavLink
                        to="/dashboard"
                        className="nav-link"
                    >
                        <i className="fas fa-tachometer-alt me-2"></i>

                        {
                            sidebarOpen &&
                            "Dashboard"
                        }

                    </NavLink>

                </li>

                {/* Tickets */}

                <li className="nav-item">

                    <button
                        className="nav-link border-0 bg-transparent text-start w-100 d-flex justify-content-between align-items-center"
                        onClick={() => setTicketMenu(!ticketMenu)}
                    >

                        <span>

                            <i className="fas fa-ticket-alt me-2"></i>

                            {
                                sidebarOpen &&
                                "Tickets"
                            }

                        </span>

                        {
                            sidebarOpen &&
                            (
                                ticketMenu
                                    ? <FaChevronDown size={12} />
                                    : <FaChevronRight size={12} />
                            )
                        }

                    </button>

                    {
                        ticketMenu && sidebarOpen && (

                            <ul className="nav flex-column ms-4">

                                {/* ADMIN */}

                                {
                                    role === "admin" && (
                                        <>
                                            <li className="nav-item">

                                                <NavLink
                                                    to="/tickets"
                                                    className="nav-link"
                                                >
                                                    All Tickets
                                                </NavLink>

                                            </li>

                                            <li className="nav-item">

                                                <NavLink
                                                    to="/tickets/create"
                                                    className="nav-link"
                                                >
                                                    Create Ticket
                                                </NavLink>

                                            </li>
                                        </>
                                    )
                                }

                                {/* USER */}

                                {
                                    role === "user" && (
                                        <>
                                            <li className="nav-item">

                                                <NavLink
                                                    to="/tickets"
                                                    className="nav-link"
                                                >
                                                    My Tickets
                                                </NavLink>

                                            </li>

                                            <li className="nav-item">

                                                <NavLink
                                                    to="/tickets/create"
                                                    className="nav-link"
                                                >
                                                    Create Ticket
                                                </NavLink>

                                            </li>
                                        </>
                                    )
                                }

                                {/* AGENT */}

                                {
                                    role === "agent" && (
                                        <>
                                            <li className="nav-item">

                                                <NavLink
                                                    to="/tickets"
                                                    className="nav-link"
                                                >
                                                    Assigned Tickets
                                                </NavLink>

                                            </li>
                                        </>
                                    )
                                }

                            </ul>

                        )
                    }

                </li>

                {/* Users */}

                {
                    role === "admin" && (

                        <li className="nav-item">

                            <NavLink
                                to="/users"
                                className="nav-link"
                            >
                                <i className="fas fa-users me-2"></i>

                                {
                                    sidebarOpen &&
                                    "Users"
                                }

                            </NavLink>

                        </li>

                    )
                }

                {/* Categories */}
                {
                    role === "admin" && (

                        <li className="nav-item">

                            <NavLink
                                to="/categories"
                                className="nav-link"
                            >
                                <i className="fas fa-folder me-2"></i>

                                {
                                    sidebarOpen &&
                                    "Categories"
                                }

                            </NavLink>

                        </li>

                    )
                }

                {/* Reports */}

                {
                    role === "admin" && (

                        <li className="nav-item">

                            <NavLink
                                to="/reports"
                                className="nav-link"
                            >
                                <i className="fas fa-chart-bar me-2"></i>

                                {
                                    sidebarOpen &&
                                    "Reports"
                                }

                            </NavLink>

                        </li>

                    )
                }

                {/* Settings */}

                {
                    role === "admin" && (

                        <li className="nav-item">

                            <NavLink
                                to="/settings"
                                className="nav-link"
                            >
                                <i className="fas fa-cog me-2"></i>

                                {
                                    sidebarOpen &&
                                    "Settings"
                                }

                            </NavLink>

                        </li>

                    )
                }

            </ul>

        </div>
    );
}

export default Sidebar;