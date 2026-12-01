import { useState } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import { engineeringNotesData } from '../../data/notes';
import { Reveal, StaggerGroup, StaggerItem } from '../Motion/Reveal';
import './Notes.css';

export function Notes() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleNote = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="notes" className="section section--alt" aria-labelledby="notes-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Engineering Notes</span>
            <h2 id="notes-heading" className="section-title">
              Topics &amp; architectural notes in progress.
            </h2>
            <p className="section-subtitle">
              Working draft topics capturing patterns from backend engineering, API contracts, and full-stack product delivery.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="notes-grid">
          {engineeringNotesData.map((note) => {
            const isExpanded = expandedId === note.id;
            const isDraft = note.status === 'draft';

            return (
              <StaggerItem key={note.id} className="notes-grid__item">
                <article className="note-card">
                  <div className="note-card__top">
                    <div className="note-card__meta">
                      <span className="note-card__category">{note.category}</span>
                      <span
                        className={`note-card__status ${
                          isDraft ? 'note-card__status--draft' : 'note-card__status--published'
                        }`}
                      >
                        {isDraft ? 'Draft Topic' : note.publishedDate || 'Published'}
                      </span>
                    </div>

                    <h3 className="note-card__title">{note.title}</h3>
                    <p className="note-card__summary">{note.summary}</p>
                  </div>

                  <div className="note-card__bottom">
                    {isExpanded && (
                      <div className="note-card__outline" id={`note-outline-${note.id}`}>
                        <span className="note-card__outline-label">Planned sections</span>
                        <ul>
                          {note.outline.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="note-card__footer">
                      <ul className="note-card__tags" aria-label="Note tags">
                        {note.tags.map((tag) => (
                          <li key={tag} className="tech-badge">
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        className="note-card__toggle"
                        aria-expanded={isExpanded}
                        aria-controls={`note-outline-${note.id}`}
                        onClick={() => toggleNote(note.id)}
                      >
                        <FileText size={14} aria-hidden="true" />
                        <span>{isExpanded ? 'Hide outline' : 'View outline'}</span>
                        <ChevronDown
                          size={14}
                          className={`note-card__chevron ${isExpanded ? 'note-card__chevron--open' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
