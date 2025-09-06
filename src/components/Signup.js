// src/components/Signup.js

import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = async(e) => {
        e.preventDefault();
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate("/");
        } catch (error) {
            alert(error.message);
        }
    };

    return ( <
        div className = "login-container" >
        <
        h2 > Create an Account < /h2> <
        form onSubmit = { handleSignup } >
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
        placeholder = "Create Password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required /
        >

        <
        button type = "submit" > Sign Up < /button> <
        /form>

        <
        p >
        Already have an account ? { " " } <
        span className = "link"
        onClick = {
            () => navigate("/login") } >
        Login <
        /span> <
        /p> <
        /div>
    );
};

export default Signup;