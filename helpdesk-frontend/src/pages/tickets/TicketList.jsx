import AdminLayout from "../../layouts/AdminLayout";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import Swal from "sweetalert2";
function TicketList() {
const user = JSON.parse(
    localStorage.getItem("user")
);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadTickets();
    }, []);

    const loadTickets = async () => {

        try {

            const user = JSON.parse(
                localStorage.getItem("user")
            );

            const response = await api.get(
                `/tickets?user_id=${user.id}&role=${user.role}`
            );

            setTickets(response.data.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }
    };

    const handleDelete = async (id) => {

        const result = await Swal.fire({
            title: "Delete Ticket?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Delete",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#dc3545"
        });

        if (!result.isConfirmed) {
            return;
        }

        try {

            await api.delete(`/tickets/${id}`);

            setTickets(
                tickets.filter(
                    ticket => ticket.id !== id
                )
            );

            Swal.fire({
                icon: "success",
                title: "Deleted",
                text: "Ticket deleted successfully"
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Unable to delete ticket"
            });

        }
    };

    const filteredTickets = tickets.filter((ticket) => {

        const matchesSearch =
            ticket.subject
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === ""
                ? true
                : ticket.status === statusFilter;

        const matchesPriority =
            priorityFilter === ""
                ? true
                : ticket.priority === priorityFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority
        );
    });

    const getPriorityClass = (priority) => {

        switch (priority) {

            case "critical":
                return "text-danger fw-bold";

            case "high":
                return "text-danger";

            case "medium":
                return "text-warning";

            case "low":
                return "text-success";

            default:
                return "text-secondary";
        }
    };

    const getStatusClass = (status) => {

        switch (status) {

            case "open":
                return "text-primary";

            case "in_progress":
                return "text-warning";

            case "resolved":
                return "text-success";

            case "closed":
                return "text-secondary";

            default:
                return "text-dark";
        }
    };

    return (
        <AdminLayout>

            <div className="card border-0 shadow-sm">

                {/* Header */}

                <div className="card-header ">

                    <div className="d-flex justify-content-between align-items-center">

                        <div>

                         <h2>
    {
        user?.role === "admin"
            ? "All Tickets"
            : user?.role === "agent"
            ? "Assigned Tickets"
            : "My Support Tickets"
    }
</h2>

<p className="text-muted">

    {
        user?.role === "admin"
            ? "Manage all support tickets"
            : user?.role === "agent"
            ? "Manage assigned tickets"
            : "Track your support requests"
    }

</p>

                        </div>

                       {
    user?.role !== "agent" && (

        <Link
            to="/tickets/create"
            className="btn btn-primary"
        >
            + New Ticket
        </Link>

    )
}

                    </div>

                </div>

                {/* Search Filters */}

                <div className="card-body">

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search tickets..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-3">

                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                            >

                                <option value="">
                                    All Status
                                </option>

                                <option value="open">
                                    Open
                                </option>

                                <option value="in_progress">
                                    In Progress
                                </option>

                                <option value="resolved">
                                    Resolved
                                </option>

                                <option value="closed">
                                    Closed
                                </option>

                            </select>

                        </div>

                        <div className="col-md-3">

                            <select
                                className="form-select"
                                value={priorityFilter}
                                onChange={(e) =>
                                    setPriorityFilter(e.target.value)
                                }
                            >

                                <option value="">
                                    All Priority
                                </option>

                                <option value="low">
                                    Low
                                </option>

                                <option value="medium">
                                    Medium
                                </option>

                                <option value="high">
                                    High
                                </option>

                                <option value="critical">
                                    Critical
                                </option>

                            </select>

                        </div>

                    </div>

                    {/* Table */}

                    {
                        loading ? (

                            <div className="text-center py-5">

                                <div className="spinner-border text-primary"></div>

                            </div>

                        ) : (

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-light">

                                        <tr>

                                            <th>Ticket No</th>
                                            <th>Subject</th>
                                            <th>Category</th>
                                            <th>Priority</th>
                                            <th>Status</th>
                                            <th>Created</th>
                                            <th width="80">
                                                Actions
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {
                                            filteredTickets.length > 0 ? (

                                                filteredTickets.map((ticket) => (

                                                    <tr key={ticket.id}>

                                                        <td>

                                                            <Link
                                                                to={`/tickets/view/${ticket.id}`}
                                                                className="text-decoration-none fw-semibold"
                                                            >
                                                                {ticket.ticket_no}
                                                            </Link>

                                                        </td>

                                                        <td>
                                                            {ticket.subject}
                                                        </td>

                                                        <td>
                                                            {ticket.category?.name}
                                                        </td>

                                                        <td>

                                                            <span
                                                                className={
                                                                    getPriorityClass(
                                                                        ticket.priority
                                                                    )
                                                                }
                                                            >
                                                                ● {ticket.priority}
                                                            </span>

                                                        </td>

                                                        <td>

                                                            <span
                                                                className={
                                                                    getStatusClass(
                                                                        ticket.status
                                                                    )
                                                                }
                                                            >
                                                                ● {ticket.status.replace("_", " ")}
                                                            </span>

                                                        </td>

                                                        <td>

                                                            {
                                                                new Date(
                                                                    ticket.created_at
                                                                ).toLocaleDateString()
                                                            }

                                                        </td>

                                                        <td>

                                                            <div className="dropdown">

                                                                <button
                                                                    className="btn btn-sm btn-light"
                                                                    data-bs-toggle="dropdown"
                                                                >
                                                                    <i className="fas fa-ellipsis-v"></i>
                                                                </button>

                                                               <ul className="dropdown-menu">

    {/* View - Sabko */}

    <li>

        <button
            className="dropdown-item"
            onClick={() =>
                navigate(`/tickets/view/${ticket.id}`)
            }
        >
            <i className="fas fa-eye me-2"></i>
            View
        </button>

    </li>

    {/* Edit - Admin + Agent */}

    {
        (user?.role === "admin" ||
         user?.role === "agent") && (

            <li>

                <button
                    className="dropdown-item"
                    onClick={() =>
                        navigate(`/tickets/edit/${ticket.id}`)
                    }
                >
                    <i className="fas fa-edit me-2"></i>
                    Edit
                </button>

            </li>

        )
    }

    {/* Delete - Sirf Admin */}

    {
        user?.role === "admin" && (

            <li>

                <button
                    className="dropdown-item text-danger"
                    onClick={() =>
                        handleDelete(ticket.id)
                    }
                >
                    <i className="fas fa-trash me-2"></i>
                    Delete
                </button>

            </li>

        )
    }

</ul>

                                                            </div>

                                                        </td>

                                                    </tr>

                                                ))

                                            ) : (

                                                <tr>

                                                    <td
                                                        colSpan="7"
                                                        className="text-center text-muted py-4"
                                                    >
                                                        No Tickets Found
                                                    </td>

                                                </tr>

                                            )
                                        }

                                    </tbody>

                                </table>

                            </div>

                        )
                    }

                </div>

                {/* Footer */}

                <div className="card-footer bg-white">

                    <small className="text-muted">
                        Showing {filteredTickets.length} tickets
                    </small>

                </div>

            </div>

        </AdminLayout>
    );
}

export default TicketList;