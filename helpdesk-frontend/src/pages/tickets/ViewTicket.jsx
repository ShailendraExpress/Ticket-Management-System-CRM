import AdminLayout from "../../layouts/AdminLayout";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";
import Toast from "../../utils/toast";
import "react-toastify/dist/ReactToastify.css";



function ViewTicket() {


    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const role = user?.role;

    const { id } = useParams();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [replyMessage, setReplyMessage] = useState("");
    const [sending, setSending] = useState(false);


    const [agents, setAgents] = useState([]);
    const [assignedTo, setAssignedTo] = useState("");
    const [status, setStatus] = useState("");
    const [replyAction, setReplyAction] =
        useState("reply");

    const [actionType, setActionType] =
        useState("send");

    useEffect(() => {
        loadTicket();

        loadAgents();
    }, []);



    const loadTicket = async () => {

        try {



            const response = await api.get(`/tickets/${id}`);

            setTicket(response.data.data);
            setAssignedTo(
                response.data.data.assigned_to || ""
            );

            setStatus(
                response.data.data.status || "open"
            );

            if (response.data.data.status === "closed") {

                setActionType("closed");

            }

        } catch (error) {
            console.log(error);
            console.log(error.response);


        } finally {

            setLoading(false);

        }
    };

    const getButtonText = () => {

        switch (replyAction) {

            case "resolve":
                return "Reply & Resolve";

            case "close":
                return "Reply & Close";

            default:
                return "Reply";
        }

    };


    const getActionLabel = () => {

        switch (actionType) {

            case "resolved":
                return "Resolved";

            case "closed":
                return "Closed";

            case "sendclose":
                return "Send & Close";

            default:
                return "Send";
        }

    };
    const loadAgents = async () => {

        const response =
            await api.get("/agents");

        setAgents(response.data.data);
    };


    const updateProperties = async () => {

        try {

            await api.put(

                `/tickets/${ticket.id}`,

                {

                    ...ticket,

                    assigned_to: assignedTo,

                    status: status

                }

            );

            loadTicket();
            toast.success(
                "Ticket updated successfully"
            );

        } catch (error) {

            console.error(error);

        }

    };

    const changeStatus = async (
        newStatus
    ) => {

        try {

            setStatus(
                newStatus
            );

            await api.put(
                `/tickets/${ticket.id}`,
                {
                    ...ticket,
                    status:
                        newStatus,
                    assigned_to:
                        assignedTo
                }
            );

            await loadTicket();

            toast.success(
                "Status Updated"
            );

        } catch (error) {

            console.error(
                error
            );

            toast.error(
                "Failed"
            );
        }

    };

    const changeAgent = async (
        agentId
    ) => {

        try {

            setAssignedTo(
                agentId
            );

            await api.put(
                `/tickets/${ticket.id}`,
                {
                    ...ticket,
                    status,
                    assigned_to:
                        agentId
                }
            );

            await loadTicket();

            toast.success(
                "Agent Assigned"
            );

        } catch (error) {

            console.error(
                error
            );
        }

    };
    const sendReply = async () => {

        if (!replyMessage.trim()) {
            return;
        }

        try {

            setSending(true);

            await api.post("/ticket-replies", {

                ticket_id: ticket.id,

                message: replyMessage

            });
            toast.success(
                "Reply sent successfully"
            );

            setReplyMessage("");

            loadTicket();


        } catch (error) {

            console.error(error);

        } finally {

            setSending(false);

        }
    };

    const sendAndResolve = async () => {

        if (!replyMessage.trim()) return;

        try {

            setSending(true);

            await api.post(
                "/ticket-replies",
                {
                    ticket_id: ticket.id,
                    message: replyMessage
                }
            );

            await api.put(
                `/tickets/${ticket.id}`,
                {
                    ...ticket,
                    assigned_to: assignedTo,
                    status: "resolved"
                }
            );

            setReplyMessage("");

            await loadTicket();

            toast.success(
                "Reply sent and ticket resolved"
            );

        } catch (error) {

            console.error(error);

        } finally {

            setSending(false);

        }

    };

    const sendAndClose = async () => {

        if (!replyMessage.trim()) return;

        try {

            setSending(true);

            await api.post(
                "/ticket-replies",
                {
                    ticket_id: ticket.id,
                    message: replyMessage
                }
            );

            await api.put(
                `/tickets/${ticket.id}`,
                {
                    ...ticket,
                    assigned_to: assignedTo,
                    status: "closed"
                }
            );

            setReplyMessage("");

            await loadTicket();

            toast.success(
                "Reply sent and ticket closed"
            );

        } catch (error) {

            console.error(error);

        } finally {

            setSending(false);

        }



    };
    const reopenTicket = async () => {

        try {

            await api.put(
                `/tickets/${ticket.id}`,
                {
                    ...ticket,
                    assigned_to: assignedTo,
                    status: "open"
                }
            );

            await loadTicket();

            toast.success(
                "Ticket Reopened"
            );

        } catch (error) {

            console.error(error);

        }

    };



    const getStatusBadge = (status) => {

        switch (status) {

            case "open":
                return "bg-primary";

            case "in_progress":
                return "bg-warning text-dark";

            case "resolved":
                return "bg-success";

            case "closed":
                return "bg-secondary";

            default:
                return "bg-light text-dark";
        }
    };

    const getPriorityBadge = (priority) => {

        switch (priority) {

            case "low":
                return "bg-success";

            case "medium":
                return "bg-info";

            case "high":
                return "bg-warning text-dark";

            case "critical":
                return "bg-danger";

            default:
                return "bg-light text-dark";
        }
    };

    if (loading) {

        return (

            <AdminLayout>

                <div className="text-center py-5">

                    <div className="spinner-border text-primary"></div>

                </div>

            </AdminLayout>
        );
    }

    return (

        <AdminLayout>

            {/* Back Button */}

            <div className="mb-3">

                <Link
                    to="/tickets"
                    className="btn btn-link text-decoration-none px-0"
                >
                    <i className="fas fa-arrow-left me-2"></i>
                    Back to Tickets
                </Link>

            </div>

            {/* Header */}

            <div className="card border-0 shadow-sm rounded-4 mb-4">

                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-start">

                        <div>

                            <div className="text-muted small mb-2">
                                <div className="text-muted small mb-2">

                                    Created:
                                    {
                                        new Date(
                                            ticket.created_at
                                        ).toLocaleDateString()
                                    }

                                </div>
                            </div>

                            <h2 className="fw-bold mb-2">
                                {ticket.subject}
                            </h2>

                            <div className="d-flex gap-2">

                                <span
                                    className={`badge ${getStatusBadge(ticket.status)}`}
                                >
                                    {ticket.status.replace("_", " ")}
                                </span>

                                <span
                                    className={`badge ${getPriorityBadge(ticket.priority)}`}
                                >
                                    {ticket.priority}
                                </span>

                                {
                                    ticket.status === "closed" && (

                                        <span className="badge bg-success">

                                            ✓ Resolved

                                        </span>

                                    )
                                }

                            </div>

                        </div>

                        <div>

                            {
                                role === "admin" && (

                                    ticket.status === "closed" ? (

                                        <button
                                            className="btn btn-success"
                                            onClick={reopenTicket}
                                        >
                                            <i className="fas fa-lock-open me-2"></i>
                                            Reopen Ticket
                                        </button>

                                    ) : (

                                        <button
                                            className="btn btn-primary"
                                            onClick={() =>
                                                navigate(
                                                    `/tickets/edit/${ticket.id}`
                                                )
                                            }
                                        >
                                            <i className="fas fa-edit me-2"></i>
                                            Edit Ticket
                                        </button>

                                    )

                                )
                            }

                        </div>

                    </div>

                </div>

            </div>

            <div className="row">

                {/* Properties Panel */}

                <div className="col-lg-3">

                    <div className="card border-0 shadow-sm rounded-4">

                        <div className="card-body">

                            <h6 className="fw-bold mb-4">
                                Ticket Properties
                            </h6>

                            {/* <div className="mb-4">

                                <small className="text-muted d-block">
                                    Status
                                </small>
                                <select
                                    className="form-select"
                                    value={status}
                                    disabled={
                                        ticket.status === "closed"
                                    }
                                    onChange={(e) =>
                                        changeStatus(
                                            e.target.value
                                        )
                                    }
                                >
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

                            </div> */}

                            <div className="mb-4">

                                <small className="text-muted d-block">
                                    Priority
                                </small>

                                <strong>

                                    {ticket.priority}
                                </strong>

                            </div>

                            <div className="mb-4">

                                <small className="text-muted d-block">
                                    Category
                                </small>

                                <strong>
                                    {ticket.category?.name}
                                </strong>

                            </div>


                            <div className="mb-4">

                                <small className="text-muted d-block mb-2">
                                    Ticket Information
                                </small>

                                <div className=" ">

                                    <div className="mb-2">

                                        <small className="text-muted">
                                            Ticket No
                                        </small>

                                        <div className="fw-bold">
                                            {ticket.ticket_no}
                                        </div>

                                    </div>

                                    <div className="mb-2">

                                        <small className="text-muted">
                                            Created
                                        </small>

                                        <div>
                                            {
                                                new Date(
                                                    ticket.created_at
                                                ).toLocaleDateString()
                                            }
                                        </div>

                                    </div>

                                    <div className="mb-2">

                                        <small className="text-muted">
                                            Last Updated
                                        </small>

                                        <div>
                                            {
                                                new Date(
                                                    ticket.updated_at
                                                ).toLocaleDateString()
                                            }
                                        </div>

                                    </div>

                                    <div>

                                        <small className="text-muted">
                                            Replies
                                        </small>

                                        <div className="fw-bold">
                                            {
                                                ticket.replies?.length || 0
                                            }
                                        </div>

                                    </div>

                                </div>

                            </div>

                            <div className="mb-4">

                                <small className="text-muted d-block">
                                    Created By
                                </small>

                                <strong>
                                    {ticket.user?.name}
                                </strong>

                            </div>


                            <div className="mb-4">

                                <div className="mb-4">

                                    <small className="text-muted d-block">
                                        Assigned Agent
                                    </small>

                                    <div className="border rounded p-2 mt-2">

                                        <div className="fw-bold">

                                            👤
                                            {
                                                ticket.assigned_user?.name ||
                                                "Unassigned"
                                            }

                                        </div>

                                        <div className="small text-muted">

                                            {
                                                ticket.assigned_user?.email ||
                                                "-"
                                            }

                                        </div>

                                    </div>

                                </div>


                                {
                                    role === "admin" && (<>
                                        <small className="text-muted d-block">
                                            Assigned To
                                        </small>
                                        <div className=" mt-2"></div>
                                        <select
                                            className="form-select"
                                            value={assignedTo}
                                            disabled={
                                                ticket.status === "closed"
                                            }
                                            onChange={(e) =>
                                                changeAgent(
                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option value="">
                                                Unassigned
                                            </option>

                                            {
                                                agents.map(agent => (

                                                    <option
                                                        key={agent.id}
                                                        value={agent.id}
                                                    >
                                                        {agent.name}
                                                    </option>

                                                ))
                                            }

                                        </select>
                                    </>)
                                }
                            </div>

                            {/* <button
                                className="btn btn-primary w-100 mt-3"
                                onClick={updateProperties}
                            >
                                Save Changes
                            </button> */}


                        </div>

                    </div>

                </div>

                {/* Conversation */}

                <div className="col-lg-9">

                    <div className="card border-0 shadow-sm rounded-4">

                        <div className="card-body">

                            <h4 className="fw-bold">
                                {ticket.subject}
                            </h4>

                            <div className="text-muted mb-4">
                                {ticket.ticket_no}
                            </div>

                            <div
                                className="border rounded-3 p-3 mb-4 bg-light"
                            >
                                <strong>
                                    Description
                                </strong>

                                <div className="mt-2">
                                    {ticket.description}
                                </div>

                            </div>

                            {
                                ticket.replies &&
                                ticket.replies.length > 0 && (

                                    <div className="mb-4">

                                        <h5 className="mb-3">

                                            Conversation
                                            (
                                            {ticket.replies.length}
                                            Replies
                                            )

                                        </h5>

                                        <div className="card-body">

                                            {
                                                ticket.replies.map(
                                                    reply => (

                                                        <div
                                                            key={reply.id}
                                                            className="border rounded-3 p-3 mb-3 bg-white shadow-sm"
                                                        >

                                                            <div className="d-flex align-items-start">

                                                                <div
                                                                    className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center me-3"
                                                                    style={{
                                                                        width: "36px",
                                                                        height: "36px",
                                                                        minWidth: "36px"
                                                                    }}
                                                                >
                                                                    {
                                                                        reply.user?.name
                                                                            ?.charAt(0)
                                                                            ?.toUpperCase()
                                                                    }
                                                                </div>

                                                                <div>

                                                                    <div className="fw-bold">
                                                                        {reply.user?.name}
                                                                    </div>

                                                                    <div className="small text-muted mb-2">
                                                                        {
                                                                            reply.user?.role === "admin"
                                                                                ? "Admin"
                                                                                : reply.user?.role === "agent"
                                                                                    ? "Support Agent"
                                                                                    : "User"
                                                                        } • {" "}
                                                                        {
                                                                            new Date(
                                                                                reply.created_at
                                                                            ).toLocaleString()
                                                                        }
                                                                    </div>

                                                                </div>

                                                            </div>

                                                            <div
                                                                className="mt-2 p-3 rounded bg-light"
                                                            >

                                                                {reply.message}

                                                            </div>

                                                            <div
                                                                className="text-end text-muted small mt-2"
                                                            >

                                                                {
                                                                    new Date(
                                                                        reply.created_at
                                                                    ).toLocaleString()
                                                                }

                                                            </div>

                                                        </div>

                                                    )
                                                )
                                            }

                                        </div>

                                    </div>

                                )
                            }

                            <div
                                className="border-top pt-4 mt-4"
                            >

                                <h6 className="mb-3">
                                    Reply
                                </h6>
                                {
                                    ticket.status === "closed" && (

                                        <div className="alert alert-warning">

                                            🔒 Ticket Closed

                                            <br />

                                            Click Reopen Ticket to continue conversation.

                                        </div>

                                    )
                                }
                                <textarea
                                    rows="5"
                                    className="form-control"
                                    placeholder={
                                        ticket.status === "closed"
                                            ? "Ticket is closed. Reopen to reply."
                                            : "Write your reply..."
                                    }
                                    disabled={
                                        ticket.status === "closed"
                                    }
                                    value={replyMessage}
                                    onChange={(e) =>
                                        setReplyMessage(
                                            e.target.value
                                        )

                                    }
                                />

                                <div className="mt-3">

                                    <div className="d-flex justify-content-end mt-3">

                                        <div className="btn-group">

                                            <button
                                                className="btn btn-primary"
                                                disabled={
                                                    sending ||
                                                    ticket.status === "closed"
                                                }
                                                onClick={() => {

                                                    if (actionType === "resolved") {

                                                        changeStatus(
                                                            "resolved"
                                                        );

                                                    } else if (
                                                        actionType === "closed"
                                                    ) {

                                                        changeStatus(
                                                            "closed"
                                                        );

                                                    } else if (
                                                        actionType === "sendclose"
                                                    ) {

                                                        sendAndClose();

                                                    } else {

                                                        sendReply();

                                                    }

                                                }}
                                            >
                                                {

                                                    getActionLabel()
                                                }
                                            </button>

                                            <button
                                                type="button"
                                                className="btn btn-primary dropdown-toggle dropdown-toggle-split"
                                                data-bs-toggle="dropdown"
                                                disabled={
                                                    ticket.status === "closed"
                                                }
                                            >
                                            </button>

                                            <ul className="dropdown-menu dropdown-menu-end">
                                                {
                                                    role !== "user" && (<>
                                                        <li>

                                                            <button
                                                                className="dropdown-item"
                                                                onClick={() => {

                                                                    setActionType(
                                                                        "send"
                                                                    );

                                                                }}
                                                            >
                                                                💬 Send
                                                            </button>

                                                        </li>

                                                        <li>

                                                            <button
                                                                className="dropdown-item"
                                                                onClick={async () => {

                                                                    setActionType(
                                                                        "resolved"
                                                                    );

                                                                    // await changeStatus(
                                                                    //     "resolved"
                                                                    // );

                                                                }}
                                                            >
                                                                ✅ Resolved
                                                            </button>
                                                        </li>

                                                        <li>

                                                            <button
                                                                className="dropdown-item"
                                                                onClick={async () => {

                                                                    setActionType(
                                                                        "closed"
                                                                    );

                                                                    await changeStatus(
                                                                        "closed"
                                                                    );

                                                                }}
                                                            >
                                                                🔒 Closed
                                                            </button>

                                                        </li>

                                                        <li>

                                                            <button
                                                                className="dropdown-item"
                                                                onClick={async () => {

                                                                    setActionType(
                                                                        "sendclose"
                                                                    );

                                                                    await sendAndClose();

                                                                }}
                                                            >
                                                                📩 Send & Close
                                                            </button>

                                                        </li>

                                                    </>
                                                    )}

                                            </ul>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </AdminLayout>
    );
}

export default ViewTicket;