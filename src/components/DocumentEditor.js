// src/components/DocumentEditor.js
import React, { useState } from "react";


export default function DocumentEditor() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [template, setTemplate] = useState("none");
    const [loading, setLoading] = useState(false);

    // List of simple types you requested (5-6)
    const docTypes = [
        "None",
        "Resume",
        "Cover Letter",
        "Report",
        "Invoice",
        "Note",
    ];

    const handleAIGenerate = async() => {
        // Use the current content (or title) as the prompt; you can change prompt format
        const prompt = content.trim() || `Create a ${template} using this title: ${title || "Untitled"}`;

        if (!prompt) {
            alert("Enter a prompt or some content first.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("https://doc-backend-3.onrender.com/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            const data = await res.json();

            if (data.error) {
                console.error("AI error:", data.error);
                alert("AI error: " + (data.error.message || data.error));
            } else {
                // `data.result` expected from your backend (see server)
                const resultText = data.result || JSON.stringify(data);
                setContent(resultText);
            }
        } catch (err) {
            console.error("Fetch error:", err);
            alert("Failed to contact AI server.");
        } finally {
            setLoading(false);
        }
    };

    return ( <
        div className = "editor-wrap"
        style = {
            { padding: 20 } } >
        <
        h2 > Create Document < /h2>

        <
        label > Document Type < /label> <
        select value = { template }
        onChange = {
            (e) => setTemplate(e.target.value) }
        style = {
            { display: "block", marginBottom: 12 } } >
        {
            docTypes.map((t) => ( <
                option key = { t }
                value = { t === "None" ? "none" : t.toLowerCase() } > { t } <
                /option>
            ))
        } <
        /select>

        <
        input type = "text"
        placeholder = "Document title"
        value = { title }
        onChange = {
            (e) => setTitle(e.target.value) }
        style = {
            { width: "100%", padding: 8, marginBottom: 12 } }
        />

        <
        textarea placeholder = "Write your content or give a prompt for AI..."
        value = { content }
        onChange = {
            (e) => setContent(e.target.value) }
        style = {
            { width: "100%", height: 280, padding: 10 } }
        />

        <
        div style = {
            { marginTop: 12 } } >
        <
        button onClick = { handleAIGenerate }
        disabled = { loading } > { loading ? "Generating..." : "Generate with AI" } <
        /button>

        <
        button onClick = {
            () => {
                // placeholder save: you can plug firebase/save logic here
                alert("Save action: implement saving to Firestore or your DB.");
            }
        }
        style = {
            { marginLeft: 12 } } >
        Save Document <
        /button> <
        /div> <
        /div>
    );
}