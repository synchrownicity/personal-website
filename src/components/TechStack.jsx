import { useState, useMemo } from "react";
import { useGLTF, Text, Outlines } from "@react-three/drei";

export default function TechStack({
  onClick,
  position = [-0.8, 0.27, 0.2],
  scale = 0.35,
  rotation = [0, Math.PI / 2 + 0.7, 0],
  interactive = true,
  showLabel = true,
}) {
  const [hovered, setHovered] = useState(false);
  const { scene } = useGLTF("/models/techstack.glb");
    const clonedScene = useMemo(() => scene.clone(), [scene]);
  
    scene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;

      if (child.material) {
        child.material.emissive?.set("#6b4a00");
        child.material.emissiveIntensity = hovered ? 0.18 : 0;
      }
    }
  });

  return (
    <group
    position={position}
    scale={hovered && interactive ? scale * 1.06 : scale}
    onClick={interactive ? onClick : undefined}
    onPointerOver={(e) => {
        if (!interactive) return;
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
    }}
    onPointerOut={(e) => {
        if (!interactive) return;
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "default";
    }}
    >
      <primitive object={clonedScene} rotation={rotation} />

      {hovered && showLabel && (
        <>
          <Outlines thickness={0.05} color="#ffd54a" />

          <Text
            position={[0, 1, -0.1]}
            rotation={[-1, 0, 0]}
            fontSize={0.18}
            color="#ffd000"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000"
          >
            Tech Stack
          </Text>
        </>
      )}
    </group>
  );
}

useGLTF.preload("/models/techstack.glb");