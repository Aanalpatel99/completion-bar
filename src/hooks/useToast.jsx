import { createContext, useContext, useState, useCallback } from 'react'

const ToastCtx = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ msg: '', visible: false })

  const show = useCallback((msg) => {
    setToast({ msg, visible: true })
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2400)
  }, [])

  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div style={{
        position: 'fixed',
        bottom: 106,
        left: '50%',
        transform: toast.visible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(12px)',
        background: '#1e1230',
        color: 'white',
        padding: '9px 24px',
        borderRadius: 24,
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: 'italic',
        fontSize: 15,
        opacity: toast.visible ? 1 : 0,
        transition: 'all 0.3s',
        zIndex: 999,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        maxWidth: '88vw',
        letterSpacing: '0.2px',
      }}>
        {toast.msg}
      </div>
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)
