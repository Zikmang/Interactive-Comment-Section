import Button from "./common/Button";
import { useEffect } from "react";

export default function DeleteModal({ onCancel, onConfirm }) {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };
    
    document.addEventListener("keydown", handleEscape);
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [onCancel]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-overlayFade"
      onClick={onCancel}
    >
      <div 
        className="w-full max-w-md rounded-2xl bg-white p-6 md:p-8 shadow-2xl animate-modalSlideIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-red-100 p-3">
            <svg 
              className="w-8 h-8 text-red-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="mb-3 text-center text-2xl font-bold text-slate-800">
          Delete comment
        </h2>
        
        {/* Description */}
        <p className="mb-6 text-center leading-relaxed text-slate-600">
          Are you sure you want to delete this comment? This action cannot be undone and will permanently remove the comment.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={onCancel}
            className="flex-1 rounded-xl bg-slate-600 hover:bg-slate-700 py-3.5 text-sm font-bold uppercase text-white transition-all hover:shadow-lg active:scale-95 order-2 sm:order-1"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            No, Cancel
          </Button>
          
          <Button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-600 hover:bg-red-700 py-3.5 text-sm font-bold uppercase text-white transition-all hover:shadow-lg active:scale-95 order-1 sm:order-2"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Yes, Delete
          </Button>
        </div>

        {/* Close hint */}
        <p className="mt-4 text-center text-xs text-slate-400">
          Press <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono">Esc</kbd> to cancel
        </p>
      </div>
    </div>
  );
}