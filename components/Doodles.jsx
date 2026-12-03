export function AnnouncementBadge({ kind = "spark" }) {
  return (
    <span className="announce-badge" aria-hidden="true">
      <svg viewBox="0 0 18 18" width="18" height="18" fill="none">
        <circle cx="9" cy="9" r="9" fill="#F1EA2A" />
        {kind === "clock" && (
          <path d="M9 4.8v4.4l2.8 1.6" stroke="#311311" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {kind === "leaf" && (
          <path d="M5.5 12.2c.2-4 3-6.5 7-6.7-.2 4-2.7 6.5-7 6.7Zm0 0 3.5-3.2" stroke="#311311" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {kind === "spark" && (
          <path d="M9 4v10M4 9h10M5.7 5.7l6.6 6.6M12.3 5.7l-6.6 6.6" stroke="#311311" strokeWidth="1.5" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
}

export function BagIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M6 8h12l1 12H5L6 8Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 8V6a3 3 0 0 1 6 0v2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GiftDoodle({ size = 16 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} fill="none" aria-hidden="true">
      <rect x="3" y="8" width="14" height="9" rx="2" fill="#F1EA2A" stroke="#311311" strokeWidth="1.8" />
      <rect x="2" y="5.5" width="16" height="3" rx="1.2" fill="#F66232" stroke="#311311" strokeWidth="1.6" />
      <path d="M10 5.5v11.5M10 5.5c-1.8 0-3-1-2.4-2.2.6-1.1 2.2-.3 2.4 2.2Zm0 0c1.8 0 3-1 2.4-2.2-.6-1.1-2.2-.3-2.4 2.2Z" stroke="#311311" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronIcon({ size = 14, direction = "right" }) {
  const rot = { right: 0, down: 90, left: 180, up: -90 }[direction] ?? 0;
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rot}deg)` }}
    >
      <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SteamSquiggle({ className = "" }) {
  return (
    <svg className={`doodle doodle-steam ${className}`} viewBox="0 0 42 30" width="42" height="30" fill="none" aria-hidden="true">
      <path d="M8 26c-3-5 3-9 0-14s3-8 1-10" stroke="#F66232" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M21 28c-3-6 3-10 0-15s3-9 1-11" stroke="#F66232" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M34 25c-3-5 3-9 0-13s3-7 1-9" stroke="#F66232" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function CrumbSticker({ className = "" }) {
  return (
    <span className={`crumb-sticker ${className}`} aria-hidden="true">
      <svg viewBox="0 0 38 38" width="38" height="38" fill="none">
        <circle cx="19" cy="19" r="17" fill="#FFFFFF" stroke="#311311" strokeWidth="2" />
        <circle cx="13" cy="13" r="2.4" fill="#834A2C" />
        <circle cx="24" cy="12" r="2" fill="#311311" />
        <circle cx="19" cy="20" r="2.6" fill="#834A2C" />
        <circle cx="12" cy="24" r="1.9" fill="#311311" />
        <circle cx="25" cy="24" r="2.3" fill="#834A2C" />
      </svg>
    </span>
  );
}

export function CookieDoodle({ className = "", stroke = "#311311", size = 56 }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M32 6c11 0 19 4 23 12-3 2-3 7 1 10 1 11-5 24-21 28-14 3-27-8-27-23C8 17 19 6 32 6Z"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23" cy="22" r="2.2" fill={stroke} />
      <circle cx="38" cy="19" r="2" fill={stroke} />
      <circle cx="31" cy="33" r="2.5" fill={stroke} />
      <circle cx="20" cy="39" r="2" fill={stroke} />
      <circle cx="42" cy="39" r="2.2" fill={stroke} />
    </svg>
  );
}

export function SwirlDoodle({ className = "", stroke = "#311311", size = 54 }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M32 33c0-3 3-5 6-4 5 1 7 7 4 12-4 6-13 8-19 3-8-6-9-18-2-26 9-10 25-10 34 0 10 11 9 29-3 38"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrownieSliceDoodle({ className = "", stroke = "#311311", size = 54 }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M12 24 34 12l18 11-22 12-18-11Zm0 0v14l18 11V35m22-12v14L30 49"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26 21c3 2 7-2 10 1" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WheatDoodle({ className = "", stroke = "#311311", size = 64 }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 80 120" width={size} height={size * 1.4} fill="none" aria-hidden="true">
      <path d="M40 112V16" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M40 30c-9-3-14-10-12-18 8 2 14 8 12 18Zm0 18c-10-3-16-10-13-19 9 2 15 9 13 19Zm0 18c-10-3-16-10-13-19 9 2 15 9 13 19Zm0 18c-10-3-15-9-13-18 9 2 15 8 13 18Z" stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M40 30c9-3 14-10 12-18-8 2-14 8-12 18Zm0 18c10-3 16-10 13-19-9 2-15 9-13 19Zm0 18c10-3 16-10 13-19-9 2-15 9-13 19Zm0 18c10-3 15-9 13-18-9 2-15 8-13 18Z" stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M40 16V4M33 14l-4-8M47 14l4-8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SprinklesDoodle({ className = "", stroke = "#311311" }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 60 40" width="54" height="36" fill="none" aria-hidden="true">
      <path d="M8 12l8-4M26 8l6 6M46 14l7-4M14 28l8 3M36 27l7-5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function SignalArcsDoodle({ className = "" }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 48 48" width="44" height="44" fill="none" aria-hidden="true">
      <path d="M12 10l8 6M22 6l4 10M34 10l-3 10" stroke="#F66232" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SkySquiggle({ className = "" }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 110 28" width="104" height="26" fill="none" aria-hidden="true">
      <path
        d="M4 18c10-12 18 8 28-2s18 8 28-2 18 8 28-2 14 4 18 0"
        stroke="#1EB2E2"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PaleYellowRing({ className = "" }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 140 140" width="140" height="140" fill="none" aria-hidden="true">
      <circle cx="70" cy="70" r="56" stroke="#FBEC5F" strokeWidth="12" opacity="0.85" />
    </svg>
  );
}

export function RotatingSealBadge() {
  return (
    <div className="rotating-badge" aria-hidden="true">
      <svg className="rotating-badge-ring" viewBox="0 0 140 140" width="128" height="128">
        <defs>
          <path id="shafa-badge-circle" d="M70,70 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
        </defs>
        <text fill="#311311" fontSize="11.5" fontWeight="700" letterSpacing="2.2">
          <textPath href="#shafa-badge-circle" startOffset="0%">
            FRESHLY BAKED · HOME BAKED GOODNESS ·
          </textPath>
        </text>
      </svg>
      <div className="rotating-badge-center">
        <span>100%</span>
      </div>
    </div>
  );
}

export function CartoonAvatar() {
  return (
    <div className="teal-avatar" aria-hidden="true">
      <svg viewBox="0 0 56 56" width="56" height="56" fill="none">
        <circle cx="28" cy="28" r="26" fill="#F1EA2A" stroke="#311311" strokeWidth="2.4" />
        <circle cx="20" cy="24" r="2.6" fill="#311311" />
        <circle cx="36" cy="24" r="2.6" fill="#311311" />
        <path d="M19 34c2.8 4.5 15.2 4.5 18 0" stroke="#311311" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="15" cy="30" r="3" fill="#F66232" opacity="0.5" />
        <circle cx="41" cy="30" r="3" fill="#F66232" opacity="0.5" />
      </svg>
    </div>
  );
}

export function CupcakeGlyph() {
  return (
    <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M6 15h16l-2 9H8l-2-9Z" stroke="#311311" strokeWidth="2" strokeLinejoin="round" fill="#F5D5AF" />
      <path d="M5 15c0-4 4-6 9-6s9 2 9 6" stroke="#311311" strokeWidth="2" strokeLinecap="round" fill="#FFFFFF" />
      <circle cx="14" cy="6.5" r="2.2" fill="#F66232" stroke="#311311" strokeWidth="1.6" />
    </svg>
  );
}

export function StarIcon({ size = 18, fill = "#F1EA2A", stroke = "#311311" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} aria-hidden="true">
      <path
        d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SocialIcon({ kind = "whatsapp", size = 18 }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "phone") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path
          d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M12 2.25a9.75 9.75 0 0 0-8.43 14.66L2.25 21.75l5.02-1.31A9.75 9.75 0 1 0 12 2.25Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.3c.22-.45.45-.46.66-.46h.56c.18 0 .42.06.56.39l.68 1.62c.13.31.04.53-.15.72l-.44.48a7.4 7.4 0 0 0 2.96 2.96l.48-.44c.19-.19.41-.28.72-.15l1.62.68c.33.14.39.38.39.56v.56c0 .21-.01.44-.46.66-.56.27-1.78.44-3.71-.52-1.93-.96-3.44-2.47-4.4-4.4-.96-1.93-.79-3.15-.52-3.71Z"
        fill="currentColor"
      />
    </svg>
  );
}
