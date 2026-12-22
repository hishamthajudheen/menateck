// Small arrow for links that leave the site; nudges up and right when the parent link (class "group") is hovered.
export default function ExternalArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 ease-out-expo motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
