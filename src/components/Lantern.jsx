import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Lantern() {
  const lightRef = useRef();
  const spotRef = useRef();
  const targetRef = useRef();

  const { scene } = useGLTF("/models/desk_lamp.glb");

  useEffect(() => {
    if (spotRef.current && targetRef.current) {
      spotRef.current.target = targetRef.current;
    }
  }, []);

  useFrame(({ clock }) => {
    const flicker =
      1 + Math.sin(clock.elapsedTime * 6) * 0.08 + Math.random() * 0.03;

    if (lightRef.current) lightRef.current.intensity = 60 * flicker;
    if (spotRef.current) spotRef.current.intensity = 140 * flicker;
  });

  return (
    <group position={[-1.1, 0.08, -0.4]}>
      <primitive
        object={scene}
        scale={0.45}
        rotation={[0, -Math.PI / 4 * 3 - Math.PI, 0]}
      />

      <object3D ref={targetRef} position={[0.9, 0.05, 0.35]} />


        <spotLight
        ref={spotRef}
        position={[0.06, 0.72, 0]}
        intensity={5}
        distance={1}
        angle={Math.PI / 2}
        penumbra={1}
        decay={0.5}
        color="#ffb866"
        castShadow
        shadow-bias={-0.0001}
        />

        <pointLight
        position={[0.55, 0.5, 1.1]}
        intensity={1.5}
        distance={1}
        decay={0.5}
        color="#ffcc88"
        />
    </group>
  );
}