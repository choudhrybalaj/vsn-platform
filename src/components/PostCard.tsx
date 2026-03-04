"use client";

import React, { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Flag, ThumbsUp, MessageSquare, Bookmark, CheckCircle2, Award, User } from "lucide-react";

interface QuizOption {
    id: string;
    label: string;
    text: string;
    isCorrect: boolean;
}

interface PostCardProps {
    author: {
        name: string;
        isVerified: boolean;
        isScholar: boolean;
    };
    contentHtml: string;
    isQuiz?: boolean;
    quizOptions?: QuizOption[];
    stats: {
        upvotes: number;
        comments: number;
        bookmarks: number;
    };
}

export function PostCard({ author, contentHtml, isQuiz, quizOptions, stats }: PostCardProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    // Read-only editor strictly for rendering HTML safely and cleanly
    const editor = useEditor({
        extensions: [StarterKit],
        content: contentHtml,
        editable: false,
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: "prose prose-sm sm:prose-base focus:outline-none text-[var(--color-text-primary)]",
            },
        },
    });

    const handleQuizSelect = (optionId: string) => {
        if (selectedOption) return; // Prevent changing answer after selection
        setSelectedOption(optionId);
    };

    return (
        <div className="bg-[#1E293B] rounded-xl p-4 border border-slate-800 mb-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-text-muted)] border border-slate-700">
                        <User className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[var(--color-text-primary)]">{author.name}</span>
                            {author.isVerified && <CheckCircle2 className="w-4 h-4 text-blue-500" title="Verified" />}
                            {author.isScholar && <Award className="w-4 h-4 text-amber-500" title="Scholar" />}
                        </div>
                        <span className="text-xs text-[var(--color-text-muted)]">2 hours ago</span>
                    </div>
                </div>
                <button className="text-slate-500 hover:text-red-400 transition-colors p-1" title="Report">
                    <Flag className="w-4 h-4" />
                </button>
            </div>

            {/* Content Rendering */}
            <div className="mb-4">
                {editor ? <EditorContent editor={editor} /> : <div dangerouslySetInnerHTML={{ __html: contentHtml }} />}
            </div>

            {/* Quiz Logic */}
            {isQuiz && quizOptions && (
                <div className="mb-4 space-y-2 relative z-10">
                    {quizOptions.map((option) => {
                        const isSelected = selectedOption === option.id;
                        const showCorrectness = selectedOption !== null;
                        let buttonStyle = "bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300";

                        if (showCorrectness) {
                            if (option.isCorrect) {
                                buttonStyle = "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"; // Correct answer styling
                            } else if (isSelected && !option.isCorrect) {
                                buttonStyle = "bg-red-500/20 border-red-500/50 text-red-400"; // Picked wrong answer styling
                            } else {
                                buttonStyle = "bg-slate-800/50 border-slate-800 text-slate-500 opacity-50"; // Other unpicked wrong answers
                            }
                        }

                        return (
                            <button
                                key={option.id}
                                onClick={() => handleQuizSelect(option.id)}
                                disabled={selectedOption !== null}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left ${buttonStyle} ${selectedOption === null ? "cursor-pointer" : "cursor-default"
                                    }`}
                            >
                                <span className={`font-bold ${showCorrectness ? "" : "text-[var(--color-primary)]"} w-6`}>
                                    {option.label}
                                </span>
                                <span className="flex-1">{option.text}</span>
                                {showCorrectness && option.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Footer Actions */}
            <div className="flex items-center gap-6 pt-3 border-t border-slate-800 text-[var(--color-text-muted)] font-medium text-sm">
                <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <ThumbsUp className="w-5 h-5" />
                    <span>{stats.upvotes}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <MessageSquare className="w-5 h-5" />
                    <span>{stats.comments}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-amber-400 transition-colors ml-auto flex-row-reverse px-2">
                    <Bookmark className="w-5 h-5" />
                    <span>{stats.bookmarks}</span>
                </button>
            </div>
        </div>
    );
}
