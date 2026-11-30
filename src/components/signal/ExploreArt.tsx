import type { PageId } from "@/data/content";

type ExploreArtProps = {
  page: Exclude<PageId, "story">;
};

export default function ExploreArt({ page }: ExploreArtProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      width="120"
      height="120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute -bottom-1 -right-1 text-signal opacity-[0.14] transition-opacity duration-150 group-hover:opacity-[0.28] motion-reduce:transition-none"
    >
      {page === "work" && (
        <>
          <path d="M9 83 C31 81 52 85 111 77" />
          <path d="M24 80 C24 70 24 63 28 56 M49 81 C48 72 51 66 50 58 M76 80 C74 69 79 59 77 49 M99 78 C101 68 98 61 103 53" />
          <circle cx="24" cy="82" r="4" />
          <circle cx="49" cy="82" r="4" />
          <circle cx="76" cy="79" r="4" />
          <circle cx="100" cy="78" r="4" />
        </>
      )}
      {page === "research" && (
        <>
          <path d="M43 25 C51 20 69 20 77 25 C83 40 87 67 82 99 C70 106 50 106 38 99 C33 68 37 41 43 25 Z" />
          <path d="M60 24 C58 44 61 70 60 101" />
          <path d="M42 42 C49 39 54 42 58 48 M78 42 C71 39 66 42 62 48" />
          <path d="M39 55 C47 51 53 55 58 61 M81 55 C73 51 67 55 62 61" />
          <path d="M38 69 C47 65 53 69 58 75 M82 69 C73 65 67 69 62 75" />
          <path d="M39 83 C47 80 53 83 58 88 M81 83 C73 80 67 83 62 88" />
        </>
      )}
      {page === "projects" && (
        <>
          <path d="M43 103 C36 91 29 82 24 69 C21 61 27 57 32 63 L43 76" />
          <path d="M43 78 L36 44 C34 35 43 32 47 41 L53 65" />
          <path d="M53 67 L50 30 C50 21 60 20 62 29 L65 64" />
          <path d="M65 66 L67 33 C68 24 78 25 78 34 L76 69" />
          <path d="M76 70 L83 45 C86 36 95 40 92 49 L87 77 C84 93 75 104 61 108 C54 109 48 107 43 103" />
          <path d="M43 77 C47 74 51 75 55 79" />
        </>
      )}
      {page === "awards" && (
        <>
          <circle cx="61" cy="62" r="22" />
          <circle cx="61" cy="62" r="15" strokeDasharray="2 4" />
          <path d="M49 82 L42 108 L60 98 L72 110 L74 82" />
          <path d="M32 92 C17 73 18 48 32 31 M90 92 C105 73 104 48 90 31" />
          <path d="M27 79 C18 78 15 72 15 66 C23 66 28 70 27 79 Z M23 61 C15 57 15 50 17 44 C25 48 28 53 23 61 Z M28 45 C22 38 25 31 29 26 C35 33 35 40 28 45 Z" />
          <path d="M95 79 C104 78 107 72 107 66 C99 66 94 70 95 79 Z M99 61 C107 57 107 50 105 44 C97 48 94 53 99 61 Z M94 45 C100 38 97 31 93 26 C87 33 87 40 94 45 Z" />
        </>
      )}
      {page === "gallery" && (
        <>
          <path d="M24 38 C42 36 66 38 88 35 L91 88 C70 90 46 87 27 91 Z" />
          <path d="M31 78 L48 59 L59 70 L70 57 L85 80" />
          <circle cx="71" cy="49" r="5" />
          <path d="M41 51 C57 48 82 50 103 47 L106 99 C84 102 62 99 44 103 Z" />
          <path d="M48 91 L62 74 L73 84 L86 68 L101 92" />
          <circle cx="87" cy="60" r="5" />
        </>
      )}
    </svg>
  );
}
