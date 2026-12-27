// Hand-drawn for this site: 24px grid, 1.75px line, square joins.
const I = ({ children, className = 'icon' }) => (
  <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
    {children}
  </svg>
);

export const Arrow = () => <I className="icon arrow"><path d="M4 12h15M13 6l6 6-6 6" /></I>;
export const Down = () => <I><path d="M12 4v12M6 11l6 6 6-6M4 21h16" /></I>;
export const Up = () => <I><path d="M12 20V5M6 11l6-6 6 6" /></I>;

export const Mail = () => <I><path d="M3 6h18v13H3zM3 7l9 7 9-7" /></I>;
export const Plane = () => <I><path d="M3 11.5 21 4l-4 16-6-5zM11 15l10-11M11 15v5l3-3" /></I>;
export const Branch = () => <I><circle cx="6" cy="5" r="2.2" /><circle cx="6" cy="19" r="2.2" /><circle cx="18" cy="8" r="2.2" /><path d="M6 7.2v9.6M18 10.2c0 4-6 3-10 6" /></I>;
export const Badge = () => <I><path d="M4 4h16v16H4zM8 11v5M8 8v.01M12 16v-5M12 13c0-2.6 4-2.6 4 0v3" /></I>;

// Order steps
export const Basket = () => <I><path d="M4 9h16l-2 11H6zM8 9l3-6M16 9l-3-6" /></I>;
export const Check = () => <I><path d="M4 4h16v16H4zM8 12l3 3 5-6" /></I>;
export const Post = () => <I><path d="M5 21V8a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v13zM8 11h8M3 21h18" /></I>;
export const Van = () => <I><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></I>;
export const Door = () => <I><path d="M5 21V3h14v18M3 21h18M15 12v1" /></I>;
