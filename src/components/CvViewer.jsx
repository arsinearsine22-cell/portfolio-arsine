import { useEffect } from 'react'
import './CvViewer.css'

function CvViewer({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="cv-overlay" onClick={onClose}>
      <div className="cv-box" onClick={(e) => e.stopPropagation()}>
        <div className="cv-bar">
          <span className="label">Curriculum vitae</span>
          <div className="cv-actions">
            <a className="btn" href="/cv-arsine.pdf" download="CV-Arsine.pdf">
              Télécharger ↓
            </a>
            <a className="btn" href="/cv-arsine.pdf" target="_blank" rel="noreferrer">
              Nouvel onglet ↗
            </a>
            <button className="btn" onClick={onClose}>
              Fermer ✕
            </button>
          </div>
        </div>
        <iframe title="CV Arsine" src="/cv-arsine.pdf#view=FitH" />
        <p className="cv-note">
          Si le CV ne s’affiche pas sur votre téléphone, utilisez « Nouvel onglet » ou « Télécharger ».
        </p>
      </div>
    </div>
  )
}

export default CvViewer