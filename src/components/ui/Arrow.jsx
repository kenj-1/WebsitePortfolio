import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Arrow({ diagonal = false, size = 17 }) {
  return diagonal ? (
    <ArrowUpRight size={size} aria-hidden="true" />
  ) : (
    <ArrowRight size={size} aria-hidden="true" />
  );
}
