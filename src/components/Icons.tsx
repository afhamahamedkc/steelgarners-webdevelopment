export function BrandMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="5" fill="#16202A" />
      <rect x="6" y="7" width="28" height="4.5" rx="1" fill="#B93C0B" />
      <rect x="8" y="14" width="24" height="3" fill="#F5F4F0" />
      <rect x="8" y="19.5" width="24" height="3" fill="#F5F4F0" />
      <rect x="8" y="25" width="24" height="3" fill="#F5F4F0" />
      <rect x="6" y="12" width="2.2" height="21" fill="#94A3B8" />
      <rect x="31.8" y="12" width="2.2" height="21" fill="#94A3B8" />
      <rect x="8" y="30.5" width="24" height="2.2" fill="#B93C0B" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.96.57 3.86 1.65 5.49L2 22l4.66-1.61A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2Zm0 18.2c-1.71 0-3.38-.51-4.8-1.48l-.34-.23-2.77.96.95-2.7-.24-.35A8.16 8.16 0 0 1 3.82 12c0-4.52 3.68-8.2 8.21-8.2 4.52 0 8.18 3.68 8.18 8.2s-3.66 8.2-8.18 8.2Zm4.49-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.47c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.06 0 1.22.89 2.39 1.01 2.56.12.16 1.74 2.66 4.22 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.23-.16-.47-.29Z" />
    </svg>
  );
}
