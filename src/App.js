import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import DocumentEditor from "./components/DocumentEditor"; // ✨ New page for creating/editing docs
import MyDocuments from "./components/MyDocuments"; // ✨ Page for listing saved docs
import ResumeEditor from "./components/ResumeEditor";
import { auth } from "./firebase";

const App = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // To avoid flicker

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            setUser(user);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) {
        return <p > Loading... < /p>;
    }

    return ( <
        Router >
        <
        Routes > { /* Protected Routes */ } <
        Route path = "/"
        element = { user ? < Dashboard / > : < Navigate to = "/login" / > }
        /> <
        Route path = "/editor"
        element = { user ? < DocumentEditor / > : < Navigate to = "/login" / > }
        /> <
        Route path = "/my-docs"
        element = { user ? < MyDocuments / > : < Navigate to = "/login" / > }
        />

        { /* Public Routes */ } <
        Route path = "/login"
        element = { < Login / > }
        /> <
        Route path = "/signup"
        element = { < Signup / > }
        />

        { /* Public Routes */ } <
        Route path = "/editor"
        element = { < DocumentEditor / > }
        /> <
        Route path = "/resume"
        element = { < ResumeEditor / > }
        />

        { /* Catch all unknown routes */ } <
        Route path = "*"
        element = { < Navigate to = "/" / > }
        /> <
        /Routes> <
        /Router>
    );
};

export default App;