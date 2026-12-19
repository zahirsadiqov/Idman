import { useEffect, useRef } from 'react'
import { IconX } from '@tabler/icons-react'

export default function Dialog({ title, className = '', close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog className={className} ref={ref} aria-label={title} onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div className="dialog-body">
        <div className="dialog-header">
          <h2>{title}</h2>
          <button aria-label="Bağla" className="icon-button" onClick={close}><IconX size={21} /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
