import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Icon } from './Icons'

interface ModalProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  closeLabel: string
  children: ReactNode
  size?: 'md' | 'lg'
}

/** Accessible dialog built on the native <dialog> element (focus trap + Escape for free). */
export function Modal({ open, onClose, labelledBy, closeLabel, children, size = 'md' }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleCancel = (event: Event) => {
      event.preventDefault()
      onClose()
    }
    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) onClose()
    }

    dialog.addEventListener('cancel', handleCancel)
    dialog.addEventListener('mousedown', handleBackdropClick)
    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      dialog.removeEventListener('mousedown', handleBackdropClick)
    }
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [open])

  return (
    <dialog ref={dialogRef} className={`modal modal--${size}`} aria-labelledby={labelledBy}>
      {open && (
        <div className="modal__panel">
          <button type="button" className="modal__close" aria-label={closeLabel} onClick={onClose}>
            <Icon name="close" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}
