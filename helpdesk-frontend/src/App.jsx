import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

import {
    ToastContainer
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

function App() {

    useEffect(() => {

        document.body.className =
            "hold-transition sidebar-mini layout-fixed";

    }, []);

    return (

        <BrowserRouter>

            <AppRoutes />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="light"
            />

        </BrowserRouter>

    );
}

export default App;