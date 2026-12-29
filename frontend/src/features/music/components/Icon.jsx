const paths = {
  home: 'M3 11 12 3l9 8v10h-6v-6H9v6H3z',
  search: 'M10 3a7 7 0 1 0 4.2 12.6l5.1 5.1 1.4-1.4-5.1-5.1A7 7 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z',
  library: 'M4 3h2v18H4zm5 0h2v18H9zm5 1.5 2-.5 4.5 16.5-2 .5z',
  heart: 'M12 21S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.500 4.500 0 0 1 9 2.500C21 14.500 12 21 12 21z',
  plus: 'M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z',
  play: 'M7 4v16l13-8z',
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
