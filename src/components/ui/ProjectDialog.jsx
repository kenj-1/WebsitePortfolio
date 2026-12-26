import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import Skeleton from './Skeleton';
import { ProjectActionButtons, ProjectVisual } from './ProjectCard';

export default function ProjectDialog({ project, onClose, effectsEnabled = true, onAnnounce }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [asyncState, setAsyncState] = useState({
    status: 'idle',
    projectId: null,
    extraHighlights: null,
  });

  useEffect(() => {
    setSelectedGalleryIndex(0);
    const node = dialogRef.current;
    if (project && node && !node.open) {
      node.showModal();
      closeButtonRef.current?.focus({ preventScroll: true });
    }
  }, [project]);

  // Support optional async detail loaders (`project.loadDetails`) without delaying local content.
  useEffect(() => {
    if (!project || typeof project.loadDetails !== 'function') {
      setAsyncState({ status: 'idle', projectId: project?.id || null, extraHighlights: null });
      return undefined;
    }
    let cancelled = false;
    const controller = new AbortController();
    setAsyncState(prev => ({
      status: 'loading',
      projectId: project.id,
      extraHighlights: prev.projectId === project.id ? prev.extraHighlights : null,
    }));

    Promise.resolve(project.loadDetails({ signal: controller.signal }))
      .then(result => {
        if (cancelled) return;
        setAsyncState({
          status: 'ready',
          projectId: project.id,
          extraHighlights: Array.isArray(result?.highlights) ? result.highlights : [],
        });
      })
      .catch(error => {
        if (cancelled || error?.name === 'AbortError') return;
        setAsyncState(prev => ({
          status: 'error',
          projectId: project.id,
          extraHighlights: prev.projectId === project.id ? prev.extraHighlights : null,
        }));
        onAnnounce?.(`Additional details for ${project.name} could not load.`);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [project, onAnnounce]);

  const keepFocusInside = event => {
    if (event.key !== 'Tab') return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const controls = [
      ...dialog.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'),
    ].filter(control => control.getClientRects().length > 0);
    if (!controls.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last || document.activeElement === dialog)
    ) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!project) return null;

  const gallery = Array.isArray(project.gallery) ? project.gallery : [];
  const activeGalleryItem = gallery[selectedGalleryIndex] || null;

  const isDetailPending =
    asyncState.status === 'loading' &&
    asyncState.projectId === project.id &&
    !asyncState.extraHighlights;
  const displayHighlights =
    asyncState.projectId === project.id && Array.isArray(asyncState.extraHighlights)
      ? asyncState.extraHighlights
      : project.highlights;

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby="dialog-title"
      aria-modal="true"
      onClose={onClose}
      onKeyDown={keepFocusInside}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="dialog-inner">
        <button
          ref={closeButtonRef}
          type="button"
          className="dialog-close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close project details"
        >
          <X size={19} aria-hidden="true" />
        </button>
        <div className="dialog-visual">
          <div className="dialog-visual__stage">
            <ProjectVisual
              project={project}
              overrideSrc={activeGalleryItem?.src}
              overrideAlt={activeGalleryItem?.caption}
              effectsEnabled={effectsEnabled}
              priority={true}
              onAnnounce={onAnnounce}
            />
            <span className="visual-label">
              {activeGalleryItem
                ? `${selectedGalleryIndex + 1} / ${gallery.length} · ${activeGalleryItem.fileName}`
                : project.image
                  ? 'Project preview'
                  : 'Concept preview'}
            </span>
          </div>
          {gallery.length > 1 && (
            <div className="dialog-gallery" aria-label="Scanned project artifacts gallery">
              <div className="dialog-gallery__thumbs">
                {gallery.map((item, idx) => (
                  <button
                    key={item.fileName || idx}
                    type="button"
                    className={`dialog-gallery__thumb ${idx === selectedGalleryIndex ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedGalleryIndex(idx);
                      onAnnounce?.(
                        `Viewing artifact ${idx + 1} of ${gallery.length}: ${item.caption}`,
                      );
                    }}
                    aria-label={`View artifact ${idx + 1}: ${item.caption}`}
                    aria-pressed={idx === selectedGalleryIndex}
                  >
                    <img src={item.src} alt="" loading="lazy" decoding="async" />
                    <span>{item.fileName}</span>
                  </button>
                ))}
              </div>
              {activeGalleryItem?.caption && (
                <p className="dialog-gallery__caption">{activeGalleryItem.caption}</p>
              )}
            </div>
          )}
        </div>
        <div className="dialog-content" aria-busy={isDetailPending ? 'true' : undefined}>
          <div className="project-meta">
            <span>{project.type}</span>
            <span className="project-status-badge">{project.status}</span>
          </div>
          <h2 id="dialog-title">
            {project.name}
            <span className="period">.</span>
          </h2>
          <p className="dialog-lead">{project.description}</p>
          {(project.context || project.role || project.organizer || project.team || project.sourceFolder) && (
            <div className="dialog-meta">
              {project.context && (
                <div>
                  <span>Context</span>
                  <strong>{project.context}</strong>
                </div>
              )}
              {project.role && (
                <div>
                  <span>Role</span>
                  <strong>{project.role}</strong>
                </div>
              )}
              {project.team && (
                <div>
                  <span>Team</span>
                  <strong>{project.team}</strong>
                </div>
              )}
              {project.sourceFolder && (
                <div>
                  <span>Local Source</span>
                  <code>{project.sourceFolder}</code>
                </div>
              )}
            </div>
          )}
          {isDetailPending ? (
            <div className="dialog-block">
              <h3>Project details</h3>
              <div className="dialog-skeleton-stack">
                <Skeleton active={true} delayMs={150} effectsEnabled={effectsEnabled} className="skeleton--line" />
                <Skeleton active={true} delayMs={150} effectsEnabled={effectsEnabled} className="skeleton--line skeleton--line-short" />
              </div>
            </div>
          ) : (
            displayHighlights.length > 0 && (
              <div className="dialog-block">
                <h3>Key highlights</h3>
                <ul>
                  {displayHighlights.map(item => (
                    <li key={item}>
                      <span aria-hidden="true">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
          {project.techStackContext && (
            <div className="dialog-block dialog-tech-context">
              <h3>Tech Stack Context</h3>
              <p className="tech-context-paragraph">{project.techStackContext}</p>
            </div>
          )}
          {project.tags.length > 0 && (
            <div className="dialog-block">
              <h3>Technologies &amp; Focus</h3>
              <div className="tag-row">
                {project.tags.map(tag => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="dialog-action-row">
            <ProjectActionButtons project={project} />
          </div>
          <button
            type="button"
            className="text-link dialog-back"
            onClick={() => dialogRef.current?.close()}
          >
            <ArrowLeft size={16} /> Back to portfolio
          </button>
        </div>
      </div>
    </dialog>
  );
}
