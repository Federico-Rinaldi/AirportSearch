'use client';

import { useRef, useState } from 'react';
import { useAnimationFrame } from 'framer-motion';
import { useMantineColorScheme } from '@mantine/core';

// Dati di configurazione per ogni aereo
const planesConfig = [
  { speed: 180, waveAmplitude: 80, waveFrequency: 0.005, startYOffset: 0.3, delay: 0 },
  { speed: 200, waveAmplitude: 60, waveFrequency: 0.006, startYOffset: 0.5, delay: 1.5 },
  { speed: 150, waveAmplitude: 100, waveFrequency: 0.004, startYOffset: 0.4, delay: 3 },
];

export default function FlyingPlaneBackground() {
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';
  const planeRefs = useRef<(SVGSVGElement | null)[]>([]);
  const [phases, setPhases] = useState<('wave' | 'descend')[]>(planesConfig.map(() => 'wave'));

  const startX = -150;
  const targetYBottom = window.innerHeight + 200;

  const timeOffsets = planesConfig.map((p) => p.delay);
  const xPositions = planesConfig.map(() => startX);
  const yPositions = planesConfig.map((p) => window.innerHeight * p.startYOffset);
  let globalTime = 0;
  useAnimationFrame((delta) => {
    const dt = delta / 1000; // secondi
    globalTime += dt;

    planesConfig.forEach((config, i) => {
      // Avvia l'aereo solo dopo il suo delay
      if (globalTime < timeOffsets[i]) {
        return;
      }

      if (phases[i] === 'wave') {
        xPositions[i] += config.speed * dt;
        yPositions[i] =
          window.innerHeight * config.startYOffset +
          Math.sin(xPositions[i] * config.waveFrequency) * config.waveAmplitude;
        const rotation = Math.cos(xPositions[i] * config.waveFrequency) * 35;

        if (planeRefs.current[i]) {
          planeRefs.current[i].style.transform =
            `translate(${xPositions[i]}px, ${yPositions[i]}px) rotate(${rotation}deg)`;
        }

        // Passaggio alla discesa quando supera il 60% dello schermo
        if (xPositions[i] > window.innerWidth * 0.6) {
          const newPhases = [...phases];
          newPhases[i] = 'descend';
          setPhases(newPhases);
        }
      } else {
        // Discesa diagonale
        xPositions[i] += config.speed * dt;
        yPositions[i] += 180 * dt;
        const rotation = 25;

        if (planeRefs.current[i]) {
          planeRefs.current[i].style.transform =
            `translate(${xPositions[i]}px, ${yPositions[i]}px) rotate(${rotation}deg)`;
        }

        // Reset dell'aereo una volta uscito
        if (yPositions[i] > targetYBottom) {
          xPositions[i] = startX;
          yPositions[i] = window.innerHeight * config.startYOffset;
          const newPhases = [...phases];
          newPhases[i] = 'wave';
          setPhases(newPhases);
        }
      }
    });
  });
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: -1, // dietro tutto
      }}
    >
      {planesConfig.map((_config, i) => (
        <svg
          key={i}
          ref={(el) => {
            planeRefs.current[i] = el;
          }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          width={600}
          height={600}
          style={{
            position: 'absolute',
            willChange: 'transform',
          }}
        >
          <path
            d="M11.557,17.526l-2.438,3.169C8.866,21.023,9.101,21.5,9.516,21.5h1.322c0.105,0,0.208-0.033,0.293-0.095l8.139-5.878"
            id="Shape"
            fill={isDark ? '#fff' : '#808080'}
          />
          <path
            d="M26.29,11.5H19.5l-5.85-7.8c-0.09-0.131-0.24-0.2-0.4-0.2h-1.61c-0.32,0-0.56,0.311-0.48,0.62L13,11.5H6.57 c-0.67,0-1.29-0.33-1.66-0.89L3.65,8.72C3.56,8.58,3.4,8.5,3.23,8.5H2.21c-0.35,0-0.59,0.34-0.47,0.67l1.07,3.01 c0.72,1.99,2.6,3.32,4.71,3.32H29.2c0.72,0,1.3-0.58,1.3-1.3c0-0.44-0.22-0.84-0.58-1.09l-1.41-0.94 C27.85,11.73,27.08,11.5,26.29,11.5z"
            id="Shape"
            fill={isDark ? '#fff' : '#808080'}
          />
        </svg>
      ))}
    </div>
  );
}
