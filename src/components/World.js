'use client';

import { useMemo, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';

function latLngToVector3(lat, lng, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = (radius * Math.sin(phi) * Math.sin(theta));
    const y = (radius * Math.cos(phi));
    return new THREE.Vector3(x, y, z);
}

function MoodPoint({ data, radius }) {
    const position = useMemo(() => latLngToVector3(data.lat, data.lng, radius), [data.lat, data.lng, radius]);

    // Color mapping for categories
    let color = '#ffffff';
    if (data.category === 'HAPPY') color = '#00ff44';   // Green
    else if (data.category === 'WORRIED') color = '#a020f0'; // Purple
    else if (data.category === 'ANGRY') color = '#ff0000';   // Red
    else {
        // Fallback to score
        color = data.score > 0 ? '#00ff44' : data.score < 0 ? '#ff0000' : '#00ccff';
    }

    return (
        <mesh position={position}>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshBasicMaterial color={color} toneMapped={false} />
            <pointLight color={color} distance={0.5} decay={2} intensity={2} />
        </mesh>
    );
}

function Earth() {
    const [colorMap] = useLoader(TextureLoader, [
        '/earth_daymap.jpg'
    ]);

    return (
        <group>
            {/* Core Earth Mesh */}
            <mesh>
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    map={colorMap}
                    roughness={0.8}
                    metalness={0.0}
                />
            </mesh>

            {/* Atmosphere/Glow Mesh */}
            <mesh scale={[1.02, 1.02, 1.02]}>
                <sphereGeometry args={[1, 64, 64]} />
                <meshBasicMaterial
                    color="#1a3b70"
                    transparent
                    opacity={0.2}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </group>
    );
}

export default function World({ moods = [] }) {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Canvas
                camera={{ position: [0, 0, 2.5], fov: 45 }}
                gl={{ antialias: false, toneMapping: THREE.ReinhardToneMapping }}
            >
                <color attach="background" args={['#000']} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} />

                <Suspense fallback={null}>
                    <Earth />
                </Suspense>

                {moods.map((mood) => (
                    <MoodPoint key={mood.id} data={mood} radius={1.0} />
                ))}

                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minDistance={1.5}
                    maxDistance={4}
                    autoRotate={false}
                    rotateSpeed={0.8}
                    dampingFactor={0.05}
                    enableDamping={true}
                />

                {/* Deep Space Stars */}
                <Stars radius={300} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

                <Environment preset="city" />

                {/* Post-processing specifically for Bloom */}
                <EffectComposer disableNormalPass>
                    <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} radius={0.5} />
                </EffectComposer>
            </Canvas>
        </div>
    );
}
