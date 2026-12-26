import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronDown,
  ExternalLink,
  FileSpreadsheet,
  Github,
  Images,
  Music2,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import Arrow from './Arrow';
import LinkPreview from './LinkPreview';
import Skeleton from './Skeleton';
import TiltCard from './TiltCard';

const MUSIC_BAR_HEIGHTS = [38, 68, 92, 52, 76, 44, 88, 60, 35, 74, 95, 48];
const SHEET_CELL_KINDS = [
  'head', 'head', 'head', 'head',
  'key', 'cell', 'cell', 'cell',
  'key', 'cell', 'cell', 'cell',
  'key', 'cell', 'cell', 'cell',
  'key', 'cell', 'cell', 'cell',
];

function retryImageSource(source, attempt) {
  if (attempt === 0) return source;
  try {
    const url = new URL(source, window.location.href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return source;
    url.searchParams.set('_portfolio_retry', String(attempt));
    return url.href;
  } catch {
    return source;
  }
}

// Keep a successful retry URL for later card/dialog mounts; the browser reuses its image cache.
const successfulImageSources = new Map();

export function ProjectImage({
  project,
  overrideSrc,
  overrideAlt,
  onOpen,
  effectsEnabled = true,
  priority = false,
  onAnnounce,
}) {
  const activeImage = overrideSrc || project.image;
  const activeAlt = overrideAlt || project.imageAlt || `${project.name} project screenshot`;
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState(() =>
    successfulImageSources.has(activeImage) ? 'ready' : 'loading',
  );
  const [source, setSource] = useState(
    () => successfulImageSources.get(activeImage) || activeImage,
  );
  const imageRef = useRef(null);
  const visualRef = useRef(null);
  const openButtonRef = useRef(null);
  const requestIdRef = useRef(0);
  const announcedRetryRef = useRef(false);

  useEffect(() => {
    setSource(successfulImageSources.get(activeImage) || activeImage);
    setAttempt(0);
  }, [activeImage]);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return undefined;
    const currentRequestId = ++requestIdRef.current;
    let settled = false;

    const finalizeReady = () => {
      if (settled || requestIdRef.current !== currentRequestId) return;
      settled = true;
      successfulImageSources.set(activeImage, source);
      setStatus('ready');
      if (announcedRetryRef.current) {
        announcedRetryRef.current = false;
        onAnnounce?.(`Loaded preview image for ${project.name}.`);
        openButtonRef.current?.focus({ preventScroll: true });
      }
    };

    const finalizeError = () => {
      if (settled || requestIdRef.current !== currentRequestId) return;
      settled = true;
      if (successfulImageSources.get(activeImage) === source) {
        successfulImageSources.delete(activeImage);
      }
      setStatus('error');
      onAnnounce?.(`Preview image for ${project.name} could not load. Retry available.`);
    };

    const handleLoad = async () => {
      if (settled || requestIdRef.current !== currentRequestId) return;
      try {
        await image.decode?.();
      } catch {
        finalizeError();
        return;
      }
      finalizeReady();
    };

    const handleError = () => {
      finalizeError();
    };

    if (image.complete) {
      if (image.naturalWidth > 0) {
        handleLoad();
        return () => {
          requestIdRef.current += 1;
        };
      }
      if (image.currentSrc) {
        handleError();
        return () => {
          requestIdRef.current += 1;
        };
      }
    }

    setStatus('loading');
    image.addEventListener('load', handleLoad);
    image.addEventListener('error', handleError);

    return () => {
      requestIdRef.current += 1;
      image.removeEventListener('load', handleLoad);
      image.removeEventListener('error', handleError);
    };
  }, [activeImage, project.name, source, onAnnounce]);

  const retry = () => {
    announcedRetryRef.current = true;
    onAnnounce?.(`Retrying preview image for ${project.name}…`);
    visualRef.current?.focus({ preventScroll: true });
    setStatus('loading');
    const nextAttempt = attempt + 1;
    setAttempt(nextAttempt);
    setSource(
      successfulImageSources.get(activeImage) || retryImageSource(activeImage, nextAttempt),
    );
  };

  const useSrcSet =
    !overrideSrc && attempt === 0 && project.imageSrcSet ? project.imageSrcSet : undefined;

  return (
    <div className="project-visual visual-photo" ref={visualRef} tabIndex={-1}>
      <div className="project-image-media" aria-busy={status === 'loading'}>
        <Skeleton
          active={status === 'loading'}
          delayMs={150}
          shimmer={true}
          effectsEnabled={effectsEnabled}
          className="skeleton--fill"
        />
        <img
          key={source}
          ref={imageRef}
          src={source}
          srcSet={useSrcSet}
          sizes={useSrcSet ? project.imageSizes : undefined}
          width={project.imageWidth || 1280}
          height={project.imageHeight || 720}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          alt={activeAlt}
          className={status === 'ready' ? 'is-ready' : ''}
          aria-hidden={status !== 'ready'}
          style={
            !overrideSrc
              ? {
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  borderTopLeftRadius: 'inherit',
                  borderTopRightRadius: 'inherit',
                }
              : undefined
          }
        />
      </div>
      {onOpen && status !== 'error' && (
        <button
          ref={openButtonRef}
          type="button"
          className="project-image-open"
          onClick={event => onOpen(event.currentTarget)}
          aria-label={`View details for ${project.name}`}
        />
      )}
      {status === 'error' && (
        <div className="project-image-error">
          <p className="project-image-error__title">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Image couldn’t load.</span>
          </p>
          <div className="project-image-error__actions">
            <button type="button" className="project-image-error__retry" onClick={retry}>
              <RotateCcw size={13} aria-hidden="true" />
              <span>Retry image</span>
            </button>
            {onOpen && (
              <button
                type="button"
                className="project-image-error__details"
                onClick={event => onOpen(event.currentTarget)}
              >
                Open details
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectVisual({
  project,
  overrideSrc,
  overrideAlt,
  onOpen,
  effectsEnabled = true,
  priority = false,
  onAnnounce,
}) {
  const imageSource = overrideSrc || project.image;
  if (imageSource) {
    return (
      <ProjectImage
        key={`${project.id}:${imageSource}`}
        project={project}
        overrideSrc={overrideSrc}
        overrideAlt={overrideAlt}
        onOpen={onOpen}
        effectsEnabled={effectsEnabled}
        priority={priority}
        onAnnounce={onAnnounce}
      />
    );
  }
  if (project.visual === 'achievement') {
    return (
      <div className="project-visual visual-achievement" aria-hidden="true">
        <div className="achievement-emblem">
          {project.orgLogo ? (
            <img
              src={project.orgLogo}
              alt=""
              className="achievement-emblem__logo"
              width="48"
              height="48"
              loading="lazy"
            />
          ) : (
            <Award size={32} />
          )}
        </div>
        <div className="achievement-caption">
          <span>{project.organizer || 'ACADEMIC DISTINCTION'}</span>
          <strong>{project.name}</strong>
          <small>{project.date || project.status}</small>
        </div>
      </div>
    );
  }
  if (project.visual === 'music') {
    return (
      <div className="project-visual visual-music" aria-hidden="true">
        <div className="music-window">
          <div className="window-top">
            <span className="window-dots">● ● ●</span>
            <span>EMPATHTUNE PROTOTYPE</span>
            <Music2 size={15} />
          </div>
          <div className="music-content">
            <div className="album">
              <span>
                e<span>.</span>
              </span>
              <div className="album-wave" />
            </div>
            <div className="music-copy">
              <span>MOOD &amp; FEEDBACK QUEUE</span>
              <b>
                Music that
                <br />
                <i>adapts to you.</i>
              </b>
              <div className="music-bars">
                {MUSIC_BAR_HEIGHTS.map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
          <div className="music-bottom">
            <span>◁</span>
            <span className="play">▶</span>
            <span>▷</span>
            <div className="track-line">
              <i />
            </div>
            <span>∞</span>
          </div>
        </div>
      </div>
    );
  }
  if (project.visual === 'document') {
    return (
      <div className="project-visual visual-document" aria-hidden="true">
        <div className="paper paper-back">
          <span>DOCS</span>
          <i />
          <i />
          <i className="paper-line-short" />
        </div>
        <div className="paper paper-front">
          <div className="sheet-top">
            <span>EXCELLENT</span>
            <FileSpreadsheet size={18} />
          </div>
          <div className="sheet-grid">
            {SHEET_CELL_KINDS.map((kind, index) => (
              <i key={index} data-cell={kind} />
            ))}
          </div>
          <span className="sheet-footer">STRUCTURED WORKBOOK ↗</span>
        </div>
        <span className="convert-bubble">
          <ArrowRight size={18} />
        </span>
      </div>
    );
  }
  return (
    <div className="project-visual visual-game" aria-hidden="true">
      <div className="game-rings">
        <div className="gem gem-outer">
          <div className="gem gem-inner">✦</div>
        </div>
      </div>
      <div className="game-caption">
        <span>TURN-BASED BATTLES</span>
        <strong>ENCANTADIA</strong>
        <small>JAVA &amp; SWING GAME</small>
      </div>
    </div>
  );
}

export function ProjectActionButtons({ project }) {
  const isInDevelopment = project.status === 'in-development' || project.id === 'empathtune-web';

  if (isInDevelopment) {
    return (
      <div className="tech-context-action-wrap">
        <button
          type="button"
          disabled
          className="tech-drawer-btn tech-drawer-btn--disabled"
          aria-disabled="true"
        >
          <span className="tech-drawer-btn__dot" aria-hidden="true" />
          <span>In Development</span>
        </button>
      </div>
    );
  }

  const hasDemo = Boolean(project.demoUrl);
  const hasRepo = Boolean(project.repoUrl);

  if (!hasDemo && !hasRepo) return null;

  return (
    <div className="tech-context-action-wrap">
      {hasDemo && (
        <LinkPreview
          variant="figma"
          href={project.demoUrl}
          title={project.name}
          subtitle={project.summary}
          image={project.image}
          ctaHint="Interactive Prototype • Click to open"
        >
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tech-drawer-btn"
            aria-label={`${project.demoLabel || 'View Figma Prototype'} for ${project.name}`}
          >
            <span>{project.demoLabel || 'View Figma Prototype'}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </LinkPreview>
      )}
      {hasRepo && (
        <LinkPreview
          variant="github"
          href={project.repoUrl}
          title={project.name}
          subtitle={project.summary}
          image={project.image}
          ctaHint="Open Repository"
        >
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tech-drawer-btn"
            aria-label={`${project.repoLabel || 'View GitHub Repo'} for ${project.name}`}
          >
            <Github size={13} aria-hidden="true" />
            <span>{project.repoLabel || 'View GitHub Repo'}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </LinkPreview>
      )}
    </div>
  );
}

export default function ProjectCard({
  project,
  featured,
  onOpen,
  motionEnabled,
  motionSuspended,
  onAnnounce,
  ctaLabel = 'View project details',
}) {
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const handleOpen = trigger => onOpen(project, trigger);
  const galleryCount = Array.isArray(project.gallery) ? project.gallery.length : 0;
  const bullets =
    Array.isArray(project.bullets) && project.bullets.length > 0
      ? project.bullets
      : project.highlights;
  const isRecognitionCard = project.visual === 'achievement';

  return (
    <TiltCard
      as="article"
      className={`project-card ${featured ? 'featured' : ''} ${detailsExpanded ? 'is-expanded' : ''}`}
      tiltClassName="project-card__tilt"
      surfaceClassName={`project-card__surface ${isRecognitionCard ? 'card uiverse-3d-card' : ''}`.trim()}
      enabled={motionEnabled}
      suspended={motionSuspended}
      intensity={featured ? 1.8 : 2.5}
      lift={featured ? 2 : 3}
    >
      {project.image ? (
        <div className="project-visual-frame tilt-depth">
          <ProjectVisual
            project={project}
            onOpen={handleOpen}
            effectsEnabled={motionEnabled}
            onAnnounce={onAnnounce}
          />
          <span className="visual-label">
            {galleryCount > 1 ? (
              <>
                <Images size={12} aria-hidden="true" />
                <span>{galleryCount} artifacts</span>
              </>
            ) : (
              'Project preview'
            )}
          </span>
        </div>
      ) : (
        <button
          type="button"
          className="project-image-button tilt-depth"
          onClick={event => handleOpen(event.currentTarget)}
          aria-label={`View details for ${project.name}`}
        >
          <ProjectVisual project={project} effectsEnabled={motionEnabled} />
          <span className="visual-label">
            {project.visual === 'achievement' ? 'Verified recognition' : 'Concept preview'}
          </span>
        </button>
      )}
      <div className="project-body tilt-depth tilt-depth--near">
        <div className="project-meta">
          <span>{project.type}</span>
          <span className="project-status-badge">{project.status}</span>
        </div>
        <div className="project-title-row">
          {isRecognitionCard ? (
            <h2 className="project-title">{project.name}</h2>
          ) : (
            <h3 className="project-title">{project.name}</h3>
          )}
          <button
            type="button"
            className="round-button"
            onClick={event => handleOpen(event.currentTarget)}
            aria-label={`View details for ${project.name}`}
          >
            <Arrow diagonal size={18} />
          </button>
        </div>
        {(project.role || project.context || project.team) && (
          <p className="project-contribution">
            {project.role ? (
              <>
                <strong>Role:</strong> {project.role}
                {project.team ? ` · ${project.team}` : ''}
                {project.context ? ` · ${project.context}` : ''}
              </>
            ) : (
              project.context
            )}
          </p>
        )}
        <p className="project-summary">{project.summary}</p>
        <div className="tag-row">
          {project.tags.map(tag => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <button
            type="button"
            className={`tech-context-toggle ${detailsExpanded ? 'is-expanded' : ''}`}
            aria-expanded={detailsExpanded}
            aria-controls={`tech-drawer-${project.id}`}
            onClick={() => {
              setDetailsExpanded(prev => {
                const next = !prev;
                onAnnounce?.(
                  `${next ? 'Expanded' : 'Collapsed'} details and tech stack context for ${project.name}.`,
                );
                return next;
              });
            }}
          >
            <Terminal size={13} aria-hidden="true" className="tech-context-toggle__terminal" />
            <span>View Details &amp; Tech Stack</span>
            <ChevronDown size={14} aria-hidden="true" className="tech-context-toggle__chevron" />
          </button>

          <button
            type="button"
            className="project-link"
            onClick={event => handleOpen(event.currentTarget)}
          >
            {ctaLabel} <Arrow diagonal size={14} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {detailsExpanded && (
            <motion.div
              id={`tech-drawer-${project.id}`}
              className="tech-context-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="tech-context-drawer__inner">
                {bullets.length > 0 && (
                  <div className="tech-context-block">
                    <span className="tech-context-label">// KEY HIGHLIGHTS &amp; DELIVERABLES</span>
                    <ul className="tech-context-bullets">
                      {bullets.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.techStackContext && (
                  <div className="tech-context-block">
                    <span className="tech-context-label">// TECH STACK CONTEXT</span>
                    <p className="tech-context-paragraph">{project.techStackContext}</p>
                  </div>
                )}
                <ProjectActionButtons project={project} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TiltCard>
  );
}
