import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Check, Loader2, ArrowRight, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import meetingService from "../services/meetingService";
import { usePolling } from "../hooks/usePolling";

const WaveformBar = ({ delay }) => (
  <motion.div
    animate={{ 
      height: ["12px", "48px", "12px"],
      backgroundColor: ["#7C5CFF", "#4DA3FF", "#7C5CFF"]
    }}
    transition={{ 
      duration: 1.2, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className="w-2 rounded-full"
  />
);

const Step = ({ label, status }) => (
  <div className="flex items-center gap-4 py-3">
    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
      status === 'complete' ? 'bg-success border-success' :
      status === 'active' ? 'border-accent-purple' : 'border-border-default'
    }`}>
      {status === 'complete' ? <Check size={14} className="text-background-primary" /> :
      status === 'active' ? <div className="w-1.5 h-1.5 bg-accent-purple rounded-full animate-pulse" /> : null}
    </div>
    <span className={`text-sm font-medium ${
      status === 'complete' ? 'text-text-secondary' :
      status === 'active' ? 'text-white font-bold' : 'text-text-muted'
    }`}>
      {label}
    </span>
  </div>
);

export default function ProcessingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(10);
  
  const { data: statusData, error: pollError } = usePolling(
    () => meetingService.getMeetingStatus(id),
    3000,
    !!id
  );

  useEffect(() => {
    if (!statusData) return;

    if (statusData.processing_status === 'complete') {
      setProgress(100);
      setTimeout(() => navigate(`/results/${id}`), 1500);
    } else if (statusData.processing_status === 'failed') {
      // Handle error
    } else if (statusData.processing_status === 'extracting') {
      setProgress(75);
    } else if (statusData.processing_status === 'transcribing') {
      setProgress(40);
    }
  }, [statusData, id, navigate]);

  const stepStatus = (targetStep) => {
    if (!statusData) return targetStep === 1 ? 'active' : 'pending';
    
    const status = statusData.processing_status;
    
    if (targetStep === 1) return 'complete'; // File received is always complete if we are here
    
    if (targetStep === 2) {
      if (status === 'transcribing') return 'active';
      if (['extracting', 'complete'].includes(status)) return 'complete';
      return 'pending';
    }
    
    if (targetStep === 3) {
      if (status === 'extracting') return 'active';
      if (status === 'complete') return 'complete';
      return 'pending';
    }
    
    if (targetStep === 4) {
      if (status === 'complete') return 'complete';
      return 'pending';
    }
    
    return 'pending';
  };

  return (
    <div className="min-h-screen bg-background-primary flex items-center justify-center p-6 relative overflow-hidden">
      {/* Neural Pulse Decorative Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[0, 90, 180, 270].map(rotation => (
          <motion.div
            key={rotation}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: rotation/100 }}
            className="absolute top-1/2 left-1/2 w-[400px] h-[1px] bg-accent-purple blur-[1px]"
            style={{ transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}
          />
        ))}
      </div>

      <div className="w-full max-w-[480px] text-center z-10">
        <p className="text-xs text-text-muted uppercase tracking-[0.2em] mb-4">Neural Analysis in Progress</p>
        <h1 className="text-3xl font-heading font-bold mb-12">Synthesizing Meeting Intelligence</h1>

        {statusData?.processing_status === 'failed' && (
          <div className="mb-10 p-5 bg-error/10 border border-error/20 rounded-3xl text-left flex gap-4">
            <AlertCircle className="text-error shrink-0" />
            <div>
              <p className="text-sm font-bold text-error">Analysis Failed</p>
              <p className="text-xs text-error/80 mt-1">{statusData.error_message || "An unknown error occurred during processing."}</p>
              <button 
                onClick={() => navigate('/upload')}
                className="mt-4 text-xs font-bold text-white bg-error px-4 py-2 rounded-lg"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Waveform Animation */}
        <div className="flex items-center justify-center gap-2 mb-16 h-12">
          {[0, 0.2, 0.4, 0.2, 0].map((delay, i) => (
            <WaveformBar key={i} delay={delay} />
          ))}
        </div>

        {/* Step Progress */}
        <div className="bg-background-card border border-border-subtle rounded-3xl p-8 mb-10 text-left">
          <Step label="File Received & Validated" status={stepStatus(1)} />
          <div className="ml-3 w-[1px] h-4 border-l border-dashed border-border-subtle" />
          <Step label="AI Transcription Engine Active" status={stepStatus(2)} />
          <div className="ml-3 w-[1px] h-4 border-l border-dashed border-border-subtle" />
          <Step label="Deep Intelligence Extraction (Gemini)" status={stepStatus(3)} />
          <div className="ml-3 w-[1px] h-4 border-l border-dashed border-border-subtle" />
          <Step label="Generating Intelligence Report" status={stepStatus(4)} />
        </div>

        {/* Progress Bar */}
        <div className="space-y-4">
          <div className="w-full h-2 bg-background-card rounded-full overflow-hidden border border-border-subtle">
            <motion.div 
              className="h-full bg-gradient-to-r from-accent-purple to-accent-blue shadow-glow-sm"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-bold text-text-muted uppercase tracking-widest px-1">
            <span>Progress: {Math.round(progress)}%</span>
            <span>Estimated: {statusData?.processing_status === 'extracting' ? '~5' : '~15'} seconds remaining</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/dashboard')}
          className="mt-12 text-text-muted hover:text-error text-xs font-semibold uppercase tracking-widest transition-colors"
        >
          Cancel Analysis
        </button>
      </div>
    </div>
  );
}
