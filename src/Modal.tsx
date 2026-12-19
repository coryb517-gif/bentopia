import { useLayoutEffect, useRef, type ReactNode } from 'react'

export default function Modal({ children, label, close, className }: {
  children: ReactNode
  label: string
  close?: () => void
  className: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={className} aria-label={label}
    onClick={e => { if (e.target === e.currentTarget) close?.() }}
    onCancel={e => { e.preventDefault(); close?.() }}>
    {children}
  </dialog>
}
