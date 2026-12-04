import type { ServiceIcon as IconName } from "@/data/content";

// Small line icons, drawn inline so there is no icon library to install
const paths: Record<IconName, React.ReactNode> = {
  plan: (
    <>
      <rect x="3" y="4" width="18" height="16" />
      <path d="M3 12h9M12 4v8M12 16v4" />
    </>
  ),
  system: (
    <>
      <rect x="3" y="3" width="8" height="8" />
      <circle cx="17" cy="7" r="4" />
      <rect x="3" y="14" width="18" height="7" />
    </>
  ),
  build: <path d="M4 21V5h16v16M4 13h16M4 5l8 8M12 5l-8 8" />,
  audit: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M21 21l-5.2-5.2M8 10.5l2 2 3.5-4" />
    </>
  ),
};

export default function ServiceIcon({ name, size = 28 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}