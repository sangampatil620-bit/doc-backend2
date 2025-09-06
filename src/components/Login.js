// src/components/Login.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import "./Login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async(e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate("/");
        } catch (error) {
            if (error.code === "auth/user-not-found") {
                alert("email id not Found");
            } else if (error.code === "auth/wrong-password") {
                alert("Incorrect password");
            } else {
                alert("User not Found Please Create New Account")
            }
        }
    };

    const handleGoogleLogin = async() => {
        try {
            await signInWithPopup(auth, googleProvider);
            navigate("/");
        } catch (error) {
            alert(error.message);
        }
    };

    return ( <
        div className = "login-container" >
        <
        h2 > Login to Smart Docs < /h2> <
        form onSubmit = { handleLogin } >
        <
        input type = "email"
        placeholder = "Enter Email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >

        <
        input type = "password"
        placeholder = "Enter Password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required /
        >

        <
        button type = "submit"
        text = 'bold' > Login < /button> <
        /form>

        <
        p > or < /p>

        <
        button onClick = { handleGoogleLogin }
        className = "google-btn" >
        <
        img src = "https://developers.google.com/identity/images/g-logo.png"
        alt = "Google logo"
        className = "google-icon" / >
        Continue with Google <
        /button>

        <
        p >
        Don 't have an account?{" "} <
        span className = "link"
        onClick = {
            () => navigate("/signup") } >
        Sign Up <
        /span> <
        /p> <
        /div>
    );
};

export default Login;