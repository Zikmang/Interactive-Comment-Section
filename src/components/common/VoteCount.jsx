export default function VoteCount({ score, id, onVote, horizontal = false }) {
  return (
    <div className={`bg-slate-100 flex items-center rounded-xl p-2 gap-3 
      ${horizontal ? "flex-row" : "flex-col w-10"}`}>
      
      <button 
        onClick={() => onVote(id, 'plus')}
        className="text-indigo-300 hover:text-indigo-600 font-bold text-xl transition-colors px-1"
      >
        +
      </button>

      <span className="text-indigo-600 font-bold text-sm">
        {score}
      </span>

      <button 
        onClick={() => onVote(id, 'minus')}
        className="text-indigo-300 hover:text-indigo-600 font-bold text-xl transition-colors px-1"
      >
        -
      </button>
    </div>
  );
}