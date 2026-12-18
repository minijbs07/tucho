export function Seal({ since }: { since: string }) {
  return (
    <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="ring" d="M17 60a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="var(--paper)" />
      <g fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="55" />
        <circle cx="60" cy="60" r="36" />
        <g strokeWidth="1.7" strokeLinejoin="round">
          <path d="M53 74L36 56Q32 49 40 48Q40 41 48 42Q50 36 56 39Q60 33 65 39Q71 36 74 42Q81 41 81 48Q89 50 84 56L67 74Q60 81 53 74ZM53 74L48 76 48 69M67 74L73 76 73 68" />
          {[40, 48, 56, 65, 74, 81].map((x, i) => (
            <path
              key={x}
              d={`M${x} ${[48, 42, 39, 39, 42, 48][i]} Q${x} 54 ${55 + i * 2} 74`}
            />
          ))}
        </g>
      </g>
      <text
        fill="currentColor"
        textAnchor="middle"
        fontSize="10"
        fontWeight="650"
        letterSpacing="2.1"
      >
        <textPath href="#ring" startOffset="25%">
          SANTANDER
        </textPath>
        <textPath href="#ring" startOffset="75%">
          {since.toUpperCase()} 1956
        </textPath>
      </text>
      <g fill="currentColor">
        <circle cx="14" cy="60" r="2" />
        <circle cx="106" cy="60" r="2" />
      </g>
    </svg>
  );
}

export function Coast() {
  const jitter = (i: number) => Math.sin(i * 42.46) * Math.cos(i * 13.4);
  return (
    <svg
      className="coast"
      viewBox="0 0 1480 156"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <filter id="etch">
          <feTurbulence baseFrequency=".36" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" />
        </filter>
      </defs>
      <g filter="url(#etch)">
        <path d="M715 89L779 94 834 91 855 85 869 87 910 76 951 71 973 76 995 68 1012 70 1050 64 1090 80 1140 82 1202 76 1279 94 1360 95M706 98H1480M740 105H1480" />
        <path
          d="M1120 109L1142 104 1170 104 1188 96 1220 96 1245 86 1270 86 1290 82 1313 83 1334 78 1359 72 1390 70 1404 60 1420 61 1445 54 1480 54V120H1120Z"
          fill="var(--sky)"
        />
        {Array.from({ length: 112 }, (_, i) => (
          <path
            key={"east" + i}
            strokeWidth=".8"
            d={`M${1141 + 3 * i} ${109 - i * 0.47 + jitter(i) * 5}l10 5 -5 1 11 6 -4 1 12 7`}
          />
        ))}
        {Array.from({ length: 72 }, (_, i) => (
          <path
            key={"ridge" + i}
            strokeWidth=".55"
            d={`M${827 + 4 * i} ${94 - Math.sin(i / 24) * 18 + jitter(i) * 3}l24 7 -8 1 9 2`}
          />
        ))}
        <path
          d="M0 65l24 2 11 -3 32 2 30 -3 43 4 5 4 24 -1 9 3 35 -1 14 6 13 0 4 5 24 2 9 5 24 3 8 8 27 2 6 7 11 1 6 6 25 4 11 8H0Z"
          fill="var(--sky)"
        />
        {Array.from({ length: 122 }, (_, i) => {
          const x = i * 3,
            y = 68 + Math.pow(x / 350, 2) * 49 + jitter(i) * 5;
          return (
            <path
              key={i}
              strokeWidth={0.45 + (i % 4) * 0.18}
              d={`M${x} ${y}l-9 5 5 2 -12 7 6 1 -8 6 -4 9 -15 12`}
            />
          );
        })}
        <path
          d="M35 64V45H96V64M30 45L40 36H89L101 45ZM46 35V29H50V35M101 65V52H132V66M97 52L104 46H125L135 52"
          fill="var(--sky)"
        />
        <path
          d="M67 64L71 26H86L90 65ZM69 26L66 22V18H91V22L86 26ZM73 18V10H84V18ZM71 10L78 4L86 10ZM78 4V0"
          fill="var(--sky)"
          strokeWidth="1.6"
        />
        <path
          strokeWidth="3"
          d="M78 11V17M78 33V37M78 46V50M78 57V64M41 51V56M51 51V56M61 51V56M110 56V61M122 56V61"
        />
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={`M${40 + i * 3} 37l-6 7M${69 + i * 1.3} 19v4M${86 + i * 0.17} ${27 + i * 2.35}l-6 2`}
          />
        ))}
        <path d="M302 94Q357 89 380 92L415 90 423 87 449 86 462 83 481 84 520 81 532 74 545 74 551 71 569 73 595 69 616 74 645 76 660 83 678 82 706 89 740 90M318 99L740 98M356 105H740" />
        {Array.from({ length: 70 }, (_, i) => (
          <path
            key={i}
            strokeWidth=".6"
            d={`M${420 + i * 4} ${93 - 20 * Math.sin(i / 23) + jitter(i) * 3}l-16 7h10l-18 4`}
          />
        ))}
        {Array.from({ length: 700 }, (_, i) => {
          const x = (i * 139) % 1480,
            y = 102 + ((i * 23) % 56);
          if ((y < 130 && x < 365) || (y < 120 && x > 1120)) return null;
          return (
            <path
              key={i}
              strokeWidth=".75"
              d={`M${x} ${y}q10 ${jitter(i) * 3} ${21 + jitter(i) * 18} 0`}
            />
          );
        })}
        <path
          d="M452 95h26l-6 3h-16ZM465 94V67L454 92ZM468 76L475 92H468Z"
          fill="var(--sky)"
        />
      </g>{" "}
      <g className="sloop" fill="var(--sky)">
        <path d="M790 119h51l-9 5h-35ZM820 115V65L795 111ZM824 79L837 113H824Z" />
        <path d="M820 67l-9 3 9 2M776 125h65M802 128h38M817 131h7" />
      </g>
      <g className="seabirds" strokeWidth="2">
        <path d="M1285 57q12 -7 18 2q6 -11 17 -8M1332 33q8 -1 11 4q6 -7 10 -6M1391 26q6 -2 9 2q2 -6 9 -5" />
      </g>
      <path
        strokeWidth="2"
        className="seabirds"
        d="M223 31q9 -1 14 5q3 -9 16 -11M264 15q6 0 10 4q2 -5 10 -7M290 41q5 -2 9 2q2 -5 9 -6"
      />
    </svg>
  );
}
