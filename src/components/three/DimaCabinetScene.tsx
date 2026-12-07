'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Float, ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { OperatingModeId } from '@/data/dimaData';

interface DimaCabinetSceneProps {
  activeHotspot: string;
  onSelectHotspot: (id: string) => void;
  exploded: boolean;
  mode: OperatingModeId;
  hotspotTitles: Record<string, string>;
  reducedMotion?: boolean;
}

const SCENE_HOTSPOTS: {
  id: string;
  code: string;
  basePos: [number, number, number];
  explodedPos: [number, number, number];
  accent: 'energy' | 'mint';
}[] = [
  {
    id: 'inverter',
    code: '01',
    basePos: [0.02, 0.72, 0.36],
    explodedPos: [0.02, 0.78, 0.62],
    accent: 'energy',
  },
  {
    id: 'lifepo4',
    code: '02',
    basePos: [0.05, -0.36, 0.36],
    explodedPos: [0.05, -0.42, 0.56],
    accent: 'mint',
  },
  {
    id: 'switchover',
    code: '03',
    basePos: [-0.66, 0.34, 0.28],
    explodedPos: [-0.95, 0.36, 0.32],
    accent: 'energy',
  },
  {
    id: 'subpanel',
    code: '04',
    basePos: [-0.66, -0.78, 0.28],
    explodedPos: [-0.95, -0.82, 0.32],
    accent: 'mint',
  },
  {
    id: 'telemetry',
    code: '05',
    basePos: [0.64, 0.94, 0.28],
    explodedPos: [0.94, 0.96, 0.34],
    accent: 'mint',
  },
];

function EnergyParticle({
  start,
  end,
  color,
  speed,
  offset,
  active,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  speed: number;
  offset: number;
  active: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const vStart = useMemo(() => new THREE.Vector3(...start), [start]);
  const vEnd = useMemo(() => new THREE.Vector3(...end), [end]);

  useFrame(({ clock }) => {
    if (!ref.current || !active) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    ref.current.position.lerpVectors(vStart, vEnd, t);
  });

  if (!active) return null;

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.032, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function CabinetAssembly({
  activeHotspot,
  onSelectHotspot,
  exploded,
  mode,
  hotspotTitles,
  reducedMotion,
}: DimaCabinetSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const frontGlassRef = useRef<THREE.Group>(null);
  const inverterRef = useRef<THREE.Group>(null);
  const batteryRef = useRef<THREE.Group>(null);
  const switchRef = useRef<THREE.Group>(null);
  const subpanelRef = useRef<THREE.Group>(null);
  const iotRef = useRef<THREE.Group>(null);

  const isOutage = mode === 'outage' || mode === 'backup';
  const statusColor = isOutage ? '#78F0B0' : mode === 'restoration' ? '#F59E0B' : '#B6F36B';

  useFrame(({ clock }, delta) => {
    const step = reducedMotion ? 1 : Math.min(1, delta * 5.2);

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.28) * 0.1;
    }
    if (frontGlassRef.current) {
      const targetZ = exploded ? 0.72 : 0.27;
      frontGlassRef.current.position.z = THREE.MathUtils.lerp(
        frontGlassRef.current.position.z,
        targetZ,
        step
      );
    }
    if (inverterRef.current) {
      const targetZ = exploded ? 0.34 : 0.06;
      inverterRef.current.position.z = THREE.MathUtils.lerp(
        inverterRef.current.position.z,
        targetZ,
        step
      );
    }
    if (batteryRef.current) {
      const targetZ = exploded ? 0.24 : 0.05;
      batteryRef.current.position.z = THREE.MathUtils.lerp(
        batteryRef.current.position.z,
        targetZ,
        step
      );
    }
    if (switchRef.current) {
      const targetX = exploded ? -0.92 : -0.58;
      switchRef.current.position.x = THREE.MathUtils.lerp(
        switchRef.current.position.x,
        targetX,
        step
      );
    }
    if (subpanelRef.current) {
      const targetX = exploded ? -0.92 : -0.58;
      subpanelRef.current.position.x = THREE.MathUtils.lerp(
        subpanelRef.current.position.x,
        targetX,
        step
      );
    }
    if (iotRef.current) {
      const targetX = exploded ? 0.88 : 0.56;
      iotRef.current.position.x = THREE.MathUtils.lerp(iotRef.current.position.x, targetX, step);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.02, 0]}>
      {/* Wall Architectural Backplate & Mounting Rails */}
      <RoundedBox args={[1.66, 2.54, 0.06]} radius={0.04} position={[0, 0, -0.22]} receiveShadow>
        <meshStandardMaterial color="#07111F" metalness={0.8} roughness={0.32} />
      </RoundedBox>

      {/* Top & Bottom Armored Cable Conduits */}
      <mesh position={[-0.32, 1.38, -0.08]}>
        <cylinderGeometry args={[0.045, 0.045, 0.42, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[0.32, 1.38, -0.08]}>
        <cylinderGeometry args={[0.045, 0.045, 0.42, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[-0.36, -1.36, -0.08]}>
        <cylinderGeometry args={[0.05, 0.05, 0.36, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>

      {/* Main Sculpted Anodized Enclosure Chassis */}
      <RoundedBox
        args={[1.46, 2.3, 0.28]}
        radius={0.05}
        smoothness={4}
        position={[0, 0, -0.05]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#101820" metalness={0.68} roughness={0.34} />
      </RoundedBox>

      {/* Side Brushed Titanium Trim Rails */}
      <mesh position={[-0.74, 0, -0.02]}>
        <boxGeometry args={[0.035, 2.18, 0.22]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0.74, 0, -0.02]}>
        <boxGeometry args={[0.035, 2.18, 0.22]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* 01 · Hybrid Inverter Core (Upper Deck) */}
      <group ref={inverterRef} position={[0, 0.62, 0.06]}>
        <RoundedBox args={[1.18, 0.72, 0.24]} radius={0.03} castShadow>
          <meshStandardMaterial color="#162231" metalness={0.72} roughness={0.28} />
        </RoundedBox>

        {/* Top CNC Extruded Heatsink Fins */}
        {Array.from({ length: 13 }).map((_, idx) => (
          <mesh key={idx} position={[-0.51 + idx * 0.085, 0.43, 0]}>
            <boxGeometry args={[0.022, 0.16, 0.2]} />
            <meshStandardMaterial color="#475569" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}

        {/* Toroidal Inductor Coils visible inside inverter */}
        {[-0.3, 0, 0.3].map((x, idx) => (
          <mesh key={idx} position={[x, -0.06, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.085, 0.026, 14, 28]} />
            <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}

        {/* Illuminated OLED Status Bar */}
        <mesh position={[0, 0.19, 0.128]}>
          <boxGeometry args={[0.92, 0.045, 0.015]} />
          <meshBasicMaterial color={statusColor} />
        </mesh>
      </group>

      {/* 02 · Modular LiFePO4 Battery Stack (4 Precision Rack Blades) */}
      <group ref={batteryRef} position={[0, -0.44, 0.05]}>
        {[0.39, 0.13, -0.13, -0.39].map((yOffset, i) => (
          <group key={i} position={[0, yOffset, 0]}>
            <RoundedBox args={[1.18, 0.22, 0.26]} radius={0.02} castShadow>
              <meshStandardMaterial color="#111C28" metalness={0.62} roughness={0.34} />
            </RoundedBox>
            {/* Brushed handle trim */}
            <mesh position={[-0.36, 0, 0.135]}>
              <boxGeometry args={[0.26, 0.04, 0.02]} />
              <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
            </mesh>
            {/* Glowing LiFePO4 Cell Charge Bar */}
            <mesh position={[0.32, 0, 0.135]}>
              <boxGeometry args={[0.38, 0.028, 0.012]} />
              <meshBasicMaterial color={isOutage ? '#78F0B0' : '#B6F36B'} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 03 · <20 ms Static Transfer Switch Module (Left Upper Rail) */}
      <group ref={switchRef} position={[-0.58, 0.34, 0.16]}>
        <RoundedBox args={[0.24, 0.32, 0.12]} radius={0.02} castShadow>
          <meshStandardMaterial
            color="#1B2A3A"
            metalness={0.75}
            roughness={0.24}
            emissive={isOutage ? '#B6F36B' : '#000000'}
            emissiveIntensity={isOutage ? 0.45 : 0}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.068]}>
          <boxGeometry args={[0.14, 0.06, 0.015]} />
          <meshBasicMaterial color="#B6F36B" />
        </mesh>
      </group>

      {/* 04 · Vital-Circuits Subpanel & Surge Protection (Left Lower Rail) */}
      <group ref={subpanelRef} position={[-0.58, -0.78, 0.16]}>
        <RoundedBox args={[0.26, 0.38, 0.11]} radius={0.02} castShadow>
          <meshStandardMaterial color="#182534" metalness={0.65} roughness={0.35} />
        </RoundedBox>
        {[-0.07, 0, 0.07].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0.064]}>
            <boxGeometry args={[0.042, 0.18, 0.032]} />
            <meshStandardMaterial color={idx === 1 ? '#B6F36B' : '#94A3B8'} />
          </mesh>
        ))}
      </group>

      {/* 05 · IoT & WhatsApp Cellular Telemetry Module (Right Upper Rail) */}
      <group ref={iotRef} position={[0.56, 0.94, 0.16]}>
        <RoundedBox args={[0.22, 0.18, 0.11]} radius={0.02} castShadow>
          <meshStandardMaterial color="#182635" metalness={0.7} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0.06, 0.16, 0]}>
          <cylinderGeometry args={[0.014, 0.018, 0.22, 12]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.05, 0, 0.062]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color="#78F0B0" />
        </mesh>
      </group>

      {/* Front Architectural Visor Glass & Signature Vertical Light Pipe */}
      <group ref={frontGlassRef} position={[0, 0, 0.27]}>
        <RoundedBox args={[1.36, 2.18, 0.025]} radius={0.04}>
          <meshPhysicalMaterial
            color="#0B1624"
            metalness={0.35}
            roughness={0.18}
            transparent
            opacity={exploded ? 0.22 : 0.64}
          />
        </RoundedBox>
        {/* Vertical signature light bar */}
        <mesh position={[0, 0.08, 0.018]}>
          <boxGeometry args={[0.028, 1.56, 0.014]} />
          <meshBasicMaterial color={statusColor} />
        </mesh>
      </group>

      {/* Animated Electrical Energy Flow Particles */}
      <EnergyParticle
        start={[0, 0.62, 0.24]}
        end={[0, -0.44, 0.24]}
        color="#78F0B0"
        speed={mode === 'restoration' ? 0.95 : 0.55}
        offset={0.1}
        active={!reducedMotion && (mode === 'normal' || mode === 'restoration')}
      />
      <EnergyParticle
        start={[0, -0.44, 0.24]}
        end={[-0.58, 0.34, 0.24]}
        color="#B6F36B"
        speed={1.2}
        offset={0.45}
        active={!reducedMotion && (mode === 'outage' || mode === 'backup')}
      />
      <EnergyParticle
        start={[-0.58, 0.34, 0.24]}
        end={[-0.58, -0.78, 0.24]}
        color="#B6F36B"
        speed={1.15}
        offset={0.7}
        active={!reducedMotion}
      />

      {/* Always-Visible 3D Hotspot Anchors + Clickable Crisp Badges (01..05) */}
      {SCENE_HOTSPOTS.map((hs) => {
        const selected = activeHotspot === hs.id;
        const pos = exploded ? hs.explodedPos : hs.basePos;
        const pinHex = hs.accent === 'energy' ? '#B6F36B' : '#78F0B0';
        return (
          <group key={hs.id} position={pos}>
            <mesh>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshBasicMaterial color={pinHex} />
            </mesh>
            <Html center zIndexRange={[30, 0]}>
              <button
                type="button"
                onClick={() => onSelectHotspot(hs.id)}
                aria-label={hotspotTitles[hs.id] ?? hs.id}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold shadow-lg transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy cursor-pointer whitespace-nowrap ${
                  selected
                    ? 'scale-115 border-energy bg-energy text-navy'
                    : 'border-light/35 bg-navy/95 text-light hover:border-energy hover:scale-105'
                }`}
              >
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    selected ? 'bg-navy' : hs.accent === 'energy' ? 'bg-energy' : 'bg-mint'
                  }`}
                />
                <span>{hs.code}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function DimaCabinetScene(props: DimaCabinetSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [1.95, 0.32, 3.65], fov: 37 }}
      className="h-full w-full touch-pan-y"
    >
      <color attach="background" args={['#091423']} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#F5F7F4" castShadow />
      <pointLight position={[-2.6, 1.3, 2.6]} intensity={1.6} color="#B6F36B" />
      <pointLight position={[2.4, -1.6, 2.2]} intensity={1.1} color="#78F0B0" />
      <Float
        speed={props.reducedMotion ? 0 : 1.0}
        rotationIntensity={props.reducedMotion ? 0 : 0.05}
        floatIntensity={props.reducedMotion ? 0 : 0.08}
      >
        <CabinetAssembly {...props} />
      </Float>
      <ContactShadows
        position={[0, -1.48, 0]}
        opacity={0.55}
        scale={6}
        blur={2.2}
        far={3}
        color="#020617"
      />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={(Math.PI * 2) / 3}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 3.2}
      />
    </Canvas>
  );
}
