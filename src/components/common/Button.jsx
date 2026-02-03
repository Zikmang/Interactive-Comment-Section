import React from 'react'

export default function Button({children, icon, variant = 'primary', onClick, className = ""}) {
  const styles = {
    primary: "bg-blue-600 text-white px-6 py-2.5 hover:bg-blue-400",
    danger: "bg-red-500 text-white px-6 py-2.5 hover:bg-red-300",
    ghost: "text-blue-600 hover:opacity-50",
    ghostDanger: "text-red-500 hover:opacity-50",
  }
    return (
    <button
        onClick={onClick}
        className={`rounded-lg font-bold uppercase text-sm transition-all active:scale-95 flex items-center gap-2 ${styles[variant]} ${className}`}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  )
}
