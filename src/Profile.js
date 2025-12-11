import React from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    // 🔒 Redirect if not logged in
    // useEffect(() => {
    //     if (!user) {
    //         navigate("/");
    //     }
    // }, []);

    return (
        <div className="container">
            <div className="form-box">
                <h1>Profile Page</h1>

                <h3>Email: {user?.email}</h3>
                <div className="btn-field">
                <button
                    onClick={() => {
                        localStorage.removeItem("loggedInUser");
                        navigate("/");
                    }}
                >
                    Logout
                </button>
                </div>
            </div>
        </div>
    );
}
