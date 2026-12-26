import { cloneElement, isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Facebook,
  FileText,
  Figma,
  FolderGit2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
  Star,
  Users,
} from 'lucide-react';
import avatarPortrait from '../../assets/me/image_7ee6e6.jpg';
import {
  GITHUB_LANG_COLORS,
  fetchGitHubPreview,
  formatShortMonthYear,
  getCachedGitHubPreview,
  parseGitHubUrl,
} from '../../utils/githubPreview';

const HOVER_DELAY_MS = 150;
const FIGMA_EMBED_DELAY_MS = 300;
const GAP_PX = 12;
const VIEWPORT_PADDING_PX = 16;

const PLATFORM_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  telegram: Send,
  mail: Mail,
  phone: Phone,
  figma: Figma,
  pdf: FileText,
};

// Cache HEAD checks for PDF availability so we never repeatedly probe the server.
const pdfAvailabilityCache = new Map();

function useDesktopHoverEnabled() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const fineHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
    return fineHover && window.innerWidth >= 768;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    const update = () => {
      setEnabled(Boolean(mq?.matches) && window.innerWidth >= 768);
    };
    update();
    mq?.addEventListener?.('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      mq?.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return enabled;
}

function getNavBottomClearance() {
  const header = document.querySelector('.header-wrap');
  if (!header) return 96;
  const rect = header.getBoundingClientRect();
  return Math.max(88, rect.bottom + 8);
}

function computePosition(anchorRect, cardWidth, cardHeight) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const navBottom = getNavBottomClearance();

  const effectiveHeight = cardHeight || 190;
  const spaceAbove = anchorRect.top - navBottom;
  const spaceBelow = vh - anchorRect.bottom - VIEWPORT_PADDING_PX;

  let placement = 'above';
  let top = anchorRect.top - effectiveHeight - GAP_PX;

  if (spaceAbove < effectiveHeight + GAP_PX && spaceBelow > spaceAbove) {
    placement = 'below';
    top = anchorRect.bottom + GAP_PX;
  } else if (top < navBottom) {
    placement = 'below';
    top = anchorRect.bottom + GAP_PX;
  }

  // Clamp vertically as a final safety net
  top = Math.max(VIEWPORT_PADDING_PX, Math.min(vh - effectiveHeight - VIEWPORT_PADDING_PX, top));

  // Center horizontally on anchor, clamped inside viewport with 16px margin
  const anchorCenterX = anchorRect.left + anchorRect.width / 2;
  const left = Math.max(
    VIEWPORT_PADDING_PX,
    Math.min(vw - cardWidth - VIEWPORT_PADDING_PX, anchorCenterX - cardWidth / 2),
  );

  return { top, left, placement };
}

function PdfPreviewContent({ href, pdfConfig, title }) {
  const baseHref = href ? href.split('#')[0] : '';
  const previewSrc = baseHref
    ? `${baseHref}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`
    : '';
  const displayName = pdfConfig?.downloadName || title || 'Dirk_Kenji_Balili_Resume.pdf';
  const [pdfState, setPdfState] = useState(() => {
    if (!baseHref) return 'unavailable';
    return pdfAvailabilityCache.get(baseHref) || 'checking';
  });

  useEffect(() => {
    if (!baseHref) {
      setPdfState('unavailable');
      return undefined;
    }
    const cached = pdfAvailabilityCache.get(baseHref);
    if (cached) {
      setPdfState(cached);
      return undefined;
    }
    let cancelled = false;
    fetch(baseHref, { method: 'HEAD' })
      .then(res => {
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isPdf = res.ok && contentType.includes('pdf');
        const next = isPdf ? 'ready' : 'unavailable';
        pdfAvailabilityCache.set(baseHref, next);
        if (!cancelled) setPdfState(next);
      })
      .catch(() => {
        pdfAvailabilityCache.set(baseHref, 'unavailable');
        if (!cancelled) setPdfState('unavailable');
      });
    return () => {
      cancelled = true;
    };
  }, [baseHref]);

  return (
    <div className="link-preview__pdf">
      <div className="link-preview__pdf-stage">
        {pdfState === 'ready' && previewSrc ? (
          <iframe
            src={previewSrc}
            title={`Preview of ${displayName}`}
            className="link-preview__pdf-frame"
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
          />
        ) : (
          <div className="link-preview__pdf-fallback">
            <span className="link-preview__pdf-icon" aria-hidden="true">
              <FileText size={24} />
            </span>
            <strong>{displayName}</strong>
            <span>
              {pdfState === 'checking'
                ? 'Preparing live PDF preview…'
                : 'PDF preview unavailable • Click to download'}
            </span>
          </div>
        )}
      </div>
      <div className="link-preview__pdf-footer">
        <span className="link-preview__pdf-name" title={displayName}>
          {displayName}
        </span>
        <span className="link-preview__pdf-hint">Live Preview • Click to download</span>
      </div>
    </div>
  );
}

function GitHubPreviewContent({ href, title, subtitle, image, handle, ctaHint, data, loading }) {
  const parsed = parseGitHubUrl(href);
  const isUser = data?.kind === 'user' || parsed?.kind === 'user';
  const langColor = data?.language ? GITHUB_LANG_COLORS[data.language] || '#D97757' : null;
  const updatedLabel = data?.updatedAt ? formatShortMonthYear(data.updatedAt) : '';

  if (isUser) {
    const displayName = data?.name || title || 'Dirk Kenji Balili';
    const login = data?.login || handle?.replace(/^@/, '') || parsed?.owner || 'kenj-1';
    const bio =
      data?.bio ||
      subtitle ||
      'BSIT Student at CIT–U building software systems, full-stack web apps & hackathon tools.';
    const avatarSrc = data?.avatarUrl || avatarPortrait;

    return (
      <div className="link-preview__gh">
        <div className="link-preview__accent-bar" style={{ '--preview-accent': '#8b5cf6' }} />
        <div className="link-preview__gh-body">
          <div className="link-preview__gh-head">
            <img
              src={avatarSrc}
              alt=""
              className="link-preview__avatar"
              width="38"
              height="38"
            />
            <div className="link-preview__gh-identity">
              <strong>{displayName}</strong>
              <span>github.com/{login}</span>
            </div>
            <Github size={16} className="link-preview__corner-icon" aria-hidden="true" />
          </div>
          <p className="link-preview__desc">{bio}</p>
          <div className="link-preview__meta-row">
            {data && typeof data.publicRepos === 'number' ? (
              <>
                <span className="link-preview__stat">
                  <FolderGit2 size={12} aria-hidden="true" /> {data.publicRepos} repos
                </span>
                {typeof data.followers === 'number' && (
                  <span className="link-preview__stat">
                    <Users size={12} aria-hidden="true" /> {data.followers} followers
                  </span>
                )}
              </>
            ) : (
              <span className="link-preview__stat">
                {loading ? 'Fetching live GitHub stats…' : 'GitHub Profile'}
              </span>
            )}
          </div>
          <div className="link-preview__cta">
            <span>{ctaHint || 'Open GitHub'}</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  // Repository preview
  const repoTitle = data?.fullName || (parsed ? `${parsed.owner}/${parsed.repo}` : title);
  const description = data?.description || subtitle || 'Open source repository on GitHub.';

  return (
    <div className="link-preview__gh">
      {image && (
        <div className="link-preview__cover">
          <img src={image} alt="" />
        </div>
      )}
      {!image && (
        <div className="link-preview__accent-bar" style={{ '--preview-accent': '#D97757' }} />
      )}
      <div className="link-preview__gh-body">
        <div className="link-preview__gh-repo-head">
          <Github size={14} aria-hidden="true" />
          <strong className="link-preview__repo-name">{repoTitle}</strong>
        </div>
        <p className="link-preview__desc">{description}</p>
        <div className="link-preview__meta-row">
          {data?.language && (
            <span className="link-preview__lang-badge">
              <i style={{ backgroundColor: langColor }} aria-hidden="true" />
              {data.language}
            </span>
          )}
          {data && typeof data.stars === 'number' && (
            <span className="link-preview__stat">
              <Star size={11} aria-hidden="true" /> {data.stars}
            </span>
          )}
          {updatedLabel && (
            <span className="link-preview__stat">
              <Clock size={11} aria-hidden="true" /> {updatedLabel}
            </span>
          )}
          {!data && loading && (
            <span className="link-preview__stat">Loading repo stats…</span>
          )}
        </div>
        <div className="link-preview__cta">
          <span>{ctaHint || 'Open Repository'}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function FigmaPreviewContent({ href, title, subtitle, image, ctaHint, embedReady }) {
  const embedSrc = href
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(href)}`
    : '';

  return (
    <div className="link-preview__figma">
      <div className="link-preview__figma-stage">
        {image && (
          <img
            src={image}
            alt=""
            className="link-preview__figma-backdrop"
          />
        )}
        {embedReady && embedSrc && (
          <iframe
            src={embedSrc}
            title={`Figma preview for ${title}`}
            className="link-preview__figma-frame"
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            sandbox="allow-scripts allow-same-origin"
          />
        )}
        <span className="link-preview__figma-badge">
          <Figma size={12} aria-hidden="true" />
          <span>Figma Prototype</span>
        </span>
      </div>
      <div className="link-preview__body">
        <strong className="link-preview__title">{title || 'Interactive Design'}</strong>
        {subtitle && <p className="link-preview__desc">{subtitle}</p>}
        <div className="link-preview__cta">
          <span>{ctaHint || 'Interactive Prototype • Click to open'}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function SocialPreviewContent({
  icon,
  platform,
  displayName,
  handle,
  bio,
  accentColor,
  ctaHint,
  avatar,
}) {
  const Icon = PLATFORM_ICONS[icon] || ExternalLink;
  const accent = accentColor || '#D97757';

  return (
    <div className="link-preview__social">
      <div className="link-preview__accent-bar" style={{ '--preview-accent': accent }} />
      <div className="link-preview__body">
        <div className="link-preview__social-head">
          <div className="link-preview__avatar-wrap">
            <img
              src={avatar || avatarPortrait}
              alt=""
              className="link-preview__avatar"
              width="38"
              height="38"
            />
            <span
              className="link-preview__avatar-badge"
              style={{ backgroundColor: accent }}
              aria-hidden="true"
            >
              <Icon size={10} />
            </span>
          </div>
          <div className="link-preview__gh-identity">
            <strong>{displayName || 'Dirk Kenji Balili'}</strong>
            <span>{handle || platform}</span>
          </div>
        </div>
        {bio && <p className="link-preview__desc">{bio}</p>}
        <div className="link-preview__cta">
          <span>{ctaHint || `Open ${platform}`}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function ContactPreviewContent({ icon, title, value, bio, ctaHint }) {
  const Icon = PLATFORM_ICONS[icon] || Mail;

  return (
    <div className="link-preview__contact">
      <div className="link-preview__accent-bar" style={{ '--preview-accent': '#D97757' }} />
      <div className="link-preview__body">
        <div className="link-preview__contact-head">
          <span className="link-preview__contact-icon" aria-hidden="true">
            <Icon size={16} />
          </span>
          <div className="link-preview__gh-identity">
            <strong>{title || 'Contact'}</strong>
            <span>{value}</span>
          </div>
        </div>
        {bio && <p className="link-preview__desc">{bio}</p>}
        <div className="link-preview__cta">
          <span>{ctaHint || 'Reach out'}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop-only Smart Hybrid Live Preview portal card.
 *
 * Wraps a single interactive child (`<a>` / `<button>` / custom component spreading props)
 * with zero extra wrapper DOM nodes so layout, flex/grid behavior, and styling remain untouched.
 */
export default function LinkPreview({
  variant = 'social',
  href,
  platform,
  icon,
  title,
  subtitle,
  value,
  handle,
  bio,
  accentColor,
  ctaHint,
  image,
  avatar,
  pdfConfig,
  children,
}) {
  const isDesktop = useDesktopHoverEnabled();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, placement: 'above' });
  const [ghData, setGhData] = useState(() =>
    variant === 'github' && href ? getCachedGitHubPreview(href) : null,
  );
  const [ghLoading, setGhLoading] = useState(false);
  const [figmaEmbedReady, setFigmaEmbedReady] = useState(false);

  const anchorElRef = useRef(null);
  const cardRef = useRef(null);
  const openTimerRef = useRef(null);
  const figmaTimerRef = useRef(null);

  const cardWidth = variant === 'pdf' || variant === 'figma' ? 290 : 270;

  const updateCoords = useCallback(() => {
    const anchor = anchorElRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const measuredHeight = cardRef.current?.offsetHeight || (variant === 'pdf' ? 236 : 165);
    setCoords(computePosition(rect, cardWidth, measuredHeight));
  }, [cardWidth, variant]);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (figmaTimerRef.current) {
      window.clearTimeout(figmaTimerRef.current);
      figmaTimerRef.current = null;
    }
  }, []);

  const triggerOpen = useCallback(
    element => {
      if (!isDesktop || !element) return;
      anchorElRef.current = element;
      clearTimers();

      openTimerRef.current = window.setTimeout(() => {
        const rect = element.getBoundingClientRect();
        setCoords(computePosition(rect, cardWidth, variant === 'pdf' ? 236 : 165));
        setOpen(true);

        if (variant === 'github' && href) {
          const cached = getCachedGitHubPreview(href);
          if (cached) {
            setGhData(cached);
            setGhLoading(false);
          } else {
            setGhLoading(true);
            fetchGitHubPreview(href).then(result => {
              if (result) setGhData(result);
              setGhLoading(false);
            });
          }
        }

        if (variant === 'figma') {
          setFigmaEmbedReady(false);
          figmaTimerRef.current = window.setTimeout(() => {
            setFigmaEmbedReady(true);
          }, FIGMA_EMBED_DELAY_MS);
        }
      }, HOVER_DELAY_MS);
    },
    [isDesktop, clearTimers, cardWidth, variant, href],
  );

  const triggerClose = useCallback(() => {
    clearTimers();
    setOpen(false);
    setFigmaEmbedReady(false);
  }, [clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Re-clamp once the card mounts or its content height changes (e.g. GitHub fetch resolves).
  useLayoutEffect(() => {
    if (!open) return undefined;
    updateCoords();
    const onScrollOrResize = () => triggerClose();
    const onKeyDown = e => {
      if (e.key === 'Escape') triggerClose();
    };
    window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, { capture: true });
      window.removeEventListener('resize', onScrollOrResize);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, ghData, ghLoading, updateCoords, triggerClose]);

  useEffect(() => {
    if (!isDesktop && open) triggerClose();
  }, [isDesktop, open, triggerClose]);

  if (!isValidElement(children)) return children;

  const childProps = children.props || {};
  const mergedChild = isDesktop
    ? cloneElement(children, {
        onMouseEnter: e => {
          triggerOpen(e.currentTarget);
          childProps.onMouseEnter?.(e);
        },
        onMouseLeave: e => {
          triggerClose();
          childProps.onMouseLeave?.(e);
        },
        onFocus: e => {
          if (e.currentTarget?.matches?.(':focus-visible')) {
            triggerOpen(e.currentTarget);
          }
          childProps.onFocus?.(e);
        },
        onBlur: e => {
          triggerClose();
          childProps.onBlur?.(e);
        },
      })
    : children;

  const renderContent = () => {
    switch (variant) {
      case 'pdf':
        return <PdfPreviewContent href={href} pdfConfig={pdfConfig} title={title} />;
      case 'github':
        return (
          <GitHubPreviewContent
            href={href}
            title={title}
            subtitle={subtitle}
            image={image}
            handle={handle}
            ctaHint={ctaHint}
            data={ghData}
            loading={ghLoading}
          />
        );
      case 'figma':
        return (
          <FigmaPreviewContent
            href={href}
            title={title}
            subtitle={subtitle}
            image={image}
            ctaHint={ctaHint}
            embedReady={figmaEmbedReady}
          />
        );
      case 'contact':
        return (
          <ContactPreviewContent
            icon={icon}
            title={title}
            value={value || handle}
            bio={bio || subtitle}
            ctaHint={ctaHint}
          />
        );
      default:
        return (
          <SocialPreviewContent
            icon={icon}
            platform={platform || title}
            displayName={title}
            handle={handle}
            bio={bio || subtitle}
            accentColor={accentColor}
            ctaHint={ctaHint}
            avatar={avatar}
          />
        );
    }
  };

  return (
    <>
      {mergedChild}
      {isDesktop &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={cardRef}
                role="presentation"
                aria-hidden="true"
                className="link-preview-card"
                data-variant={variant}
                data-placement={coords.placement}
                style={{
                  top: `${coords.top}px`,
                  left: `${coords.left}px`,
                  width: `${cardWidth}px`,
                }}
                initial={{
                  opacity: 0,
                  y: coords.placement === 'above' ? 8 : -8,
                  scale: 0.96,
                }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: coords.placement === 'above' ? 6 : -6,
                  scale: 0.97,
                }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {renderContent()}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
