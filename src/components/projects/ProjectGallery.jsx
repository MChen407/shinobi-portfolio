
import { useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import '../../styles/project-gallery.css'

export default function ProjectGallery({ images = [], projectName }) {
  const [activeImage, setActiveImage] = useState(null)

  if (!images.length) return null

  return (
    <section className="project-gallery-section">
      <div className="project-gallery-heading">
        <span>06 — VISUAL SHOWCASE</span>
        <h2>Inside the project<span>.</span></h2>
      </div>

      <div className="project-gallery-grid">
        {images.map((image, index) => (
          <button
            type="button"
            className="gallery-image"
            key={image.src}
            onClick={() => setActiveImage(image)}
            aria-label={`Agrandir ${image.alt || projectName}`}
          >
            <img
              src={image.src}
              alt={image.alt || `${projectName} — capture ${index + 1}`}
              loading="lazy"
            />
            <span>
              0{index + 1}
              <ArrowUpRight size={16} />
            </span>
          </button>
        ))}
      </div>

      {activeImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu de l'image"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="gallery-close"
            aria-label="Fermer l'image"
            onClick={() => setActiveImage(null)}
          >
            <X size={24} />
          </button>

          <img
            src={activeImage.src}
            alt={activeImage.alt || projectName}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
