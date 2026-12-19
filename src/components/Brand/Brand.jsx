// Orta P hərfinin hər iki yanında eyni S konturu istifadə olunur.
export default function Brand() {
  const s = 'M11 0H41L37 9H13L12 13H31Q41 13 39 22L38 27Q36 36 26 36H-2L2 27H26L27 23H9Q-1 23 1 14L2 9Q4 0 11 0Z'
  return (
    <a href="#ana" className="brand" aria-label="SPS ana səhifə">
      <svg viewBox="0 0 136 36" aria-hidden="true">
        <g transform="translate(10 0) skewX(-12)" fill="currentColor">
          <path d={s} />
          <path d="M45 0H74Q84 0 82 10L80 17Q78 25 69 25H54L53 36H40L43 16H68L69 9H42Z" />
          <path d={s} transform="translate(84 0)" />
        </g>
      </svg>
    </a>
  )
}
