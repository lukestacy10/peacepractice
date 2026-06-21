/**
 * Small line icons drawn inline (no icon library, no emoji). Each inherits
 * currentColor and a consistent 1.7 stroke.
 */
type IconProps = { className?: string };

const wrap = (path: React.ReactNode) => ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {path}
  </svg>
);

export const TodayIcon = wrap(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 12l3.5-2" />
    <path d="M12 7v5" opacity="0.5" />
  </>,
);

export const CirclesIcon = wrap(
  <>
    <circle cx="9" cy="9" r="5" />
    <circle cx="15" cy="15" r="5" />
  </>,
);

export const CommunitiesIcon = wrap(
  <>
    <circle cx="12" cy="8" r="3" />
    <path d="M5.5 19a6.5 6.5 0 0113 0" />
    <circle cx="19" cy="9.5" r="2" opacity="0.6" />
    <circle cx="5" cy="9.5" r="2" opacity="0.6" />
  </>,
);

export const FriendsIcon = wrap(
  <>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 19a5.5 5.5 0 0111 0" />
    <path d="M16 6.5a3 3 0 010 5.8" opacity="0.6" />
    <path d="M16.5 14.5a5.4 5.4 0 014 4.5" opacity="0.6" />
  </>,
);

export const YouIcon = wrap(
  <>
    <circle cx="12" cy="8" r="3.4" />
    <path d="M5.5 20a6.5 6.5 0 0113 0" />
  </>,
);

export const SitIcon = wrap(
  <>
    <circle cx="12" cy="13" r="7" opacity="0.9" />
    <path d="M12 13l0-3" />
  </>,
);
