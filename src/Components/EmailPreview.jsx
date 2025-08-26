import React from "react";
import { useState } from "react";

//subject added with the help of prop drilling
export function EmailPreview({ subject }) {
    const [copied, setCopied] = useState(false);

    // email template
    const template = `From: Your Company 
    <hello@yourcompany.com>
    To: Faiz
    <faizkhan@gmail.com>
    Subject: ${subject || '[Subject]'}
    Data: ${new Date().toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })}

    Hi Faiz,

    This is a preview of your email with the subject line above.

    Best Regards,  
    Your Company
`;

    //function to copy to clipboard
    const handleCopy = () => {
        navigator.clipboard.writeText(template).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000); 
        });
    };

    return (
        <>
            <div className="bg-white text-black p-4 rounded w-[90vw] ">

                <h2 className="text-2xl font-semibold mb-4">Email Preview</h2>
                <div className="bg-white text-black p-4 rounded relative">
                    <button
                        onClick={handleCopy}
                        style={{
                            position: "absolute",
                            right: '25px',
                            top: "25px",
                            padding: "6px 10px",
                            fontSize: "14px",
                            cursor: "pointer",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                            backgroundColor: copied ? "#4caf50" : "#f0f0f0",
                            color: copied ? "#fff" : "#333",
                        }}
                    >
                        {copied ? "Copied!" : "Copy"}
                    </button>
                    <pre
                        style={{
                            fontFamily: "monospace",
                            whiteSpace: "pre-wrap",
                            backgroundColor: "#f9f9f9",
                            padding: "16px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            lineHeight: "1.5",
                        }}
                    >
                        {template}
                    </pre>
                </div>
            </div>
        </>

    );
}
