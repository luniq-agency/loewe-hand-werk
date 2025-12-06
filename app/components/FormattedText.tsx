"use client";

import React from "react";
import ReactMarkdown from "react-markdown";

interface FormattedTextProps {
  text: string;
  type?: "plain" | "markdown" | "html";
}

/**
 * FormattedText Component
 * 
 * type = 
 * "plain" -> Zeilenumbrüche werden in <p> umgewandelt
 * "markdown" -> rendert Markdown
 * "html" -> rendert HTML (nur sichere Inhalte!)
 */
export default function FormattedText({ text, type = "plain" }: FormattedTextProps) {
  if (!text) return null;

  switch (type) {
    case "markdown":
      return <ReactMarkdown>{text}</ReactMarkdown>;

    case "html":
      return <div dangerouslySetInnerHTML={{ __html: text }} />;

    case "plain":
    default:
      return (
        <div className="formatted-text">
          {text.split("\n").map((line, i) => {
            // Leere Zeilen in <br> umwandeln
            if (!line.trim()) return <br key={i} />;
            return <p key={i}>{line}</p>;
          })}
        </div>
      );
  }
}
