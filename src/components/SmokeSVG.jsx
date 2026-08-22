export default function SmokeSVG() {
  return (
    <svg
      viewBox="0 0 200 300"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
      preserveAspectRatio="xMidYMax slice"
    >
      <g opacity="0.35">
        <path
          className="smoke-wisp s1"
          d="M100,300 C80,250 130,220 100,180 C70,140 120,110 100,60"
          stroke="#C9A15A"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />
        <path
          className="smoke-wisp s2"
          d="M130,300 C150,240 100,210 130,160 C160,110 110,90 130,40"
          stroke="#B8ADA0"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        <path
          className="smoke-wisp s3"
          d="M70,300 C50,250 90,215 65,170 C40,125 85,100 70,55"
          stroke="#C9A15A"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
