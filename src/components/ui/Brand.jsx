import { profile } from '../../data';

export default function Brand() {
  return (
    <a href="#top" className="brand" aria-label={`${profile.shortName} Balili, back to top`}>
      <span className="brand-mark" aria-hidden="true">
        {profile.brandMark || 'k'}
        <span>.</span>
      </span>
      <span className="brand-name">
        {profile.name.replace(/^Dirk\s+/i, '').toUpperCase()}{' '}
        <small>{profile.brandSubtitle || 'PERSONAL PORTFOLIO'}</small>
      </span>
    </a>
  );
}
