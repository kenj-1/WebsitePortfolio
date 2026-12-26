export default function AnimatedButton({ text, href, onClick, className = '', children, ...props }) {
  const label = text || children;
  const content = (
    <div className="relative overflow-hidden h-[24px]">
      <p className="brand-roll-text group-hover:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)] transition-transform whitespace-nowrap">
        {label}
      </p>
      <p className="brand-roll-text absolute top-7 left-0 group-hover:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)] transition-all whitespace-nowrap">
        {label}
      </p>
    </div>
  );

  const buttonClasses = `cursor-pointer bg-gradient-to-b from-[#D97757] to-[#b35b3f] shadow-[0px_4px_32px_0_rgba(217,119,87,0.4)] px-6 py-3 rounded-xl border-[1px] border-slate-500/30 text-white font-medium group inline-flex items-center justify-center no-underline transition-all duration-300 hover:shadow-[0px_6px_36px_0_rgba(217,119,87,0.6)] active:scale-95 ${className}`;

  if (href) {
    return (
      <a href={href} className={buttonClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={buttonClasses} {...props}>
      {content}
    </button>
  );
}

export { AnimatedButton as BrandRollingButton };
