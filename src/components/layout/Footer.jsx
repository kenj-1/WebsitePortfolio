import Brand from '../ui/Brand';
import { profile } from '../../data';

export default function Footer() {
  return (
    <footer className="footer container">
      <Brand />
      <span>
        © {new Date().getFullYear()} {profile.name.toUpperCase()}
      </span>
      <a href="#top" className="footer-top-link">
        BACK TO TOP ↑
      </a>
    </footer>
  );
}
