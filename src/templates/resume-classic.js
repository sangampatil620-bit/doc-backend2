import React from "react";
import "./resume-classic.css";

function ResumeClassic({ data }) {
    return ( <
        div className = "resume-classic" >
        <
        header >
        <
        h1 > { data.name || "Your Name" } < /h1> <
        p > { data.title || "Job Title" } < /p> <
        /header>

        <
        div className = "section" >
        <
        h3 > Profile < /h3> <
        p > { data.about || "Professional summary goes here." } < /p> <
        /div>

        <
        div className = "section" >
        <
        h3 > Work Experience < /h3> {
            (data.experience || []).map((exp, i) => ( <
                p key = { i } >
                <
                strong > { exp.role } < /strong> at {exp.company} ({exp.years}) <
                /p>
            ))
        } <
        /div>

        <
        div className = "section" >
        <
        h3 > Education < /h3> {
            (data.education || []).map((edu, i) => ( <
                p key = { i } > { edu.degree }, { edu.school }({ edu.year }) <
                /p>
            ))
        } <
        /div> <
        /div>
    );
}

export default ResumeClassic;