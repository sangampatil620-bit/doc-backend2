import React, { useState } from "react";
import { resumeTemplates } from "../templates/resumeTemplates";
import "../templates/resume-modern.css";
import "../templates/resume-classic.css";

function ResumeEditor() {
    const [template, setTemplate] = useState("modern");
    const [sections, setSections] = useState(resumeTemplates[template].sections);
    const [loading, setLoading] = useState(false);

    const handleTemplateChange = (e) => {
        const newTemplate = e.target.value;
        setTemplate(newTemplate);
        setSections(resumeTemplates[newTemplate].sections);
    };

    const generateAI = async(sectionId) => {
        setLoading(true);
        try {
            const res = await fetch("https://doc-backend-3.onrender.com", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: `Write a professional ${sectionId} for a resume.`,
                }),
            });

            const data = await res.json();

            setSections((prev) =>
                prev.map((sec) =>
                    sec.id === sectionId ? {...sec, placeholder: data.result } : sec
                )
            );
        } catch (err) {
            console.error("AI error:", err);
        }
        setLoading(false);
    };

    return ( <
        div style = {
            { padding: "20px" } } >
        <
        h2 > Resume Builder < /h2>

        { /* Template selector */ } <
        label > Choose Template: < /label> <
        select value = { template }
        onChange = { handleTemplateChange } >
        <
        option value = "modern" > Modern < /option> <
        option value = "classic" > Classic < /option> <
        /select>

        { /* Sections */ } <
        div className = { resumeTemplates[template].style } > {
            sections.map((section) => ( <
                div key = { section.id }
                style = {
                    { marginBottom: "20px" } } >
                <
                h3 > { section.title } < /h3> <
                textarea style = {
                    { width: "100%", height: "80px" } }
                value = { section.placeholder }
                onChange = {
                    (e) =>
                    setSections((prev) =>
                        prev.map((sec) =>
                            sec.id === section.id ?
                            {...sec, placeholder: e.target.value } :
                            sec
                        )
                    )
                }
                /> <
                button onClick = {
                    () => generateAI(section.id) }
                disabled = { loading } > { loading ? "Generating..." : `AI Fill ${section.title}` } <
                /button> <
                /div>
            ))
        } <
        /div> <
        /div>
    );
}

export default ResumeEditor;