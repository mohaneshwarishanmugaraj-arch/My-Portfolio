import { createContext, useContext, useState } from 'react'

const LightboxContext = createContext(() => {})

export function useLightbox() {
  return useContext(LightboxContext)
}

export function LightboxProvider({ children }) {
  const [src, setSrc] = useState(null)

  return (
    <LightboxContext.Provider value={setSrc}>
      {children}
      <div className={`lightbox ${src ? 'open' : ''}`} onClick={() => setSrc(null)}>
        <div className="lightbox-close">✕ close</div>
        {src && <img src={src} alt="preview" />}
      </div>
    </LightboxContext.Provider>
  )
}

/** Drop-in <img> that opens the shared lightbox on click. */
export function Zoomable({ src, alt, className = '' }) {
  const open = useLightbox()
  return (
    <img
      className={`zoomable ${className}`}
      src={src}
      alt={alt}
      onClick={() => open(src)}
    />
  )
}
