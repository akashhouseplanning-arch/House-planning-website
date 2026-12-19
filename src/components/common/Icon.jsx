const paths = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  plan: (
    <>
      <path d="M4 4h16v16H4zM4 10h10M14 4v10M9 10v10" />
    </>
  ),
  cube: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 3c-4-1.5-7.5-5-9-9l3-2-2-4Z" />,
  message: (
    <>
      <path d="M4 5h16v11H8l-4 4V5Z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.4 3.6A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.2 1.6 6L0 24l6.3-1.6A11.9 11.9 0 0 0 12 23.8c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.1-3.5-8.3Z" />
      <path d="M8.1 6.9c.3-.2.6-.2.9.1l1.3 1.9c.2.3.2.6 0 .9l-.7.8c.7 1.4 1.8 2.5 3.2 3.2l.8-.7c.3-.2.6-.2.9 0l1.9 1.3c.3.2.3.6.1.9l-.6.8c-.4.6-1.1.9-1.8.7-3.7-1-6.6-3.9-7.6-7.6-.2-.7.1-1.4.7-1.8l.9-.5Z" />
    </>
  ),
  instagram: (
    <>
      <defs>
        <linearGradient id="instagram-logo-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f9ce34" />
          <stop offset=".42" stopColor="#ee2a7b" />
          <stop offset="1" stopColor="#6228d7" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#instagram-logo-gradient)" stroke="none" />
      <rect x="6.5" y="6.5" width="11" height="11" rx="3.5" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="16.5" cy="7.8" r="1" fill="#fff" stroke="none" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
}

export default function Icon({ type }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      {paths[type]}
    </svg>
  )
}
