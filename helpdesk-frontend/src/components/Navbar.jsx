import { FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


function Navbar({ sidebarOpen, setSidebarOpen }) {
const navigate = useNavigate();

const user = JSON.parse(
    localStorage.getItem("user")
);

const logout = () => {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );

    navigate("/login");

};

    return (

    <div className="top-navbar p-3 d-flex align-items-center justify-content-between">

        <div className="d-flex align-items-center">

            <button
                className="btn btn-light me-3"
                onClick={() =>
                    setSidebarOpen(
                        !sidebarOpen
                    )
                }
            >
                <FaBars />
            </button>

            <h5 className="mb-0">
                HelpDesk Ticket Management System
            </h5>

        </div>

        <div className="dropdown">

            <button
                className="btn btn-light dropdown-toggle"
                data-bs-toggle="dropdown"
            >

                {
                    user?.name
                }

            </button>

            <ul className="dropdown-menu dropdown-menu-end">

                <li>

                    <button
                        className="dropdown-item"
                    >

                        My Profile

                    </button>

                </li>

                <li>

                    <button
                        className="dropdown-item text-danger"
                        onClick={logout}
                    >

                        Logout

                    </button>

                </li>

            </ul>

        </div>

    </div>

);
}

export default Navbar;