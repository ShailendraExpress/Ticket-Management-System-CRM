import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import {
    Pie
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function Dashboard() {

    const user = JSON.parse(
        localStorage.getItem("user")
    );
    const role = user?.role;
    const [stats, setStats] = useState({});

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await api.get(
                `/dashboard/stats?user_id=${user.id}&role=${user.role}`
            );
            setStats(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }
    };

    if (loading) {

        return (

            <AdminLayout>

                <div className="text-center">

                    <div className="spinner-border text-primary"></div>

                </div>

            </AdminLayout>

        );
    }


    const statusChartData = {

        labels: [
            "Open",
            "In Progress",
            "Closed"
        ],

        datasets: [
            {
                data: [

                    stats.openTickets || 0,

                    stats.inProgressTickets || 0,

                    stats.closedTickets || 0

                ],

                backgroundColor: [

                    "#0d6efd",

                    "#ffc107",

                    "#198754"

                ]

            }
        ]
    };

    const chartOptions = {

        plugins: {

            legend: {

                position: "bottom"

            }

        }

    };
    return (

        <AdminLayout>

            <div className="mb-4">

                <h2>
                    {
                        role === "user"
                            ? "My Dashboard"
                            : "Dashboard"
                    }
                </h2>

                <p className="text-muted">

                    {
                        role === "user"
                            ? "Track your support requests"
                            : "Helpdesk Overview"
                    }

                </p>
            </div>

            <div className="row">

                <div className="col-md-3">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body">

                            <h6 className="text-muted">
                                {
                                    role === "user"
                                        ? "My Tickets"
                                        : "Total Tickets"
                                }

                            </h6>

                            <h2>
                                {stats.totalTickets}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body">

                            <h6 className="text-muted">
                                Open Tickets
                            </h6>

                            <h2>
                                {stats.openTickets}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body">

                            <h6 className="text-muted">
                                In Progress
                            </h6>

                            <h2>
                                {
                                    stats.inProgressTickets
                                }
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body">

                            <h6 className="text-muted">
                                Closed Tickets
                            </h6>

                            <h2>
                                {stats.closedTickets}
                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            <div className="row mt-4">


                <div className="row mt-4">
                    <div className="col-md-6">

                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">
                                    My Recent Tickets
                                </h5>
                            </div>

                            <div className="card-body">

                                {
                                    stats.recentTickets?.map(ticket => (

                                        <div
                                            key={ticket.id}
                                            className="d-flex justify-content-between border-bottom py-2"
                                        >
                                            <span>
                                                {ticket.ticket_no}
                                            </span>

                                            <span
                                                className={`badge ${ticket.status === "open"
                                                        ? "bg-primary"
                                                        : ticket.status === "closed"
                                                            ? "bg-success"
                                                            : "bg-warning"
                                                    }`}
                                            >
                                                {ticket.status}
                                            </span>

                                        </div>

                                    ))
                                }

                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">

                        <div className="card border-0 shadow-sm">
                            {
                                role === "admin" && (
                                    <>
                                        <div className="card-header bg-white">

                                            <h5 className="mb-0">
                                                Ticket Status
                                            </h5>

                                        </div>



                                        <div className="card-body" style={{
                                            width: "500px",
                                            height: "500px",
                                            margin: "0 auto"
                                        }}>

                                            <Pie
                                                data={statusChartData}
                                                options={chartOptions}
                                            />

                                        </div>
                                    </>

                                )}

                        </div>

                    </div>



                </div>

            </div>

        </AdminLayout>

    );
}

export default Dashboard;