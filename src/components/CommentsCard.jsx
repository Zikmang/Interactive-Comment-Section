import { useState } from "react";
import VoteCount from "./common/VoteCount";
import Button from "./common/Button";
import Editor from "./Editor";

export default function CommentsCard({ 
  comment, 
  currentUser, 
  onUpdate, 
  onDelete, 
  onReply, 
  isReply = false,
  onVote
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [isReplying, setIsReplying] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isUser = currentUser?.username === comment.user.username;

  const handleReplySubmit = (text) => {
    onReply(comment.id, text);
    setIsReplying(false);
  };

  const handleUpdateSubmit = () => {
    onUpdate(comment.id, content);
    setIsEditing(false);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(), 150);
  };

  return (
    <div 
      className={`flex flex-col gap-4 transition-all duration-200 ${
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      } ${
        isReply 
          ? "border-l-2 border-slate-300 hover:border-blue-400 ml-4 md:ml-10 pl-4 md:pl-6 transition-colors" 
          : ""
      }`}
    >
      {/* Main Card */}
      <div className="bg-white hover:shadow-md transition-shadow duration-200 p-4 md:p-6 rounded-xl border border-slate-100 flex flex-col md:flex-row gap-4 group">
        
        {/* Desktop Vote Count */}
        <div className="hidden md:block shrink-0">
          <VoteCount 
            id={comment.id} 
            score={comment.score} 
            onVote={onVote} 
            horizontal={false} 
          />
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <img 
                  src={comment.user.image.png} 
                  alt={`${comment.user.username}'s avatar`}
                  className="w-9 h-9 rounded-full ring-2 ring-slate-100 transition-transform group-hover:scale-105" 
                />
                {isUser && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-600 rounded-full border-2 border-white"></div>
                )}
              </div>
              
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-slate-800 hover:text-blue-600 transition-colors cursor-pointer">
                  {comment.user.username}
                </span>
                
                {isUser && (
                  <span className="bg-linear-to-r from-blue-600 to-blue-700 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase shadow-sm">
                    You
                  </span>
                )}
                
                <span className="text-slate-400 text-sm">{comment.createdAt}</span>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex gap-2 items-center">
              {isUser ? (
                <>
                  <Button 
                    variant="ghostDanger" 
                    onClick={handleDelete}
                    className="hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => setIsEditing(!isEditing)}
                    className="hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </Button>
                </>
              ) : (
                <Button 
                  variant="ghost" 
                  onClick={() => setIsReplying(!isReplying)}
                  className="hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                  Reply
                </Button>
              )}
            </div>
          </div>

          {/* Body Content */}
          {isEditing ? (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <div className="relative">
                <textarea
                  className="w-full border-2 border-slate-200 focus:border-blue-500 p-4 rounded-xl resize-none min-h-30 outline-none text-slate-700 transition-all duration-200 shadow-sm focus:shadow-md"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Update your comment..."
                  autoFocus
                />
                <div className="absolute bottom-3 right-3 text-xs text-slate-400">
                  {content.length} characters
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button 
                  variant="ghost" 
                  onClick={() => {
                    setIsEditing(false);
                    setContent(comment.content);
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleUpdateSubmit}
                  disabled={!content.trim() || content === comment.content}
                  className="shadow-md hover:shadow-lg transition-shadow"
                >
                  Update
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-slate-600 leading-relaxed space-y-2">
              <p className="wrap-break-word">
                {comment.replyingTo && (
                  <span className="text-blue-600 font-semibold mr-1 hover:text-blue-700 cursor-pointer transition-colors">
                    @{comment.replyingTo}
                  </span>
                )}
                {comment.content}
              </p>
            </div>
          )}

          {/* Mobile Footer */}
          <div className="flex md:hidden justify-between items-center mt-4 pt-4 border-t border-slate-100">
            <VoteCount 
              id={comment.id} 
              score={comment.score} 
              onVote={onVote}
              horizontal={true} 
            />
            <div className="flex gap-2">
              {isUser ? (
                <>
                  <Button 
                    variant="ghostDanger" 
                    onClick={handleDelete}
                    className="hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => setIsEditing(!isEditing)}
                    className="hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </Button>
                </>
              ) : (
                <Button 
                  variant="ghost" 
                  onClick={() => setIsReplying(!isReplying)}
                  className="hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                  Reply
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reply Editor */}
      {isReplying && (
        <div className="animate-fadeIn ml-0 md:ml-12">
          <Editor 
            currentUser={currentUser} 
            buttonText="Reply" 
            onSubmit={handleReplySubmit}
            placeholder={`Replying to @${comment.user.username}...`}
          />
        </div>
      )}
    </div>
  );
}