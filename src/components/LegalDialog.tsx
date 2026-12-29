import { content } from '../content'
import { Icon } from './Icons'
import { Modal } from './Modal'

export type LegalKind = 'privacy' | 'terms'

interface LegalDialogProps {
  kind: LegalKind | null
  onClose: () => void
}

export function LegalDialog({ kind, onClose }: LegalDialogProps) {
  const legal = content.legal
  const doc = kind ? legal[kind] : null

  return (
    <Modal open={kind !== null} onClose={onClose} labelledBy="legal-dialog-title" closeLabel={legal.close} size="lg">
      {doc && (
        <article className="legal">
          <span className="placeholder-badge">
            <Icon name="shield" />
            {legal.badge}
          </span>
          <h2 id="legal-dialog-title" className="modal__title">
            {doc.title}
          </h2>
          <p className="modal__intro">{doc.intro}</p>

          <div className="legal__sections">
            {doc.sections.map((section, index) => (
              <section key={section.heading} className="legal__section">
                <h3>
                  <span className="legal__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.heading}
                </h3>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <div className="modal__actions">
            <button type="button" className="btn btn--primary" onClick={onClose}>
              {legal.close}
            </button>
          </div>
        </article>
      )}
    </Modal>
  )
}
