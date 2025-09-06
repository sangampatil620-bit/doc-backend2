import React from 'react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';


// Import your images (place them in /src/assets instead of D: drive!)
import quickIcon from "../assets/Blue-Star.png"
import DocsIcon from "../assets/doc_img.png";
import resumeIcon from "../assets/Resume_img.png"; // ← add a new icon for resumes/templates
function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        signOut(auth);
        navigate('/');
    };

    return ( <
        div className = "dashboard" >
        <
        h2 className = "title" > Welcome to Doc Generator < /h2> <
        p className = "subtitle" > Choose an option to get started: < /p>

        <
        div className = "card-container" > { /* Create Document (manual + AI inside) */ } <
        div className = "card"
        onClick = {
            () => navigate('/editor') } >
        <
        img src = { quickIcon }
        alt = "Create Document"
        className = "icon" / >
        <
        h3 > Create Document < /h3> <
        p > Start a new document with editor & AI assistance. < /p> <
        /div>

        { /* Resume / Templates */ } <
        div className = "card"
        onClick = {
            () => navigate('/Resume-editor') } >
        <
        img src = { resumeIcon }
        alt = "Resume"
        className = "icon" / >
        <
        h3 > Resumes & Templates < /h3> <
        p > Choose a template and
        let AI auto - fill details. < /p> <
            /div>

        { /* My Documents */ } <
        div className = "card"
        onClick = {
            () => navigate('/my-documents') } >
        <
        img src = { DocsIcon }
        alt = "My Documents"
        className = "icon" / >
        <
        h3 > My Documents < /h3> <
        p > View and edit your saved documents. < /p> <
        /div> <
        /div>

        <
        button className = "logout-btn"
        onClick = { handleLogout } > Logout < /button> <
        /div>
    );
}

export default Dashboard;