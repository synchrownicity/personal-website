import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import DeskScene from "./components/DeskScene";
import TechStack from "./components/TechStack";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

export default function App() {
  const [showNameCard, setShowNameCard] = useState(false);
  const [showTechStack, setShowTechStack] = useState(false);

  return (
    <div className = "app" style = {{ width: "100vw", height: "100vh", background: "#111" }}>
      <Canvas shadows camera = {{ position: [0, 1.4, 1.8], fov: 45 }} gl={{ toneMappingExposure: 1.6 }}>
        <hemisphereLight
            intensity={0.18}
            groundColor="#1a120c"
            color="#3a2a1a"
        />
        <DeskScene onNameCardClick = {() => setShowNameCard(true)} onTechStackClick = {() => setShowTechStack(true)} />
        <OrbitControls 
          enablePan = {false}
          maxPolarAngle={Math.PI / 2.1}
          />
        <color attach="background" args={["#111"]} />
      </Canvas>

      <AnimatePresence>
        {showNameCard && (
          <motion.div
            className="overlay"
            onClick={() => setShowNameCard(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="namecard-panel"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <motion.div
                className="large-namecard"
                initial={{ x: -120, rotate: -12, opacity: 0 }}
                animate={{ x: 0, rotate: -3, opacity: 1 }}
                exit={{ x: -120, rotate: -12, opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h2>Jaye Lin</h2>
                <p>Data Science & Analytics</p>
                <p>Computer Science</p>
              </motion.div>

              <motion.div
                className="namecard-info"
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 80, opacity: 0 }}
                transition={{ delay: 0.12, duration: 0.35, ease: "easeOut" }}
              >
                <h1>Hello, I’m Jaye!</h1>
                <p>
                  I’m interested in data science, software engineering, machine
                  learning, and building thoughtful user-focused products.
                </p>
                <p>
                  Currently exploring interactive web experiences, AI, and data
                  systems.
                </p>
                <button onClick={() => setShowNameCard(false)}>Close</button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {showTechStack && (
          <motion.div
            className="overlay"
            onClick={() => setShowTechStack(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="techstack-panel"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >

            <div className="techstack-model">
              <Canvas camera={{ position: [0, 0.6, 2.5], fov: 45 }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[2, 2, 2]} intensity={3} />

                <TechStack
                  position={[0, -0.3, -1.8]}
                  scale={1.25}
                  rotation={[-0.1, -(Math.PI / 3 * 4), 0]}
                  interactive={false}
                  showLabel={false}
                />

                <OrbitControls enablePan={false} />
              </Canvas>
            </div>

              <div className="techstack-info">
                <h1>Tech Stack</h1>
                <p>
                  I work with Python, R, JavaScript, React, SQL, machine learning,
                  databases, and interactive web development.
                </p>
                <p>
                  I enjoy building full-stack, data-driven applications with thoughtful
                  user experiences.
                </p>
                <button onClick={() => setShowTechStack(false)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
