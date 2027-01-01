import React from 'react';

/**
 * GrassSilhouette Component
 * Subtle, gentle swaying grass silhouettes at the bottom of the page,
 * capturing the calm, verdant essence of Gujarat's rural countryside.
 */
export default function GrassSilhouette() {
  return (
    <div 
      className="pointer-events-none fixed bottom-0 left-0 right-0 w-full overflow-hidden z-0 select-none opacity-25"
      aria-hidden="true"
      style={{ height: '70px' }}
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Layer 1: Background gentle rolling stalks */}
        <g className="grass-sway-3" fill="#2D6A4F">
          <path d="M0,120 L0,85 Q60,40 120,95 Q180,30 240,100 Q300,50 360,95 Q420,35 480,90 Q540,25 600,105 Q660,45 720,85 Q780,35 840,100 Q900,20 960,90 Q1020,40 1080,95 Q1140,25 1200,90 Q1260,35 1320,100 Q1380,45 1440,85 L1440,120 Z" />
        </g>

        {/* Layer 2: Midground blades with organic varying heights */}
        <g className="grass-sway-1" fill="#1E6F43">
          <path d="M0,120 L0,95 C45,70 65,45 90,105 C140,65 170,35 210,110 C260,75 285,50 330,100 C380,60 410,30 450,115 C510,70 540,40 580,105 C630,65 670,35 710,110 C770,75 800,45 840,100 C890,55 920,25 970,115 C1030,70 1060,45 1110,105 C1160,60 1195,30 1240,115 C1290,75 1320,45 1370,100 C1410,65 1425,50 1440,95 L1440,120 Z" />
        </g>

        {/* Layer 3: Foreground delicate wild grass blades */}
        <g className="grass-sway-2" fill="#144D2E">
          {/* Individual slender grass blades */}
          <path d="M30,120 Q35,70 45,55 Q42,85 45,120 Z" />
          <path d="M75,120 Q85,60 100,40 Q95,80 90,120 Z" />
          <path d="M160,120 Q168,75 180,50 Q174,85 170,120 Z" />
          <path d="M225,120 Q235,50 250,30 Q245,75 240,120 Z" />
          <path d="M310,120 Q320,65 335,45 Q328,85 320,120 Z" />
          <path d="M390,120 Q405,55 425,35 Q415,75 405,120 Z" />
          <path d="M490,120 Q500,70 515,45 Q508,85 500,120 Z" />
          <path d="M575,120 Q585,55 605,30 Q595,80 585,120 Z" />
          <path d="M660,120 Q670,65 690,45 Q682,85 675,120 Z" />
          <path d="M750,120 Q760,50 780,25 Q772,75 765,120 Z" />
          <path d="M835,120 Q845,65 865,45 Q855,85 848,120 Z" />
          <path d="M920,120 Q930,55 950,35 Q940,80 930,120 Z" />
          <path d="M1010,120 Q1020,70 1040,45 Q1030,85 1022,120 Z" />
          <path d="M1100,120 Q1112,50 1135,28 Q1124,75 1115,120 Z" />
          <path d="M1190,120 Q1200,65 1220,40 Q1210,85 1205,120 Z" />
          <path d="M1280,120 Q1290,55 1315,35 Q1305,80 1295,120 Z" />
          <path d="M1365,120 Q1375,70 1395,48 Q1386,85 1380,120 Z" />
        </g>
      </svg>
    </div>
  );
}
