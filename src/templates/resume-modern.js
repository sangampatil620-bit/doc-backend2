import React from "react";
import "./resume-modern.css";

function ResumeModern({ data }) {
    return ( <
        div className = "resume-modern" >
        <
        h1 > { data.name || "Your Name" } < /h1> <
        h2 > { data.title || "Job Title" } < /h2>

        <
        section >
        <
        h3 > About Me < /h3> <
        p > { data.about || "Short description about yourself." } < /p> <
        /section>

        <
        section >
        <
        h3 > Experience < /h3> <
        ul > {
            (data.experience || []).map((exp, i) => ( <
                li key = { i } >
                <
                strong > { exp.role } < /strong> - {exp.company} ({exp.years}) <
                /li>
            ))
        } <
        /ul> <
        /section>

        <
        section >
        <
        h3 > Education < /h3> <
        ul > {
            (data.education || []).map((edu, i) => ( <
                li key = { i } > { edu.degree } - { edu.school }({ edu.year }) <
                /li>
            ))
        } <
        /ul> <
        /section> <
        /div>
    );
}

export default ResumeModern;