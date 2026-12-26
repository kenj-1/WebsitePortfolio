/**
 * Barrel export for the unified portfolio data layer.
 *
 * Raw data lives in focused files under `src/data/`. Resolved collections merge
 * media galleries scanned from `src/assets/` via `src/utils/assetScanner.js`
 * and automatically exclude entries marked `hidden: true`.
 */

import { projects as rawProjects } from './projects';
import { contests as rawContests } from './contests';
import { techJourney as rawTechJourney, journeyMilestones } from './journey';
import { leadershipExperiences as rawLeadership, experiences as rawExperiences } from './leadership';
import { academicAwards as rawAcademicAwards } from './recognitions';
import {
  aboutMePhotos,
  assetScanSummary,
  organizationLogos,
  resolveContests,
  resolveProjects,
  resolveRecognitions,
  scannedTechStackLogos,
  workspaceLogoUrl,
} from '../utils/assetScanner';

export { profile, resume, heroPhotos, recognition, socialLinks } from './profile';
export { journeyMilestones };
export {
  projects as baselineProjects,
} from './projects';
export { contests as baselineContests } from './contests';
export { techJourney as baselineTechJourney } from './journey';
export { academicAwards as baselineAcademicAwards } from './recognitions';

export const portfolioContests = resolveContests(rawContests);
export const portfolioProjects = resolveProjects(rawProjects, portfolioContests);
export const portfolioRecognitions = resolveRecognitions(rawAcademicAwards);
export const techJourney = rawTechJourney.filter(item => item && item.hidden !== true);
export const leadershipExperiences = rawLeadership.filter(item => item && item.hidden !== true);
export const experiences = rawExperiences.filter(item => item && item.hidden !== true);

// Backward-compatible aliases
export const mergedPortfolioProjects = portfolioProjects;
export const hackathonAndContestItems = portfolioContests;
export const hackathonEntries = portfolioContests;
export const portfolioAwards = portfolioRecognitions;
export const academicAwards = portfolioRecognitions;

export {
  aboutMePhotos,
  assetScanSummary,
  organizationLogos,
  scannedTechStackLogos,
  workspaceLogoUrl,
};
