export default function MonogramSeal({ size = 56, className = "" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
    >
      <circle cx="50" cy="50" r="47" fill="none" stroke="#C9A876" strokeWidth="1" opacity="0.5" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#B67F8F" strokeWidth="0.6" opacity="0.4" />
      <text
        x="38"
        y="62"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontSize="38"
        fill="#B67F8F"
        textAnchor="middle"
      >
        G
      </text>
      <text
        x="62"
        y="62"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontSize="38"
        fill="#8A6FA8"
        textAnchor="middle"
      >
        P
      </text>
      <path
        d="M46 68 Q50 74 54 68"
        stroke="#C9A876"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}