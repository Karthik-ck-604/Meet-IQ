import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import { CloudUpload, FileText, Type, X, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import meetingService from "../services/meetingService";

export default function UploadPage() {
  const [activeTab, setActiveTab] = useState("audio");
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const tabs = [
    { id: "audio", label: "Audio File", icon: CloudUpload },
    { id: "transcript", label: "Transcript File", icon: FileText },
    { id: "paste", label: "Paste Text", icon: Type },
  ];

  const handleUpload = async () => {
    setIsUploading(true);
    setError("");

    const formData = new FormData();
    formData.append('name', name || 'Untitled Meeting');
    formData.append('meeting_date', date);
    formData.append('input_type', activeTab === 'audio' ? 'audio' : 'text');
    
    if (activeTab === 'audio') {
      if (!file) {
        setError("Please select an audio file to upload.");
        setIsUploading(false);
        return;
      }
      formData.append('audio_file', file);
    } else if (activeTab === 'transcript') {
      if (!file) {
        setError("Please select a transcript file to upload.");
        setIsUploading(false);
        return;
      }
      try {
        const textContent = await file.text();
        formData.append('transcript', textContent);
      } catch (err) {
        setError("Failed to read transcript file.");
        setIsUploading(false);
        return;
      }
    } else {
      if (!text.trim()) {
        setError("Please paste a transcript to analyse.");
        setIsUploading(false);
        return;
      }
      formData.append('transcript', text);
    }

    try {
      const response = await meetingService.uploadMeeting(formData);
      navigate(`/processing/${response.id}`);
    } catch (err) {
      console.error("Upload failed:", err);
      setError(err.response?.data?.detail || "Failed to upload meeting. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-heading font-bold mb-2">New Analysis</h1>
          <p className="text-text-muted">Upload audio or transcript to begin AI extraction.</p>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-xl flex items-start gap-3 animate-fadeInUp">
            <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" />
            <p className="text-sm text-error font-medium">{error}</p>
          </div>
        )}

        {/* Tab Toggle */}
        <div className="flex p-1.5 bg-background-card border border-border-subtle rounded-2xl mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setFile(null); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id ? "bg-accent-purple text-white shadow-lg" : "text-text-muted hover:text-text-secondary"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {activeTab !== "paste" ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); setFile(e.dataTransfer.files[0]); }}
              className={`relative min-h-[320px] border-2 border-dashed rounded-[32px] flex flex-col items-center justify-center p-10 transition-all ${
                isDragging ? "border-border-glow bg-accent-purple/10 scale-[1.01]" : "border-border-accent/40 bg-accent-purple/[0.03] hover:bg-accent-purple/5"
              }`}
            >
              <AnimatePresence mode="wait">
                {!file ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-center"
                    onClick={() => document.getElementById('fileInput').click()}
                  >
                    <input 
                      type="file" 
                      id="fileInput" 
                      className="hidden" 
                      onChange={(e) => setFile(e.target.files[0])}
                      accept={activeTab === 'audio' ? "audio/*" : ".txt,.docx"}
                    />
                    <div className="w-20 h-20 bg-background-card border border-border-subtle rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow-sm">
                      <CloudUpload className="w-10 h-10 text-accent-purple" />
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-2">Drop your meeting {activeTab === 'audio' ? 'audio' : 'file'} here</h3>
                    <p className="text-sm text-text-muted">
                      or <span className="text-accent-purple underline cursor-pointer">click to browse</span>
                    </p>
                    <p className="text-[10px] text-text-muted uppercase tracking-widest mt-6">
                      {activeTab === 'audio' ? 'MP3, WAV — max 100 MB' : 'TXT, DOCX — max 50k chars'}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="file"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-sm bg-background-card border border-border-subtle rounded-2xl p-6 flex items-center gap-4"
                  >
                    <div className="p-3 bg-accent-purple/10 rounded-xl">
                      <FileText className="text-accent-purple" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-semibold truncate">{file.name}</p>
                      <p className="text-xs text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button onClick={() => setFile(null)} className="p-2 hover:bg-background-input rounded-lg transition-colors">
                      <X size={18} className="text-text-muted" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full min-h-[320px] bg-background-input border border-border-subtle rounded-[32px] p-8 text-sm font-mono outline-none focus:border-accent-purple transition-all"
              placeholder="Paste your meeting transcript here…"
            />
          )}

          {/* Metadata Row */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest ml-1">Meeting Name (Optional)</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-background-card border border-border-subtle rounded-xl px-4 py-3 text-sm focus:border-accent-purple outline-none"
                placeholder="Q2 Planning — May 2026"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest ml-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-background-card border border-border-subtle rounded-xl px-4 py-3 text-sm focus:border-accent-purple outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleUpload}
            disabled={isUploading || (!file && !text)}
            className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
              (file || text) ? "btn-primary shadow-glow-lg" : "bg-background-card text-text-muted cursor-not-allowed border border-border-subtle"
            }`}
          >
            {isUploading ? <Loader2 className="animate-spin" /> : <>Begin Analysis <ArrowRight size={20} /></>}
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
