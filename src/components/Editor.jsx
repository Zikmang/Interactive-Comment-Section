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
    <div className={`bg-white p-4 md:p-6 rounded-xl border-2 transition-all duration-200 shadow-sm hover:shadow-md ${
      isFocused ? 'border-blue-500 shadow-md' : 'border-slate-200'
    }`}>
      <div className="flex flex-col md:flex-row items-start gap-4">
        {/* Avatar - Desktop */}
        <div className="hidden md:block shrink-0">
          <img 
            src={currentUser?.image?.png} 
            className="w-10 h-10 rounded-full ring-2 ring-slate-100 transition-transform hover:scale-105" 
            alt={`${currentUser?.username}'s avatar`}
          />
        </div>

        {/* Input Section */}
        <div className="flex-1 w-full flex flex-col gap-3">
          {/* Mobile Header */}
          <div className="flex md:hidden items-center gap-2 mb-1">
            <img 
              src={currentUser?.image?.png} 
              className="w-8 h-8 rounded-full ring-2 ring-slate-100" 
              alt={`${currentUser?.username}'s avatar`}
            />
            <span className="text-sm text-slate-600">
              Commenting as <span className="font-semibold text-slate-800">{currentUser?.username}</span>
            </span>
          </div>

          {/* Textarea */}
          <div className="relative">
            <textarea 
              placeholder={placeholder}
              className={`w-full border-2 rounded-lg p-4 min-h-25 md:min-h-30 resize-none outline-none transition-all duration-200 text-slate-700 placeholder:text-slate-400 ${
                isFocused 
                  ? 'border-blue-400 bg-blue-50/30 shadow-sm' 
                  : 'border-slate-200 bg-slate-50/50'
              }`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={handleKeyDown}
            />
            
            {/* Character Counter */}
            {text.length > 0 && (
              <div className="absolute bottom-3 left-4 text-xs text-slate-400 animate-fadeIn">
                {text.length} characters
              </div>
            )}
          </div>

          {/* Actions Row */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            {/* Keyboard Hint - Desktop */}
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
              <kbd className="px-2 py-1 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono shadow-sm">
                Ctrl
              </kbd>
              <span>+</span>
              <kbd className="px-2 py-1 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono shadow-sm">
                Enter
              </kbd>
              <span className="ml-1">to send</span>
            </div>

            {/* Spacer */}
            <div className="flex-1 hidden sm:block"></div>

            {/* Submit Button */}
            <Button 
              onClick={handleSubmit}
              disabled={!text.trim()}
              className="shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-md w-full sm:w-auto"
            >
              <svg className="w-4 h-4 inline mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              {buttonText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}