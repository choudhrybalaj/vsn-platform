"use client";

import React, { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
    Bold,
    Italic,
    Heading1,
    Heading2,
    List,
    ListOrdered,
} from "lucide-react";

export function CreatePost() {
    const [format, setFormat] = useState<"Standard" | "Ask Question" | "Quiz" | "Poll">("Standard");
    const [correctAnswer, setCorrectAnswer] = useState<string>("A");

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Share study notes or ask a question...",
                emptyEditorClass: "is-editor-empty",
            }),
        ],
        editorProps: {
            attributes: {
                class: "prose prose-sm sm:prose-base focus:outline-none min-h-[100px] text-[var(--color-text-primary)]",
            },
        },
        content: "",
        immediatelyRender: false,
    });

    if (!editor) {
        return null;
    }

    return (
        <div className="bg-[#1E293B] rounded-xl p-4 border border-slate-800 mb-6">
            {/* Rich Text Toolbar */}
            <div className="flex items-center gap-1 mb-3 border-b border-slate-700 pb-2">
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`p-1.5 rounded-md transition-colors ${editor.isActive("bold") ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    title="Bold"
                >
                    <Bold className="w-5 h-5" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`p-1.5 rounded-md transition-colors ${editor.isActive("italic") ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    title="Italic"
                >
                    <Italic className="w-5 h-5" />
                </button>
                <div className="w-px h-5 bg-slate-700 mx-1" />
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    className={`p-1.5 rounded-md transition-colors ${editor.isActive("heading", { level: 1 }) ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    title="Heading 1"
                >
                    <Heading1 className="w-5 h-5" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`p-1.5 rounded-md transition-colors ${editor.isActive("heading", { level: 2 }) ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    title="Heading 2"
                >
                    <Heading2 className="w-5 h-5" />
                </button>
                <div className="w-px h-5 bg-slate-700 mx-1" />
                <button
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`p-1.5 rounded-md transition-colors ${editor.isActive("bulletList") ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    title="Bullet List"
                >
                    <List className="w-5 h-5" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`p-1.5 rounded-md transition-colors ${editor.isActive("orderedList") ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    title="Ordered List"
                >
                    <ListOrdered className="w-5 h-5" />
                </button>
            </div>

            {/* Editor Area */}
            <div className="mb-4">
                <EditorContent editor={editor} />
            </div>

            {/* Format Selector (Tabs) */}
            <div className="flex gap-2 mb-4 overflow-x-auto">
                {(["Standard", "Ask Question", "Quiz", "Poll"] as const).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFormat(tab)}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${format === tab
                            ? "bg-[var(--color-primary)] text-white"
                            : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Dynamic Quiz Logic */}
            {format === "Quiz" && (
                <div className="mb-4 p-3 bg-slate-800 rounded-lg border border-slate-700">
                    <h4 className="text-sm font-semibold text-slate-300 mb-3">Quiz Options (Select Correct Answer)</h4>
                    <div className="space-y-2">
                        {["A", "B", "C", "D"].map((letter) => (
                            <div key={letter} className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    name="correct-answer"
                                    id={`answer-${letter}`}
                                    value={letter}
                                    checked={correctAnswer === letter}
                                    onChange={(e) => setCorrectAnswer(e.target.value)}
                                    className="w-4 h-4 text-[var(--color-primary)] bg-slate-700 border-slate-600 focus:ring-[var(--color-primary)]"
                                />
                                <label htmlFor={`answer-${letter}`} className="font-bold text-slate-400">
                                    {letter}
                                </label>
                                <input
                                    type="text"
                                    placeholder={`Option ${letter}`}
                                    className="flex-1 bg-slate-900 text-white placeholder-slate-500 rounded-md px-3 py-1.5 text-sm border border-slate-700 focus:outline-none focus:border-[var(--color-primary)]"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Metadata Row & Action Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-700 pt-3">
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        placeholder="Course (e.g., CS202)"
                        className="bg-slate-800 text-white placeholder-slate-400 rounded-md px-3 py-1.5 text-sm w-36 border border-slate-700 focus:outline-none focus:border-[var(--color-primary)]"
                    />
                    <input
                        type="text"
                        placeholder="#tags"
                        className="bg-slate-800 text-white placeholder-slate-400 rounded-md px-3 py-1.5 text-sm w-36 border border-slate-700 focus:outline-none focus:border-[var(--color-primary)]"
                    />
                </div>
                <button className="bg-[#3B82F6] hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-bold transition-all self-end sm:self-auto">
                    Post
                </button>
            </div>
        </div>
    );
}
