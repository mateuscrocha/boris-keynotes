// Inline SVG marks for the three tools featured in the deck.
// Kept minimal/recognizable; sized via className.

export function ChatGPTMark({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-label="ChatGPT" role="img">
      <path
        fill="#10A37F"
        d="M29.71 13.09a7.95 7.95 0 0 0-.69-6.53 8.04 8.04 0 0 0-8.66-3.85 7.97 7.97 0 0 0-6-2.7 8.04 8.04 0 0 0-7.67 5.57 7.99 7.99 0 0 0-5.34 3.87 8.04 8.04 0 0 0 .99 9.42 7.95 7.95 0 0 0 .69 6.53 8.04 8.04 0 0 0 8.66 3.85 7.97 7.97 0 0 0 6 2.7 8.04 8.04 0 0 0 7.67-5.58 7.99 7.99 0 0 0 5.34-3.87 8.04 8.04 0 0 0-.99-9.41ZM17.65 29.93a5.96 5.96 0 0 1-3.83-1.39l.19-.11 6.36-3.67a1.03 1.03 0 0 0 .52-.91v-8.96l2.69 1.56c.03.01.05.04.05.07v7.43a6 6 0 0 1-5.98 5.98ZM4.79 24.43a5.96 5.96 0 0 1-.71-4.02l.19.11 6.37 3.67a1.04 1.04 0 0 0 1.04 0l7.77-4.48v3.1a.1.1 0 0 1-.04.08l-6.43 3.71a6 6 0 0 1-8.19-2.18ZM3.12 10.53a5.96 5.96 0 0 1 3.12-2.63V15.46c0 .37.2.72.52.91l7.77 4.48-2.69 1.55a.1.1 0 0 1-.09 0L5.3 18.69a6 6 0 0 1-2.18-8.16ZM24.29 15.45 16.51 10.95l2.68-1.55a.1.1 0 0 1 .09 0l6.44 3.71a6 6 0 0 1-.91 10.81v-7.55a1.03 1.03 0 0 0-.52-.92ZM26.97 11.4l-.19-.11-6.36-3.7a1.04 1.04 0 0 0-1.05 0l-7.77 4.48v-3.1a.1.1 0 0 1 .04-.08L18.07 5.2a6 6 0 0 1 8.9 6.2ZM10.16 16.95l-2.69-1.55a.1.1 0 0 1-.05-.08V7.9a6 6 0 0 1 9.83-4.61l-.19.11-6.37 3.67c-.32.18-.52.53-.52.91v8.97ZM11.62 13.79 15.08 11.79l3.46 2v4l-3.46 2-3.46-2v-4Z"
      />
    </svg>
  );
}

export function LovableMark({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-label="Lovable" role="img">
      <path
        fill="#F25C54"
        d="M23.2 5.6c-3 0-5.6 1.7-7.2 4.2-1.6-2.5-4.2-4.2-7.2-4.2C4.4 5.6.8 9.2.8 13.6c0 8.4 12 16.8 15.2 16.8s15.2-8.4 15.2-16.8c0-4.4-3.6-8-8-8Z"
      />
    </svg>
  );
}

export function GeminiMark({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-label="Gemini" role="img">
      <defs>
        <linearGradient id="gem-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4796E3" />
          <stop offset="0.5" stopColor="#9168C0" />
          <stop offset="1" stopColor="#E4496D" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gem-grad)"
        d="M16 0c0 8.84 7.16 16 16 16-8.84 0-16 7.16-16 16 0-8.84-7.16-16-16-16C8.84 16 16 8.84 16 0Z"
      />
    </svg>
  );
}
