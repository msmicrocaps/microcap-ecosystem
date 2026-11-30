const paths = {
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  bars:'<path d="M4 21v-6h4v6M10 21V9h4v12M16 21V3h4v18M2 21h20"/>',
  video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m10 9 6 3-6 3V9Z"/>',
  screen:'<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M8 22h8M12 18v4"/>',
  arrow:'<path d="M4 12h16M14 6l6 6-6 6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 7 4-7 4V8Z"/>',
  external:'<path d="M13 5h6v6M19 5 10 14"/><path d="M19 13v6H5V5h6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>'
};

export default function Icon({ name, size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: paths[name] || paths.arrow }}
    />
  );
}
