"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import mammoth from "mammoth/mammoth.browser.js";
import read from "../assets/Read.png";
import listen from "../assets/Listen.png";
import { getAudioFiles } from "../imageConfigs";

export default function LeelaPage({
    description,
    number,
    textFiles,
    audioFiles,
}) {
    const [overlay, setOverlay] = useState(null);

    useEffect(() => {
        if (!overlay) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") setOverlay(null);
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [overlay]);

    async function openText(language) {
        setOverlay({ type: "loading", title: `${language} text` });

        try {
            const response = await fetch(textFiles[language]);
            if (!response.ok) {
                throw new Error(
                    `Could not load ${language} text (${response.status}).`,
                );
            }

            const arrayBuffer = await response.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            setOverlay({
                type: "text",
                title: `${language} text`,
                text: result.value,
            });
        } catch (error) {
            setOverlay({
                type: "error",
                title: `${language} text`,
                message:
                    error instanceof Error
                        ? error.message
                        : "Could not load the text.",
            });
        }
    }

    function openAudio(language) {
        const src = audioFiles?.[language] ?? getAudioFiles(number)[language];
        setOverlay(
            src
                ? {
                      type: "audio",
                      title: `${language} audio`,
                      src,
                  }
                : {
                      type: "error",
                      title: `${language} audio`,
                      message: `Audio is not available for Image${number}.`,
                  },
        );
    }

    return (
        <>
            <div className="flex flex-col items-center justify-center p-5">
                <Image
                    src={description}
                    alt={`Description${number}`}
                    className="w-40 h-auto py-2 m-2"
                />
                <div className="flex flex-col items-center justify-center pt-2 mt-5">
                    <Image src={read} alt="Read" className="w-16 h-auto mb-1" />
                    <button
                        className="bg-purple-500 text-white px-4 py-2 mb-5 rounded hover:bg-purple-600"
                        onClick={() => openText("English")}
                    >
                        Read in English
                    </button>
                    <button
                        className="bg-purple-500 text-white px-4 py-2 mb-5 rounded hover:bg-purple-600"
                        onClick={() => openText("Gujarati")}
                    >
                        ગુજરાતીમાં વાંચો
                    </button>
                    <button
                        className="bg-purple-500 text-white px-4 py-2 mb-5 rounded hover:bg-purple-600"
                        onClick={() => openText("Hindi")}
                    >
                        हिंदी में पढ़ें
                    </button>
                </div>
                <div className="flex flex-col items-center justify-center p-5 m-5">
                    <Image
                        src={listen}
                        alt="Listen"
                        className="w-16 h-auto mb-1"
                    />
                    <button
                        className="bg-purple-500 text-white px-4 py-2 mb-5 rounded hover:bg-purple-600"
                        onClick={() => openAudio("English")}
                    >
                        Listen in English
                    </button>
                    <button
                        className="bg-purple-500 text-white px-4 py-2 mb-5 rounded hover:bg-purple-600"
                        onClick={() => openAudio("Gujarati")}
                    >
                        ગુજરાતીમાં સાંભળો
                    </button>
                    <button
                        className="bg-purple-500 text-white px-4 py-2 mb-5 rounded hover:bg-purple-600"
                        onClick={() => openAudio("Hindi")}
                    >
                        हिंदी में सुनें
                    </button>
                </div>
            </div>

            {overlay && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                    onClick={() => setOverlay(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="overlay-title"
                        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-6 text-gray-900 shadow-xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            aria-label="Close overlay"
                            className="absolute right-4 top-4 text-2xl leading-none text-gray-600 hover:text-gray-900"
                            onClick={() => setOverlay(null)}
                        >
                            ×
                        </button>
                        <h2
                            id="overlay-title"
                            className="mb-5 pr-8 text-2xl font-semibold"
                        >
                            {overlay.title}
                        </h2>
                        {overlay.type === "loading" && (
                            <p className="text-gray-600">Loading text…</p>
                        )}
                        {overlay.type === "text" && (
                            <div className="whitespace-pre-wrap wrap-break-words text-lg leading-8">
                                {overlay.text}
                            </div>
                        )}
                        {overlay.type === "audio" && (
                            <audio
                                key={overlay.src}
                                controls
                                autoPlay
                                className="w-full"
                            >
                                <source src={overlay.src} type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        )}
                        {overlay.type === "error" && (
                            <p className="text-red-700">{overlay.message}</p>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
