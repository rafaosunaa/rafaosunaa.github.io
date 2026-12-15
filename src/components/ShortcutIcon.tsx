const icons = [
  <>
    <path d="M1 5h8l2 2h11v13H1z" fill="#6a8fff" />
    <path d="M4 10V8h16v6H4z" fill="#fff" />
    <path d="M1 11h22l-2 9H1z" fill="#345cff" />
    <path d="M3 13h17" stroke="#9ebaff" />
  </>,
  <>
    <path d="M2 3h20v18H2z" fill="#d2e0ff" />
    <path d="M2 3h20v4H2z" fill="#345cff" />
    <path d="M5 18v-3h2v-2h4v2h2v3z" fill="#4168e3" />
    <path d="M7 9h4v4H7z" fill="#ffb987" />
    <path d="M15 11h5m-5 3h5m-5 3h3" />
  </>,
  <>
    <path d="M4 1h12l4 4v17H4z" fill="white" />
    <path d="M16 1v5h4M7 10h10M7 13h10M7 16h7" />
    <path d="M7 5h5v2H7z" fill="#345cff" stroke="none" />
  </>,
  <>
    <path d="M1 5h22v14H1z" fill="#bfd1ff" />
    <path d="M1 19l11-9 11 9z" fill="#e1eaff" />
    <path d="M1 5l11 9 11-9z" fill="#fff" />
  </>,
]

export function ShortcutIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" stroke="#142849" strokeWidth="1.35" fill="none" strokeLinejoin="round">
      {icons[index]}
    </svg>
  )
}
