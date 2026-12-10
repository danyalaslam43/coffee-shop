export default function CupArt() {
  return (
    <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" aria-hidden="true">
      <circle cx="200" cy="200" r="180" fill="#294a3a" />
      <circle cx="200" cy="200" r="140" fill="#3d6350" opacity="0.55" />
      <g fill="none" stroke="#fbf6ec" strokeWidth="7" strokeLinecap="round">
        <path className="steam" d="M165 140c-20-22 20-34 0-62" />
        <path className="steam" style={{ animationDelay: "0.8s" }} d="M200 135c-20-22 20-40 0-72" />
        <path className="steam" style={{ animationDelay: "1.6s" }} d="M235 140c-20-22 20-34 0-62" />
      </g>
      <ellipse cx="195" cy="310" rx="125" ry="20" fill="#eadfc8" />
      <path d="M105 165h180v60c0 50-40 85-90 85s-90-35-90-85z" fill="#fbf6ec" />
      <path d="M283 185h12c25 0 40 14 40 33s-18 40-60 42" fill="none" stroke="#fbf6ec" strokeWidth="17" strokeLinecap="round" />
      <ellipse cx="195" cy="165" rx="90" ry="19" fill="#eadfc8" />
      <ellipse cx="195" cy="167" rx="77" ry="13" fill="#7a4a2b" />
      <path d="M195 175c-30-8-30-18-14-18 7 0 12 3 14 6 2-3 7-6 14-6 16 0 16 10-14 18z" fill="#eadfc8" />
      <g fill="#f0ab7e">
        <ellipse cx="70" cy="105" rx="13" ry="19" transform="rotate(35 70 105)" />
        <ellipse cx="335" cy="120" rx="10" ry="15" transform="rotate(-40 335 120)" />
        <ellipse cx="62" cy="285" rx="9" ry="13" transform="rotate(-25 62 285)" />
      </g>
    </svg>
  );
}
