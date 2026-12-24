/** The EH monogram; the bar through both letters is a scan line. public/favicon.svg repeats these shapes. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 344 185" aria-hidden="true" className={className}>
      <g fill="#ff5c38">
        <path d="M8 0h139q8 0 8 8v26q0 8-8 8H53v101h94q8 0 8 8v26q0 8-8 8H8q-8 0-8-8V8q0-8 8-8z" />
        <rect x="168" width="53" height="185" rx="8" />
        <rect x="290" width="54" height="185" rx="8" />
      </g>
      <path fill="#f4ecdf" d="M53 74h237v38H53z" />
    </svg>
  );
}
