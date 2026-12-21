type IconName =
  | "home"
  | "menu"
  | "users"
  | "settings"
  | "search"
  | "plus"
  | "minus"
  | "trash"
  | "arrow"
  | "wallet"
  | "receipt"
  | "check"
  | "bell"
  | "clock"
  | "close"
  | "more"
  | "chevron"
  | "logout"
  | "user"
  | "store"
  | "shield"
  | "help"
  | "chart"
  | "box";

export function Icon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.8,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-4.5h-5V21H5a1 1 0 0 1-1-1z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M7 3h7l4 4v14H7z" />
          <path d="M14 3v4h4M10 13h5M10 17h5" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <path d="M16.5 19v-1a3.5 3.5 0 0 0-3.5-3.5H6A3.5 3.5 0 0 0 2.5 18v1" />
          <circle cx="9.5" cy="8" r="3" />
          <path d="M21.5 19v-.8a3.2 3.2 0 0 0-2.4-3.1M15.8 5.2a3 3 0 0 1 0 5.6" />
        </svg>
      );
    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19 12a7 7 0 0 0-.1-1l2.1-1.6-1.5-2.6-2.4 1a7.2 7.2 0 0 0-1.8-1l-.3-2.6h-3L11.7 6.8a7.2 7.2 0 0 0-1.8 1l-2.4-1L6 9.4 8.1 11a7 7 0 0 0 0 2L6 14.6l1.5 2.6 2.4-1c.56.43 1.17.77 1.8 1l.3 2.6h3l.3-2.6c.63-.23 1.24-.57 1.8-1l2.4 1 1.5-2.6L18.9 13c.07-.33.1-.66.1-1Z" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "minus":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
        </svg>
      );
    case "trash":
      return (
        <svg {...common}>
          <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...common}>
          <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h11A2.5 2.5 0 0 1 19 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 3 16.5z" />
          <path d="M16 12h3v3h-3a1.5 1.5 0 0 1 0-3Z" />
        </svg>
      );
    case "receipt":
      return (
        <svg {...common}>
          <path d="M7 3h10v18l-2-1.2L13 21l-2-1.2L9 21l-2-1.2V3Z" />
          <path d="M9 8h6M9 12h6M9 16h3" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4.2 4.2L19 6.5" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M12 4a4 4 0 0 0-4 4v2.5L6.5 13v1.5h11V13L16 10.5V8a4 4 0 0 0-4-4Z" />
          <path d="M9.5 17a2.7 2.7 0 0 0 5 0" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "more":
      return (
        <svg {...common}>
          <circle cx="6" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="18" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case "logout":
      return (
        <svg {...common}>
          <path d="M10 4H5v16h5M14 16l4-4-4-4M18 12H9" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <path d="M20 21a8 8 0 0 0-16 0" />
          <circle cx="12" cy="8" r="4" />
        </svg>
      );
    case "store":
      return (
        <svg {...common}>
          <path d="M4 7 6 4h12l2 3v2a3 3 0 0 1-5 1.7A3 3 0 0 1 12 12a3 3 0 0 1-3-1.3A3 3 0 0 1 4 9Z" />
          <path d="M6 12v8h12v-8M10 20v-5h4v5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 20 6v5c0 5.25-3.4 8.4-8 10-4.6-1.6-8-4.75-8-10V6z" />
          <path d="m9 12 2 2 4-5" />
        </svg>
      );
    case "help":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.8 2.8 0 0 1 5 .9c0 1.8-2 2.2-2 4" />
          <circle cx="12.5" cy="16.5" r=".7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 20h16M7 16V9M12 20V4M17 20v-7" />
        </svg>
      );
    case "box":
      return (
        <svg {...common}>
          <path d="M12 3 4 7l8 4 8-4-8-4Z" />
          <path d="m4 7 8 4v10L4 17zM20 7l-8 4v10l8-4z" />
        </svg>
      );
    default:
      return null;
  }
}
