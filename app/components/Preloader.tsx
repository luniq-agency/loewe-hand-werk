"use client";

import Image from "next/image";
import { useEffect } from "react";

export const PRELOADER_STORAGE_KEY = "lhw-visited";
const DURATION = 2500; // so lange bleibt der Loader stehen (ms)
const FADE = 500; // Ausblenden (ms), passend zur Transition in globals.css

/**
 * Inline-Script für den <head>: läuft vor dem ersten Rendern und blendet den
 * Loader nur ein, wenn der Besucher noch keinen Eintrag im localStorage hat.
 * So gibt es weder ein Aufblitzen des Loaders bei wiederkehrenden Besuchern
 * noch ein Aufblitzen der Seite beim ersten Besuch.
 */
export const preloaderScript = `try{if(!localStorage.getItem("${PRELOADER_STORAGE_KEY}")){document.documentElement.classList.add("show-preloader")}}catch(e){}`;

export default function Preloader() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("show-preloader")) return;

    const hide = setTimeout(() => {
      try {
        localStorage.setItem(PRELOADER_STORAGE_KEY, "1");
      } catch {}
      html.classList.add("preloader-done");
    }, DURATION);

    const remove = setTimeout(() => {
      html.classList.remove("show-preloader", "preloader-done");
    }, DURATION + FADE);

    return () => {
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  return (
    <div className="preloader" aria-hidden="true">
      <div className="loader-wrapper">
        <div className="line preloader-line-left"></div>
        <Image src="/logo-transparent.png" alt="" width={80} height={100} priority />
        <div className="line preloader-line-right"></div>
      </div>
    </div>
  );
}
