/** Decorative Rudolf peeking over the top edge of the crossword grid (advent theme). */
export function Rudolf({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="rudolf" style={style} aria-hidden="true">
      <svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <path d="M22 70 A38 38 0 0 1 98 70 Z" fill="#d9a066" />
        <path d="M38 42 Q46 8 82 8 Q70 26 82 42 Z" fill="#c8102e" />
        <path d="M36 42 H84" stroke="#fffaf0" strokeWidth="8" strokeLinecap="round" />
        <circle cx="82" cy="9" r="6" fill="#fffaf0" />
        <circle cx="48" cy="55" r="4.5" fill="#2b1d14" />
        <circle cx="72" cy="55" r="4.5" fill="#2b1d14" />
        <circle cx="49.6" cy="53.4" r="1.5" fill="#fff" />
        <circle cx="73.6" cy="53.4" r="1.5" fill="#fff" />
        <circle cx="60" cy="60" r="5" fill="#e5223a" />
        <path d="M55 66 Q60 70 65 66" fill="none" stroke="#2b1d14" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="70" r="7" fill="#c48850" />
        <circle cx="86" cy="70" r="7" fill="#c48850" />
      </svg>
    </div>
  );
}

export default Rudolf;
