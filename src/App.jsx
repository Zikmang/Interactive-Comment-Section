// src/App.jsx
import { useState, useEffect } from 'react';
import dataJson from './data/data.json';
import CommentsCard from './components/CommentsCard';
import Editor from './components/Editor';
import DeleteModal from './components/DeleteModal';
import { updateNode, deleteNode } from './utilis';


export default function App() {
  // Initialize state from LocalStorage or JSON file
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('interactive-comments');
    return saved ? JSON.parse(saved) : dataJson.comments;
  });
  
  const [currentUser] = useState(dataJson.currentUser);
  const [modal, setModal] = useState({ isOpen: false, id: null });

  // Persist to LocalStorage whenever comments change
  useEffect(() => {
    localStorage.setItem('interactive-comments', JSON.stringify(comments));
  }, [comments]);

  // --- CRUD Actions ---

  const addComment = (text) => {
    const newComment = {
      id: Date.now(),
      content: text,
      createdAt: 'Just now',
      score: 0,
      user: currentUser,
      replies: []
    };
    setComments([...comments, newComment]);
  };

  const handleReply = (parentId, text, replyingToUsername) => {
    const newReply = {
      id: Date.now(),
      content: text,
      createdAt: 'Just now',
      score: 0,
      replyingTo: replyingToUsername,
      user: currentUser,
      replies: []
    };

    setComments((prev) => 
      updateNode(prev, parentId, (node) => ({
        ...node,
        replies: [...node.replies, newReply]
      }))
    );
  };

  const updateComment = (id, text) => {
    setComments((prev) => 
      updateNode(prev, id, (node) => ({ ...node, content: text }))
    );
  };

  const updateScore = (id, type) => {
    setComments((prev) => 
      updateNode(prev, id, (node) => ({
        ...node,
        score: type === 'plus' ? node.score + 1 : (node.score - 1 < 0 ? 0 : node.score - 1)
      }))
    );
  };

  const handleDeleteConfirm = () => {
    setComments((prev) => deleteNode(prev, modal.id));
    setModal({ isOpen: false, id: null });
  };


  const renderComments = (commentList) => {
    return commentList.map((comment) => (
      <div key={comment.id} className='flex flex-col gap-4'>
        <CommentsCard
          comment={comment}
          currentUser={currentUser}
          onUpdate={updateComment}
          onReply={handleReply}
          onVote={updateScore}
          onDelete={() => setModal({ isOpen: true, id: comment.id })}
        />
        
        {comment.replies && comment.replies.length > 0 && (
          <div className='pl-4 border-l-2 border-gray-200 ml-4 md:pl-10 md:ml-10 flex flex-col gap-4'>
            {renderComments(comment.replies)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 md:py-16 font-rubik">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        
        {renderComments(comments)}

        <Editor 
          currentUser={currentUser} 
          onSubmit={addComment} 
          actionText="SEND"
        />

        {modal.isOpen && (
          <DeleteModal 
            onCancel={() => setModal({ isOpen: false, id: null })} 
            onConfirm={handleDeleteConfirm} 
          />
        )}
      </div>
    </div>
  );
}