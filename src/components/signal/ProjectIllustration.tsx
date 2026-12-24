import type { Project } from "@/data/content";

// Drawings for projects without photography. The offset contours suggest
// successive scan slices, with a single highlighted feature on the top slice.
export const drawings = {
  lungs: ["M0-82V-21L-40 12M0-21L40 12M-14 15V45Q-14 57-56 63T-89 37Q-74-57-36-56Q-24-56-24-28M14 15V45Q14 57 56 63T89 37Q74-57 36-56Q24-56 24-28", "M39-33h31v32H39z"],
  sites: ["M-117 45v-99h70v99zM47 45v-99h70v99zM-99-21h34m-17-17v34M65-21h34M82-38v34M-94 45V19h24v26M70 45V19h24v26", "M-33 0H33L17-16M33 0L17 16"],
  genome: ["M-130-45C-65-45-65 45 0 45S65-45 130-45M-130 45C-65 45-65-45 0-45S65 45 130 45M-115-42V42M-96-34V34M-30-36V36M30-36V36M96-34V34M115-42V42", "M-10-44V44M10-44V44"],
  qubit: ["M-115 0C-115-104 115 104 115 0S-115 104-115 0ZM-92 0C-92-72 92 72 92 0S-92 72-92 0Z", "M-62 0a8 8 0 1 1 0 .1M62 0a8 8 0 1 1 0 .1"],
  screening: ["M0 69L-80-11C-113-57-45-103 0-47C45-103 113-57 80-11L0 69Z", "M-110 0H-29L-15-26 4 26 21-11 34 0H110"],
  basketball: ["M0-77A77 77 0 1 0 0 77A77 77 0 1 0 0-77M-77 0H77M0-77V77M-55-54Q12 0-55 54", "M55-54Q-12 0 55 54"],
  earth: ["M0-77A77 77 0 1 0 0 77A77 77 0 1 0 0-77M0-77C-61-77-61 77 0 77S61-77 0-77ZM0-77V77M-77 0H77M-66-40H66M-66 40H66", "M-98 50Q-164 3 98-50Q164-3-98 50Z"],
  journal: ["M0-42Q-39-73-105-54V52Q-39 33 0 64Q39 33 105 52V-54Q39-73 0-42V64ZM-82-31Q-48-37-22-23M-82-9Q-48-15-22-1M-82 13Q-48 7-22 21", "M22-23Q48-37 82-31V12Q48 6 22 20Z"],
  web: ["M-104-66H104V66H-104ZM-104-40H104M-88-53H-86M-75-53H-73M-62-53H-60M-33-9L-60 13 -33 35M33-9L60 13 33 35", "M10-17L-10 43"],
};

export default function ProjectIllustration({ kind }: { kind: NonNullable<Project["illustration"]> }) {
  const [outline, feature] = drawings[kind];
  return (
    <svg aria-hidden="true" viewBox="-240 -135 480 270" className="project-illustration w-full text-signal" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-10)">
        {[4, 3, 2, 1, 0].map((i) => (
          <path key={i} d={outline} transform={`translate(${12 - i * 6} ${i * 6 - 12})`} opacity={i ? 0.4 / i : 1} />
        ))}
        <path d={feature} transform="translate(12 -12)" className="text-kicker" strokeWidth="3" />
      </g>
    </svg>
  );
}
