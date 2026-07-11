export function OrchidMark({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 8c-2.8 6.4-4.2 12.2-4.2 17.4 0 4.6 1.4 8.2 4.2 10.8 2.8-2.6 4.2-6.2 4.2-10.8C36.2 20.2 34.8 14.4 32 8Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M18 18c6.2 3.4 10.6 7.2 12.8 11.2 1.8 3.4 2 6.8.8 9.8-3.2-2.2-6.8-5.4-10.2-9.6C18.2 25.2 17.2 21.4 18 18Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M46 18c-6.2 3.4-10.6 7.2-12.8 11.2-1.8 3.4-2 6.8-.8 9.8 3.2-2.2 6.8-5.4 10.2-9.6C45.8 25.2 46.8 21.4 46 18Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M14 36c7.4 1.2 13 3.8 16.2 7.4 2.6 2.8 3.6 5.8 3.2 8.8-4-.8-8.4-3-12.6-6.6C16.6 42.2 14.4 39 14 36Z"
        fill="currentColor"
        opacity="0.65"
      />
      <path
        d="M50 36c-7.4 1.2-13 3.8-16.2 7.4-2.6 2.8-3.6 5.8-3.2 8.8 4-.8 8.4-3 12.6-6.6C47.4 42.2 49.6 39 50 36Z"
        fill="currentColor"
        opacity="0.65"
      />
      <circle cx="32" cy="34" r="3.2" fill="currentColor" />
      <path
        d="M32 37.5c-.6 5.5-1.8 10.8-3.6 15.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
