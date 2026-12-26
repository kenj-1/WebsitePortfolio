/**
 * Centralized Vite-safe asset scanner reading exclusively from `src/assets/`.
 *
 * Uses `import.meta.glob` so adding, renaming, or removing media files under
 * `src/assets/` automatically updates galleries without custom Vite plugins
 * or duplicate asset trees. All lookups degrade gracefully if a file is missing.
 */

const meModules = import.meta.glob('../assets/me/*.{png,jpg,jpeg,webp,svg,avif}', {
  eager: true,
  import: 'default',
});

const projectFolderModules = import.meta.glob(
  '../assets/projects/*/*.{png,jpg,jpeg,webp,svg,avif}',
  { eager: true, import: 'default' },
);

const hackathonFolderModules = import.meta.glob(
  '../assets/hackathons/*/*.{png,jpg,jpeg,webp,svg,avif}',
  { eager: true, import: 'default' },
);

const organizationModules = import.meta.glob(
  '../assets/organizations/*.{png,jpg,jpeg,webp,svg,avif}',
  { eager: true, import: 'default' },
);

const techModules = import.meta.glob('../assets/tech/*.{png,jpg,jpeg,webp,svg,avif}', {
  eager: true,
  import: 'default',
});

function toTitleCaseFromSlug(slug) {
  return String(slug || '')
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, ch => ch.toUpperCase())
    .trim();
}

function getFileName(globPath) {
  const parts = String(globPath || '').split('/');
  return parts[parts.length - 1] || '';
}

function getStem(fileName) {
  return String(fileName || '').replace(/\.[^.]+$/, '');
}

function groupByFolder(modulesMap, category) {
  const grouped = new Map();
  const needle = `/assets/${category}/`;

  for (const [rawPath, src] of Object.entries(modulesMap || {})) {
    const idx = rawPath.indexOf(needle);
    if (idx === -1) continue;
    const rest = rawPath.slice(idx + needle.length);
    const segments = rest.split('/');
    if (segments.length < 2) continue;
    const folderSlug = segments[0];
    const fileName = segments[segments.length - 1];
    if (!grouped.has(folderSlug)) grouped.set(folderSlug, []);
    grouped.get(folderSlug).push({
      fileName,
      src,
      sourcePath: `src/assets/${category}/${folderSlug}/${fileName}`,
    });
  }

  return grouped;
}

function buildKeyedMap(modulesMap) {
  const map = {};
  for (const [rawPath, src] of Object.entries(modulesMap || {})) {
    const fileName = getFileName(rawPath);
    if (!fileName) continue;
    map[getStem(fileName)] = src;
  }
  return map;
}

const projectFolders = groupByFolder(projectFolderModules, 'projects');
const hackathonFolders = groupByFolder(hackathonFolderModules, 'hackathons');

export const organizationLogos = buildKeyedMap(organizationModules);
export const scannedTechStackLogos = buildKeyedMap(techModules);
export const workspaceLogoUrl = `${import.meta.env.BASE_URL}logo.png`;

/**
 * Resolves ordered gallery entries from a `src/assets/<category>/<slug>/` folder.
 */
export function resolveFolderGallery(category, folderSlug, { primaryImage, galleryCaptions } = {}) {
  const map = category === 'hackathons' ? hackathonFolders : projectFolders;
  const rawItems = map.get(folderSlug);
  if (!Array.isArray(rawItems) || rawItems.length === 0) return [];

  const sorted = [...rawItems].sort((a, b) => {
    if (primaryImage) {
      if (a.fileName === primaryImage) return -1;
      if (b.fileName === primaryImage) return 1;
    }
    const aIsTeam = /team|pic/i.test(a.fileName);
    const bIsTeam = /team|pic/i.test(b.fileName);
    if (aIsTeam !== bIsTeam) return aIsTeam ? 1 : -1;
    return a.fileName.localeCompare(b.fileName);
  });

  return sorted.map(item => ({
    fileName: item.fileName,
    src: item.src,
    sourcePath: item.sourcePath,
    caption:
      galleryCaptions?.[item.fileName] ||
      `${toTitleCaseFromSlug(folderSlug)} — ${toTitleCaseFromSlug(item.fileName)}`,
  }));
}

/**
 * Personal photos rendered in `AboutMeGallery`, scanned from `src/assets/me/`.
 */
export const aboutMePhotos = Object.entries(meModules || {})
  .map(([rawPath, src]) => ({ fileName: getFileName(rawPath), src }))
  .filter(entry => Boolean(entry.fileName) && Boolean(entry.src))
  .sort((a, b) => a.fileName.localeCompare(b.fileName))
  .map((entry, idx) => {
    const caption = entry.fileName.includes('image_7ee6e6')
      ? 'Dirk Kenji Balili · Student Builder & Creator'
      : entry.fileName.includes('image_7ee6a3')
        ? 'Student Developer · Fitting Room Mirror Selfie'
        : 'Campus Life & Community Building';
    const objectPosition = entry.fileName.includes('image_7ee6e6') ? '50% 18%' : '50% 20%';

    return {
      id: `me-photo-${idx + 1}`,
      fileName: entry.fileName,
      src: entry.src,
      alt: `Dirk Kenji Balili photo ${idx + 1}`,
      caption,
      objectPosition,
      sourcePath: `src/assets/me/${entry.fileName}`,
    };
  });

export function normalizeCardItem(item, index, defaultCategory = 'projects') {
  const gallery = Array.isArray(item.gallery) ? item.gallery : [];
  const primaryImage = item.image || (gallery.length > 0 ? gallery[0].src : null);
  const bullets =
    Array.isArray(item.bullets) && item.bullets.length > 0
      ? item.bullets
      : Array.isArray(item.highlights)
        ? item.highlights
        : [];
  const highlights =
    Array.isArray(item.highlights) && item.highlights.length > 0 ? item.highlights : bullets;

  return {
    ...item,
    id: item.id || `${defaultCategory}-${index}`,
    category: item.category || defaultCategory,
    image: primaryImage,
    gallery,
    artifactCount:
      typeof item.artifactCount === 'number' && item.artifactCount > 0
        ? item.artifactCount
        : gallery.length > 0
          ? gallery.length
          : 1,
    tags: Array.isArray(item.tags) ? item.tags : [],
    bullets,
    highlights,
    techStackContext: item.techStackContext || '',
  };
}

/**
 * Resolves visible hackathon/contest entries with galleries from `src/assets/hackathons/`.
 */
export function resolveContests(rawContests = []) {
  return (Array.isArray(rawContests) ? rawContests : [])
    .filter(item => item && item.hidden !== true)
    .map((item, idx) => {
      const slug = item.assetFolder || item.slug || item.id;
      const scannedGallery = resolveFolderGallery('hackathons', slug, {
        primaryImage: item.primaryImage,
        galleryCaptions: item.galleryCaptions,
      });
      const gallery = scannedGallery.length > 0 ? scannedGallery : item.gallery || [];
      const image = gallery[0]?.src || item.image || null;

      return normalizeCardItem(
        {
          ...item,
          slug,
          sourceFolder: item.sourceFolder || `src/assets/hackathons/${slug}`,
          image,
          gallery,
          artifactCount: gallery.length || 1,
        },
        idx,
        'hackathons',
      );
    });
}

/**
 * Resolves visible showcase projects with galleries from `src/assets/projects/`.
 */
export function resolveProjects(rawProjects = [], resolvedContests = []) {
  const contestLookup = new Map((resolvedContests || []).map(c => [c.id, c]));

  return (Array.isArray(rawProjects) ? rawProjects : [])
    .filter(item => item && item.hidden !== true)
    .map((item, idx) => {
      const slug = item.assetFolder || item.slug || item.id;
      const scannedGallery = resolveFolderGallery('projects', slug, {
        primaryImage: item.primaryImage,
        galleryCaptions: item.galleryCaptions,
      });

      let gallery = scannedGallery.length > 0 ? scannedGallery : item.gallery || [];
      let sourceFolder = item.sourceFolder;
      let image = scannedGallery.length > 0 ? scannedGallery[0]?.src : item.image || null;
      let imageSrcSet = scannedGallery.length > 0 ? undefined : item.imageSrcSet;
      let imageSizes = scannedGallery.length > 0 ? undefined : item.imageSizes;

      // Optionally link a contest gallery (e.g. ExcelLent ← Oltek hackathon artifacts)
      if (item.linkedContestId && contestLookup.has(item.linkedContestId)) {
        const contest = contestLookup.get(item.linkedContestId);
        if (gallery.length === 0 && Array.isArray(contest.gallery) && contest.gallery.length > 0) {
          gallery = contest.gallery;
        }
        if (!sourceFolder) sourceFolder = contest.sourceFolder;
      }

      if (!sourceFolder && scannedGallery.length > 0) {
        sourceFolder = `src/assets/projects/${slug}`;
      }

      return normalizeCardItem(
        {
          ...item,
          slug,
          sourceFolder,
          image,
          imageSrcSet,
          imageSizes,
          gallery,
          artifactCount: gallery.length || 1,
        },
        idx,
        'projects',
      );
    });
}

/**
 * Resolves visible academic awards & recognitions.
 */
export function resolveRecognitions(rawRecognitions = []) {
  return (Array.isArray(rawRecognitions) ? rawRecognitions : [])
    .filter(item => item && item.hidden !== true)
    .map((item, idx) =>
      normalizeCardItem(
        {
          ...item,
          orgLogo: item.orgLogo || (item.orgLogoKey ? organizationLogos[item.orgLogoKey] : null),
        },
        idx,
        'achievements',
      ),
    );
}

export const assetScanSummary = {
  scannedDirectories: [
    'src/assets/hackathons',
    'src/assets/projects',
    'src/assets/me',
    'src/assets/organizations',
    'src/assets/tech',
  ],
  counts: {
    hackathons: hackathonFolders.size,
    projects: projectFolders.size,
    me: aboutMePhotos.length,
    organizations: Object.keys(organizationLogos).length,
    tech: Object.keys(scannedTechStackLogos).length,
  },
};
