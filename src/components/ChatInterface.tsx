"use client";

import { useChat } from "@ai-sdk/react";
// import { DefaultChatTransport } from "ai"; // Reverting to simple config
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Send, Bot, User, Sparkles, Code2, Terminal, Cpu, Clock, Github } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatInterface() {
    const [messages, setMessages] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    // Manual Stream Handler
    const handleStream = async (userContent: string) => {
        setIsLoading(true);
        setError(null);

        // Add user message
        const newMessages = [
            ...messages,
            { id: Date.now().toString(), role: 'user', content: userContent }
        ];
        setMessages(newMessages);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages }),
            });

            if (!response.ok) throw new Error(response.statusText);
            if (!response.body) throw new Error("No response body");

            // Add empty assistant message
            const assistantId = (Date.now() + 1).toString();
            setMessages(prev => [
                ...prev,
                { id: assistantId, role: 'assistant', content: '' }
            ]);

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let assistantContent = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                // Parse Vercel Stream Protocol (0:"text")
                // Simple regex to extract text inside quotes after 0:
                const lines = chunk.split('\n');
                for (const line of lines) {
                    if (line.startsWith('0:')) {
                        try {
                            // slice(2) removes '0:', then JSON.parse removes quotes
                            const text = JSON.parse(line.slice(2));
                            assistantContent += text;

                            setMessages(prev => prev.map(m =>
                                m.id === assistantId
                                    ? { ...m, content: assistantContent }
                                    : m
                            ));
                        } catch (e) { console.error("Parse error", e); }
                    }
                }
            }

        } catch (err: any) {
            setError(err);
            console.error("Stream Error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSuggestionClick = (text: string) => handleStream(text);

    const handleFormSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || isLoading) return;
        const text = input;
        setInput("");
        handleStream(text);
    };

    // Placeholder for useChat (we replaced it)
    const status = isLoading ? "streaming" : "ready";
    const sendMessage = () => { };


    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="flex flex-col h-[700px] w-full max-w-4xl mx-auto bg-[#09090b] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative font-sans">

            {/* Header */}
            <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img
                            src="https://api.dicebear.com/7.x/notionists/svg?seed=Alex&backgroundColor=c0aede"
                            alt="Avatar"
                            className="w-10 h-10 rounded-full border border-white/10"
                        />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#09090b] rounded-full"></div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-100 leading-none">Sanal İkiz (AI)</h3>
                        <p className="text-[11px] text-zinc-400 mt-0.5 font-medium">Senior Software Architect</p>
                        <p className="text-[9px] text-zinc-600 font-mono mt-0.5">v3.0.41 • Node.js Runtime</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500 flex items-center gap-1 border border-white/5 px-2 py-1 rounded-full bg-white/5">
                        <div className={`w-1.5 h-1.5 rounded-full ${isLoading ? 'bg-amber-500' : 'bg-green-500'} animate-pulse`}></div>
                        {isLoading ? 'Yazıyor...' : 'Online'}
                    </span>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 p-2 text-center text-red-400 text-xs">
                    Hata: {error.message}
                </div>
            )}

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent bg-gradient-to-b from-[#09090b] to-[#0c0c10]">
                {messages?.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-500 space-y-8 mt-[-40px]">
                        <div className="w-24 h-24 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-3xl flex items-center justify-center border border-white/5 shadow-2xl backdrop-blur-sm">
                            <Sparkles className="w-10 h-10 text-indigo-400/80" />
                        </div>
                        <div className="text-center space-y-2">
                            <h2 className="text-xl font-medium text-white/90">Sohbete Başla</h2>
                            <p className="text-sm text-zinc-500 max-w-xs mx-auto">
                                Deneyimlerim, projelerim ve teknik kararlarım hakkında konuşabiliriz.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md px-4">
                            {[
                                { icon: <Code2 size={15} />, text: "En zorlu projen nedir?" },
                                { icon: <Terminal size={15} />, text: "Monolitik vs Microservices?" },
                                { icon: <Github size={15} />, text: "GitHub projelerini listele" },
                                { icon: <Cpu size={15} />, text: "Teknik stack'in nedir?" }
                            ].map((item, i) => (
                                <button
                                    key={i}
                                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-xs sm:text-sm text-zinc-300 transition-all text-left group"
                                    onClick={() => handleSuggestionClick(item.text)}
                                >
                                    <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-zinc-500 group-hover:text-indigo-400 transition-colors shrink-0">
                                        {item.icon}
                                    </div>
                                    {item.text}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <AnimatePresence mode="popLayout">
                    {(messages || []).map((m: any) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={cn(
                                "flex gap-4 w-full max-w-3xl mx-auto",
                                m.role === "user" ? "justify-end" : "justify-start"
                            )}
                        >
                            {/* AI Avatar */}
                            {m.role === "assistant" && (
                                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0 mt-1 border border-white/10">
                                    <Bot size={16} className="text-white" />
                                </div>
                            )}

                            {/* Message Bubble */}
                            <div
                                className={cn(
                                    "relative px-5 py-3.5 text-sm leading-7 shadow-sm max-w-[85%] sm:max-w-[75%]",
                                    m.role === "user"
                                        ? "bg-zinc-100 text-zinc-900 rounded-2xl rounded-tr-sm font-medium"
                                        : "bg-[#18181b] border border-white/5 text-zinc-300 rounded-2xl rounded-tl-sm"
                                )}
                            >
                                <span className="whitespace-pre-wrap">{m.content}</span>
                            </div>

                            {/* User Avatar */}
                            {m.role === "user" && (
                                <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center shrink-0 mt-1">
                                    <User size={16} className="text-zinc-400" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isLoading && (
                    <div className="flex gap-4 w-full max-w-3xl mx-auto justify-start">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0 mt-1 border border-white/10">
                            <Bot size={16} className="text-white" />
                        </div>
                        <div className="bg-[#18181b] border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5 h-12 w-20 justify-center">
                            <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} className="h-4" />

                {/* Debug Area (User Request) */}
                <div className="mt-4 p-2 border-t border-white/5 opacity-50 hover:opacity-100 transition-opacity">
                    <details>
                        <summary className="text-[10px] text-zinc-600 cursor-pointer font-mono select-none">DEBUG: Response Data</summary>
                        <pre className="text-[10px] text-green-500/80 bg-black/50 p-2 rounded mt-2 overflow-x-auto font-mono whitespace-pre-wrap">
                            {JSON.stringify({
                                status,
                                error: error ? error.message : null,
                                messages: messages // Show ENTIRE message history to debug empty responses
                            }, null, 2)}
                        </pre>
                    </details>
                </div>
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 pt-2 bg-gradient-to-t from-[#09090b] to-transparent">
                <form
                    onSubmit={handleFormSubmit}
                    className="relative bg-zinc-900 shadow-xl rounded-2xl border border-white/10 focus-within:border-indigo-500/40 focus-within:ring-1 focus-within:ring-indigo-500/40 transition-all overflow-hidden max-w-3xl mx-auto"
                >
                    <input
                        className="w-full bg-transparent text-zinc-100 pl-5 pr-14 py-4 text-base focus:outline-none placeholder:text-zinc-600 font-medium"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Bir mesaj yazın..."
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-600"
                    >
                        <Send size={18} />
                    </button>
                </form>
                <p className="text-center text-[10px] text-zinc-600 mt-3 font-medium opacity-60">
                    Press Enter to send
                </p>
            </div>
        </div>
    );
}
