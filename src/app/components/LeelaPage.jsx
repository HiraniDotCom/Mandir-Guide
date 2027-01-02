"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import mammoth from "mammoth/mammoth.browser.js";
import read from "../assets/Read.png";
import listen from "../assets/Listen.png";
import { getAudioFiles } from "../imageConfigs";

const languages = [
    { key: "English", label: "English" },
    { key: "Gujarati", label: "ગુજરાતી" },
    { key: "Hindi", label: "हिंदी" },
];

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

    async function openLanguage(language) {
        const src = audioFiles?.[language] ?? getAudioFiles(number)[language];
        setOverlay({
            type: "combined",
            title: language,
            text: null,
            textError: null,
            src,
        });

        try {
            const response = await fetch(textFiles[language]);
            if (!response.ok) {
                throw new Error(
                    `Could not load ${language} text (${response.status}).`,
                );
            }

            const arrayBuffer = await response.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            setOverlay((current) =>
                current?.title === language
                    ? { ...current, text: result.value }
                    : current,
            );
        } catch (error) {
            setOverlay((current) =>
                current?.title === language
                    ? {
                          ...current,
                          textError:
                              error instanceof Error
                                  ? error.message
                                  : "Could not load the text.",
                      }
                    : current,
            );
        }
    }

    return (
        <>
            <div className="flex flex-col items-center justify-center p-5">
                <Image
                    src={description}
                    alt={`Description${number}`}
                    className="w-40 h-auto py-2 m-2"
                />
                <div className="mt-5 flex w-full max-w-sm flex-col items-center justify-center pt-2">
                    <div className="mt-3 flex w-full flex-col gap-3">
                        {languages.map(({ key, label }) => (
                            <button
                                key={key}
                                type="button"
                                className="w-full rounded-lg bg-purple-500 px-5 py-3 text-base font-medium text-white shadow-sm hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
                                onClick={() => openLanguage(key)}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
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
                        className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-4 text-gray-900 shadow-xl sm:p-6"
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
                            className="mb-4 pr-8 text-xl font-semibold sm:text-2xl"
                        >
                            {overlay.title}
                        </h2>
                        {overlay.type === "combined" && (
                            <div className="flex flex-col gap-5">
                                <div className="whitespace-pre-wrap wrap-break-words text-base leading-7 sm:text-lg sm:leading-8">
                                    {overlay.text ??
                                        (overlay.textError ? (
                                            <p className="text-red-700">
                                                {overlay.textError}
                                            </p>
                                        ) : (
                                            <p className="text-gray-600">
                                                Loading text…
                                            </p>
                                        ))}
                                </div>
                                {overlay.src ? (
                                    <audio
                                        key={overlay.src}
                                        controls
                                        preload="metadata"
                                        className="w-full"
                                    >
                                        <source
                                            src={overlay.src}
                                            type="audio/mpeg"
                                        />
                                        Your browser does not support the audio
                                        element.
                                    </audio>
                                ) : (
                                    <p className="text-red-700">
                                        Audio is not available for Image
                                        {number}.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
