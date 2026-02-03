import './App.css'
import { useState, useEffect } from 'react'
import dataJson from './data/data.json'
import CommentsCard from './components/CommentsCard'
import Editor from './components/Editor'
import DeleteModal from './components/DeleteModal'

export default function App() {
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('interactive-comments');
    return saved ? JSON.parse(saved) : dataJson.comments;
  });
  
  const [currentUser] = useState(dataJson.currentUser);
  const [modal, setModal] = useState({ isOpen: false, id: null });

  useEffect(() => {
    localStorage.setItem('interactive-comments', JSON.stringify(comments))
  }, [comments]);

  const addComment = (text) => {
    const newComment = {
      id: Date.now(),
      content: text,
      createdAt: 'Just now',
      score: 0,
      user: currentUser,
      replies: []
    };
    setComments([...comments, newComment])
  }

  const handleReply = (parentId, text) => {
    const newReply = {
      id: Date.now(),
      content: text,
      createdAt: 'Just now',
      score: 0,
      user: currentUser
    };

    const updated = comments.map(c => {
      if (c.id === parentId) {
        return { 
          ...c, 
          replies: [...c.replies, { ...newReply, replyingTo: c.user.username }] 
        };
      }
      if (c.replies.some(r => r.id === parentId)) {
        const target = c.replies.find(r => r.id === parentId);
        return { 
          ...c, 
          replies: [...c.replies, { ...newReply, replyingTo: target.user.username }] 
        };
      }
      return c;
    });
    setComments(updated);
  }

  const updateComment = (id, text) => {
    const updated = comments.map(c => {
      if (c.id === id) return { ...c, content: text };
      return {
        ...c,
        replies: c.replies.map(r => r.id === id ? { ...r, content: text } : r)
      };
    });
    setComments(updated);
  }

  const deleteComment = () => {
    const updated = comments
      .filter(c => c.id !== modal.id)
      .map(c => ({ 
        ...c, 
        replies: c.replies.filter(r => r.id !== modal.id) 
      }));
    setComments(updated);
    setModal({ isOpen: false, id: null });
  };

  const updateScore = (id, type) => {
    const updated = comments.map(c => {
      if(c.id === id){
        return{...c, score: type === 'plus' ? c.score + 1 : c.score - 1}
      }
      return {
      ...c,
      replies: c.replies.map(r => 
        r.id === id ? { ...r, score: type === 'plus' ? r.score + 1 : r.score - 1 } : r
      )
    };
    });
    setComments(updated);
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 md:py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {comments.map(comment => (
          <div key={comment.id} className='flex flex-col gap-4'>
            <CommentsCard
              comment={comment}
              currentUser={currentUser}
              onUpdate={updateComment}
              onReply={handleReply} // Added
              onVote={updateScore}
              onDelete={() => setModal({ isOpen: true, id: comment.id })}
            />

            {comment.replies.length > 0 && (
              <div className='flex flex-col gap-4'>
                {comment.replies.map(reply => (
                  <CommentsCard
                    key={reply.id}
                    comment={reply}
                    currentUser={currentUser}
                    onUpdate={updateComment}
                    onReply={handleReply} // Added
                    onVote={updateScore}
                    onDelete={() => setModal({ isOpen: true, id: reply.id })}
                    isReply={true} // Added for visual indentation
                  />
                ))}
              </div>
            )}
          </div>
        ))}

        <Editor currentUser={currentUser} onSubmit={addComment} />

        {modal.isOpen && (
          <DeleteModal 
            onCancel={() => setModal({ isOpen: false, id: null })} 
            onConfirm={deleteComment} 
          />
        )}
      </div>
    </div>
  )
}