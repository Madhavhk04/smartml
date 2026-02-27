import React, { useState } from 'react';
import { uploadRagDocument, queryRagSystem } from '../services/api';
import { UploadCloud, MessageSquare, Send, Loader2 } from 'lucide-react';

const RAGDashboard = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState(null);

    const [query, setQuery] = useState('');
    const [querying, setQuerying] = useState(false);
    const [messages, setMessages] = useState([]);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        setUploadStatus(null);
        try {
            const res = await uploadRagDocument(file);
            setUploadStatus({ success: true, message: `File ingested! Doc chunks: ${res.chunks_created}` });
        } catch (err) {
            setUploadStatus({ success: false, message: err.message });
        } finally {
            setUploading(false);
        }
    };

    const handleQuery = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        const currentQuery = query;
        setQuery('');
        setMessages(prev => [...prev, { type: 'user', text: currentQuery }]);
        setQuerying(true);

        try {
            const res = await queryRagSystem(currentQuery);
            setMessages(prev => [...prev, { type: 'bot', text: res.answer, sources: res.retrieved_documents }]);
        } catch (err) {
            setMessages(prev => [...prev, { type: 'error', text: err.message }]);
        } finally {
            setQuerying(false);
        }
    };

    return (
        <div className="w-full max-w-4xl mt-8 flex flex-col gap-6 animate-fade-in-up">
            <div className="glass-card p-6 rounded-2xl border border-white/20 shadow-xl">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <UploadCloud className="text-blue-400" />
                    Knowledge Base Upload
                </h2>
                <div className="flex gap-4 items-center">
                    <input
                        type="file"
                        accept=".pdf,.txt,.docx"
                        onChange={handleFileChange}
                        className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 bg-white/5 rounded-full px-4 py-2 border border-white/10 w-full"
                    />
                    <button
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-full font-bold transition-all disabled:opacity-50 flex gap-2 items-center"
                    >
                        {uploading ? <Loader2 className="animate-spin" size={20} /> : 'Upload'}
                    </button>
                </div>
                {uploadStatus && (
                    <div className={`mt-4 p-3 rounded-lg ${uploadStatus.success ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {uploadStatus.message}
                    </div>
                )}
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/20 shadow-xl flex flex-col h-[500px]">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
                    <MessageSquare className="text-purple-400" />
                    Ask Document
                </h2>

                <div className="flex-1 overflow-y-auto mb-4 p-2 space-y-4 pr-2 custom-scrollbar">
                    {messages.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-gray-500 italic">
                            Upload a document and ask questions about it!
                        </div>
                    ) : (
                        messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-4 rounded-xl ${msg.type === 'user' ? 'bg-blue-600/50 text-white rounded-br-sm' : msg.type === 'error' ? 'bg-red-600/50 text-white rounded-bl-sm' : 'bg-white/10 text-gray-200 border border-white/10 rounded-bl-sm shadow-inner'}`}>
                                    <p className="whitespace-pre-wrap">{msg.text}</p>
                                    {msg.sources && msg.sources.length > 0 && (
                                        <div className="mt-3 pt-3 border-t border-white/10">
                                            <p className="text-xs text-gray-400 font-semibold mb-1">Sources retrieved:</p>
                                            <ul className="text-xs text-gray-400 list-disc pl-4 space-y-1">
                                                {msg.sources.map((src, i) => (
                                                    <li key={i}>{src.metadata.source || 'Unknown'} - score: {src.score?.toFixed(3)}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                    {querying && (
                        <div className="flex justify-start">
                            <div className="max-w-[80%] p-4 rounded-xl bg-white/10 text-gray-200 border border-white/10 rounded-bl-sm flex items-center gap-2 shadow-inner">
                                <Loader2 className="animate-spin text-purple-400" size={20} />
                                <span className="text-sm">Thinking...</span>
                            </div>
                        </div>
                    )}
                </div>

                <form onSubmit={handleQuery} className="flex gap-2">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ask a question about the document..."
                        className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <button
                        type="submit"
                        disabled={querying || !query.trim()}
                        className="bg-purple-600 hover:bg-purple-700 min-w-[50px] flex items-center justify-center rounded-full transition-all disabled:opacity-50"
                    >
                        <Send size={20} className="text-white" />
                    </button>
                </form>
            </div>
            <style jsx="true">{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255,255,255,0.05); 
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255,255,255,0.2); 
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255,255,255,0.3); 
                }
            `}</style>
        </div>
    );
};

export default RAGDashboard;
