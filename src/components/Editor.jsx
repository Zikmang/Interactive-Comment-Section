import { useState } from "react"
import Button from "./common/Button";

export default function Editor({ currentUser, buttonText = "Send", onSubmit, placeholder = "Add a comment..." }) {
  const [text, setText] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text);
      setText("");
    }
  };

  const handleKeyDown = (e) => {
    // Submit on Ctrl+Enter or Cmd+Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4">
      {/* Input Container */}
      <div className={`relative bg-white rounded-3xl border transition-all duration-200 ${
        isFocused 
          ? 'border-slate-300 shadow-lg' 
          : 'border-slate-200 shadow-sm'
      }`}>
        {/* Textarea */}
        <textarea 
          placeholder={placeholder}
          className="w-full px-4 pt-4 pb-14 rounded-3xl resize-none outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
          style={{ minHeight: '52px', maxHeight: '200px' }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        
        {/* Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-3 pb-3">
          {/* Left Side - Upload button with Avatar */}
          <div className="flex items-center gap-2">
            {/* Upload Button */}
            <button 
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Attach file"
            >
              <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>

            {/* User Avatar */}
            <div className="relative">
              <img 
                src={currentUser?.image?.png} 
                className="w-7 h-7 rounded-full ring-1 ring-slate-200" 
                alt={`${currentUser?.username}'s avatar`}
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Character Counter */}
            {text.length > 0 && (
              <span className="text-xs text-slate-400">
                {text.length}
              </span>
            )}

            {/* Send Button */}
            <button
              onClick={handleSubmit}
              disabled={!text.trim()}
              className={`p-2 rounded-lg transition-all ${
                text.trim()
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
              aria-label={buttonText}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Keyboard Hint */}
      <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mt-2">
        <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] font-mono">
          {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}
        </kbd>
        <span>+</span>
        <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] font-mono">
          ↵
        </kbd>
        <span>to send</span>
      </div>
    </div>
  )
}