import Lantern from "./Lantern";
import NameCard from "./NameCard";
import TechStack from "./TechStack";
import { useGLTF } from "@react-three/drei";

export default function DeskScene({ onTechStackClick, onNameCardClick }) {
    
    const { scene } = useGLTF("/models/antique_office_desk.glb");

    scene.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }

        if (child.material) {
            child.material.roughness = 0.85;
            child.material.metalness = 0;
        }
    });

    return (
        <>
            {/* Desk */}
            <primitive 
                object = {scene}
                scale = {0.75}
                position = {[0, -1.5, 0]}
                rotation = {[0, -Math.PI / 2, 0]}
                castShadow
                receiveShadow
            />

            <Lantern />
            <NameCard onClick = {onNameCardClick} />
            <TechStack onClick = {onTechStackClick} />
        </>
    );
}

useGLTF.preload("/models/antique_office_desk.glb");