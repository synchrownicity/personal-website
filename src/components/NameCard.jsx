import { Outlines, Text } from "@react-three/drei";
import { useState } from "react";

export default function NameCard({ onClick }) {
    const [hovered, setHovered] = useState(false);

    return (
        <group
            position={[0.5, 0.07, 0.31]}
            rotation={[0, Math.PI / 4 * 3 + 0.4, 0]}
        >
            <mesh
                onClick={onClick}
                onPointerOver={() => {
                    setHovered(true);
                    document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                    setHovered(false);
                    document.body.style.cursor = "default";
                }}
                scale={hovered ? 1.03 : 1}
            >
                <boxGeometry args={[0.2, 0.01, 0.15]} />

                <meshStandardMaterial
                    color="#f5e6c8"
                    emissive="#c89b3c"
                    emissiveIntensity={hovered ? 0.8 : 0.25}
                    wireframe={false}
                />

                {hovered && (
                    <Outlines
                        thickness={0.08}
                        color="#ffd54a"
                        transparent
                        opacity={1}
                    />
                )}
            </mesh>

            {hovered && (
                <Text
                    position={[0, 0.12, 0]}
                    rotation={[-2, 0, Math.PI]}
                    fontSize={0.04}
                    color="#ffd000"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.003}
                    outlineColor="#000"
                >
                    Name Card
                </Text>
            )}
        </group>
    );
}