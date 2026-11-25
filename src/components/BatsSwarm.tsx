'use client';

import React from 'react';

/**
 * Atmospheric Stranger Things / Upside Down Silhouette Bats Swarm
 * Rotating in continuous elliptical orbits around the name ATHARVA WANI.
 * Fully GPU-accelerated with zero JS thread impact on canvas scroll physics.
 */
export default function BatsSwarm() {
  return (
    <div className="bats-swarm-layer" aria-hidden="true">
      {/* Bat 1: Orbit 1 (starts at 3 o'clock / right flank) */}
      <div className="bat-anchor bat-orbit-1">
        <svg className="bat-svg bat-size-lg" viewBox="-28 -15 56 26">
          <g className="bat-group">
            <path
              className="bat-wing bat-wing-l"
              d="M 0,-2 C -6,-12 -16,-14 -26,-8 C -22,-2 -20,4 -17,7 C -15,2 -11,5 -8,8 C -5,4 -3,5 0,5 Z"
            />
            <path
              className="bat-wing bat-wing-r"
              d="M 0,-2 C 6,-12 16,-14 26,-8 C 22,-2 20,4 17,7 C 15,2 11,5 8,8 C 5,4 3,5 0,5 Z"
            />
            <path
              className="bat-body"
              d="M 0,-5 L 2,-9 L 3,-4 L 2,5 L 0,9 L -2,5 L -3,-4 L -2,-9 Z"
            />
            <circle cx="-1.2" cy="-4.5" r="0.85" className="bat-eye" />
            <circle cx="1.2" cy="-4.5" r="0.85" className="bat-eye" />
          </g>
        </svg>
      </div>

      {/* Bat 2: Orbit 2 (starts at 6 o'clock / bottom under WANI) */}
      <div className="bat-anchor bat-orbit-2">
        <svg className="bat-svg bat-size-md" viewBox="-28 -15 56 26">
          <g className="bat-group">
            <path
              className="bat-wing bat-wing-l"
              d="M 0,-2 C -6,-12 -16,-14 -26,-8 C -22,-2 -20,4 -17,7 C -15,2 -11,5 -8,8 C -5,4 -3,5 0,5 Z"
            />
            <path
              className="bat-wing bat-wing-r"
              d="M 0,-2 C 6,-12 16,-14 26,-8 C 22,-2 20,4 17,7 C 15,2 11,5 8,8 C 5,4 3,5 0,5 Z"
            />
            <path
              className="bat-body"
              d="M 0,-5 L 2,-9 L 3,-4 L 2,5 L 0,9 L -2,5 L -3,-4 L -2,-9 Z"
            />
            <circle cx="-1.2" cy="-4.5" r="0.85" className="bat-eye" />
            <circle cx="1.2" cy="-4.5" r="0.85" className="bat-eye" />
          </g>
        </svg>
      </div>

      {/* Bat 3: Orbit 3 (starts at 9 o'clock / left flank past A) */}
      <div className="bat-anchor bat-orbit-3">
        <svg className="bat-svg bat-size-sm" viewBox="-28 -15 56 26">
          <g className="bat-group">
            <path
              className="bat-wing bat-wing-l"
              d="M 0,-2 C -6,-12 -16,-14 -26,-8 C -22,-2 -20,4 -17,7 C -15,2 -11,5 -8,8 C -5,4 -3,5 0,5 Z"
            />
            <path
              className="bat-wing bat-wing-r"
              d="M 0,-2 C 6,-12 16,-14 26,-8 C 22,-2 20,4 17,7 C 15,2 11,5 8,8 C 5,4 3,5 0,5 Z"
            />
            <path
              className="bat-body"
              d="M 0,-5 L 2,-9 L 3,-4 L 2,5 L 0,9 L -2,5 L -3,-4 L -2,-9 Z"
            />
            <circle cx="-1.2" cy="-4.5" r="0.85" className="bat-eye" />
            <circle cx="1.2" cy="-4.5" r="0.85" className="bat-eye" />
          </g>
        </svg>
      </div>

      {/* Bat 4: Orbit 4 (starts at 12 o'clock / top above ATHARVA) */}
      <div className="bat-anchor bat-orbit-4">
        <svg className="bat-svg bat-size-xs" viewBox="-28 -15 56 26">
          <g className="bat-group">
            <path
              className="bat-wing bat-wing-l"
              d="M 0,-2 C -6,-12 -16,-14 -26,-8 C -22,-2 -20,4 -17,7 C -15,2 -11,5 -8,8 C -5,4 -3,5 0,5 Z"
            />
            <path
              className="bat-wing bat-wing-r"
              d="M 0,-2 C 6,-12 16,-14 26,-8 C 22,-2 20,4 17,7 C 15,2 11,5 8,8 C 5,4 3,5 0,5 Z"
            />
            <path
              className="bat-body"
              d="M 0,-5 L 2,-9 L 3,-4 L 2,5 L 0,9 L -2,5 L -3,-4 L -2,-9 Z"
            />
            <circle cx="-1.2" cy="-4.5" r="0.85" className="bat-eye" />
            <circle cx="1.2" cy="-4.5" r="0.85" className="bat-eye" />
          </g>
        </svg>
      </div>

      {/* Bat 5: Outer orbit 1 (outer ring, leading scout) */}
      <div className="bat-anchor bat-orbit-5">
        <svg className="bat-svg bat-size-md" viewBox="-28 -15 56 26">
          <g className="bat-group">
            <path
              className="bat-wing bat-wing-l"
              d="M 0,-2 C -6,-12 -16,-14 -26,-8 C -22,-2 -20,4 -17,7 C -15,2 -11,5 -8,8 C -5,4 -3,5 0,5 Z"
            />
            <path
              className="bat-wing bat-wing-r"
              d="M 0,-2 C 6,-12 16,-14 26,-8 C 22,-2 20,4 17,7 C 15,2 11,5 8,8 C 5,4 3,5 0,5 Z"
            />
            <path
              className="bat-body"
              d="M 0,-5 L 2,-9 L 3,-4 L 2,5 L 0,9 L -2,5 L -3,-4 L -2,-9 Z"
            />
            <circle cx="-1.2" cy="-4.5" r="0.85" className="bat-eye" />
            <circle cx="1.2" cy="-4.5" r="0.85" className="bat-eye" />
          </g>
        </svg>
      </div>

      {/* Bat 6: Outer orbit 2 (outer ring, fast trailing bat) */}
      <div className="bat-anchor bat-orbit-6">
        <svg className="bat-svg bat-size-sm bat-fast-flap" viewBox="-28 -15 56 26">
          <g className="bat-group">
            <path
              className="bat-wing bat-wing-l"
              d="M 0,-2 C -6,-12 -16,-14 -26,-8 C -22,-2 -20,4 -17,7 C -15,2 -11,5 -8,8 C -5,4 -3,5 0,5 Z"
            />
            <path
              className="bat-wing bat-wing-r"
              d="M 0,-2 C 6,-12 16,-14 26,-8 C 22,-2 20,4 17,7 C 15,2 11,5 8,8 C 5,4 3,5 0,5 Z"
            />
            <path
              className="bat-body"
              d="M 0,-5 L 2,-9 L 3,-4 L 2,5 L 0,9 L -2,5 L -3,-4 L -2,-9 Z"
            />
            <circle cx="-1.2" cy="-4.5" r="0.85" className="bat-eye" />
            <circle cx="1.2" cy="-4.5" r="0.85" className="bat-eye" />
          </g>
        </svg>
      </div>
    </div>
  );
}
