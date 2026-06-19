import AdminLayout from "../../layouts/AdminLayout";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import Toast from "../../utils/toast";
function CreateTicket() {

    const [subject, setSubject] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [priority, setPriority] = useState("medium");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);


    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {

        try {

            const response = await api.get("/categories");

            setCategories(response.data.data);

        } catch (error) {

            console.error(error);

        }
    };


    const saveTicket = async () => {

        try {

            const user = JSON.parse(
    localStorage.getItem("user")
);

await api.post("/tickets", {

    subject,
    category_id: categoryId,
    priority,
    description,
    user_id: user.id

});

            Toast.fire({
                icon: "success",
                title: "Ticket Updated Successfully"
            });

            navigate("/tickets");

        } catch (error) {

            console.error(error);

            Toast.fire({
                icon: "error",
                title: "Something went wrong"
            });
        }
    };
    return (
        <AdminLayout>

            <div className="mb-3">

                <Link
                    to="/tickets"
                    className="btn btn-link text-decoration-none px-0"
                >
                    <i className="fas fa-arrow-left me-2"></i>
                    Back to Tickets
                </Link>

            </div>

            <div className="card border-0 shadow-sm">

                <div className="card-header bg-white">

                    <h2 className="mb-1">
                        Create Ticket
                    </h2>

                    <p className="text-muted mb-0">
                        Create a new support ticket
                    </p>

                </div>

                <div className="card-body">

                    <form>

                        <div className="mb-3">

                            <label className="form-label">
                                Subject
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={subject}
                                onChange={(e) =>
                                    setSubject(e.target.value)
                                }
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Category
                            </label>

                            <select
                                className="form-select"
                                value={categoryId}
                                onChange={(e) =>
                                    setCategoryId(e.target.value)
                                }
                            >

                                <option value="">
                                    Select Category
                                </option>

                                {
                                    categories.map((category) => (

                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>

                                    ))
                                }

                            </select>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Priority
                            </label>

                            <select
                                className="form-select"
                                value={priority}
                                onChange={(e) =>
                                    setPriority(e.target.value)
                                }
                            >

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

                        <div className="mb-4">

                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                rows="5"
                                className="form-control"
                                value={description}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                            ></textarea>

                        </div>

                        <div className="d-flex gap-2">

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={saveTicket}
                            >
                                Save Ticket
                            </button>

                            <button
                                type="button"
                                className="btn btn-light border"
                                onClick={() => navigate("/tickets")}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </AdminLayout>
    );
}

export default CreateTicket;