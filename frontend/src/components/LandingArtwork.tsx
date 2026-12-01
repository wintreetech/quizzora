import { useId } from "react";

/** Decorative brand sculpture, drawn as SVG so it stays sharp at every size. */
export default function LandingArtwork() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="landing-sculpture" viewBox="0 0 560 430" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-ring`} x1="160" y1="70" x2="410" y2="340" gradientUnits="userSpaceOnUse">
          <stop stopColor="#527466" /><stop offset=".48" stopColor="#274c3e" /><stop offset="1" stopColor="#123b2d" />
        </linearGradient>
        <radialGradient id={`${id}-ball`} cx="0" cy="0" r="1" gradientTransform="translate(169 108) rotate(65) scale(139)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffc193" /><stop offset=".58" stopColor="#e68b54" /><stop offset="1" stopColor="#b5502c" />
        </radialGradient>
        <radialGradient id={`${id}-pearl`} cx="0" cy="0" r="1" gradientTransform="translate(389 304) rotate(72) scale(62)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fffdf1" /><stop offset=".65" stopColor="#e5d9bb" /><stop offset="1" stopColor="#b9a889" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`}><stop stopColor="#3e3b2b" stopOpacity=".2" /><stop offset="1" stopColor="#3e3b2b" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="292" cy="384" rx="213" ry="26" fill={`url(#${id}-shadow)`} />
      <path d="M79 348H488" stroke="#b9ad94" strokeOpacity=".45" />
      <path d="M106 348V342M462 348V342" stroke="#a79d87" />
      <circle cx="187" cy="145" r="82" fill={`url(#${id}-ball)`} />
      <g stroke="#8f452b" strokeOpacity=".28" strokeWidth="1">
        <ellipse cx="187" cy="145" rx="42" ry="82" transform="rotate(-28 187 145)" />
        <ellipse cx="187" cy="145" rx="80" ry="31" transform="rotate(-28 187 145)" />
        <path d="M148 73 226 217" />
      </g>
      <g transform="rotate(-24 300 223)">
        <ellipse cx="304" cy="230" rx="107" ry="129" stroke="#12382c" strokeWidth="59" />
        <path d="M348 308 386 369" stroke="#12382c" strokeWidth="53" />
        <ellipse cx="296" cy="216" rx="107" ry="129" stroke={`url(#${id}-ring)`} strokeWidth="59" />
        <path d="M340 294 378 355" stroke="#254d3c" strokeWidth="53" />
        <path d="M249 79C168 101 137 224 188 300" stroke="#93a491" strokeOpacity=".5" strokeWidth="1.5" />
        <path d="M330 296 368 357" stroke="#63816a" strokeWidth="1.5" />
      </g>
      <circle cx="402" cy="326" r="34" fill={`url(#${id}-pearl)`} />
      <path d="M91 89V107M82 98H100M459 170V182M453 176H465" stroke="#927d59" strokeWidth="1.2" />
      <circle cx="103" cy="276" r="3" fill="#b55b37" />
      <path d="M450 94H480M465 79V109" stroke="#b7ab92" strokeWidth=".8" />
    </svg>
  );
}

export function SubjectArtwork({ index, category }: { index: number; category: string }) {
  const motif = category === "Technology" ? 2 : category === "History" ? 1 : index % 3;
  return (
    <svg viewBox="0 0 360 200" fill="none" aria-hidden="true" className="landing-subject-art">
      {category === "Movies & TV" ? (
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="M233 110 277 88V163L233 143Z" fill="currentColor" fillOpacity=".17" />
          <rect x="103" y="100" width="130" height="64" rx="4" fill="currentColor" fillOpacity=".13" />
          <circle cx="133" cy="66" r="34" /><circle cx="203" cy="66" r="34" />
          <circle cx="133" cy="66" r="7" fill="currentColor" fillOpacity=".3" /><circle cx="203" cy="66" r="7" fill="currentColor" fillOpacity=".3" />
          <path d="M133 41V48M133 84V91M108 66H115M151 66H158M203 41V48M203 84V91M178 66H185M221 66H228M124 116H184M124 124H165M168 164V177M144 177H192" />
          <circle cx="213" cy="146" r="5" />
        </g>
      ) : category === "Music" ? (
        <g stroke="currentColor" strokeWidth="1.2">
          <circle cx="167" cy="100" r="72" fill="currentColor" fillOpacity=".12" />
          <circle cx="167" cy="100" r="61" /><circle cx="167" cy="100" r="54" /><circle cx="167" cy="100" r="47" />
          <circle cx="167" cy="100" r="25" fill="currentColor" fillOpacity=".3" /><circle cx="167" cy="100" r="4" />
          <path d="M274 38V117L247 142M264 36H284M242 140 250 146 237 161 229 155Z" fill="currentColor" fillOpacity=".3" />
          <path d="M105 35 117 49M92 48 105 59" />
        </g>
      ) : motif === 0 ? (
        <>
          <circle cx="180" cy="100" r="70" fill="currentColor" fillOpacity=".1" />
          <g stroke="currentColor" strokeWidth="1.1">
            <circle cx="180" cy="100" r="69" />
            <ellipse cx="180" cy="100" rx="30" ry="69" transform="rotate(-24 180 100)" />
            <ellipse cx="180" cy="100" rx="69" ry="26" transform="rotate(-24 180 100)" />
            <path d="M151 37 208 163M111 100H249" />
            <ellipse cx="180" cy="100" rx="103" ry="43" transform="rotate(-24 180 100)" />
          </g>
          <circle cx="273" cy="62" r="7" fill="currentColor" />
        </>
      ) : motif === 1 ? (
        <>
          <path d="M109 159V102C109 63 139 34 180 34S251 63 251 102V159" stroke="currentColor" strokeWidth="30" />
          <path d="M109 159V102C109 63 139 34 180 34S251 63 251 102V159" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1" />
          <circle cx="180" cy="124" r="31" fill="currentColor" fillOpacity=".25" />
          <path d="M88 173H272M88 178H272" stroke="currentColor" strokeWidth="1" />
          <path d="M180 17V27M96 40 104 48M256 40 264 32" stroke="currentColor" />
        </>
      ) : (
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="M110 128 180 168 250 128 180 88Z" fill="currentColor" fillOpacity=".13" />
          <path d="M110 101 180 141 250 101 180 61Z" fill="currentColor" fillOpacity=".2" />
          <path d="M110 74 180 114 250 74 180 34Z" fill="currentColor" fillOpacity=".3" />
          <path d="M180 114V141M110 74V101M250 74V101M180 141V168M110 101V128M250 101V128" />
          <circle cx="277" cy="43" r="10" /><path d="M277 28V58M262 43H292" />
        </g>
      )}
    </svg>
  );
}
