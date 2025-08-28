import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Decal, useTexture } from '@react-three/drei';
import { modelData } from '../assets/modelData.js'; // <-- Import the embedded model data

// A simple loader component
function Loader() {
  return null;
}

// The 3D model component
function TshirtModel({ designUrl, color }) {
  // This now loads the model from the imported data string, which cannot fail
  const { nodes, materials } = useGLTF(modelData);
  
  const designTexture = useTexture(designUrl);

  // Clone the material to avoid modifying the original
  const shirtMaterial = materials.lambert1.clone();
  shirtMaterial.color.set(color);

  return (
    <mesh
      castShadow
      receiveShadow
      // This geometry name is correct for the embedded model
      geometry={nodes.T_Shirt_male.geometry}
      material={shirtMaterial}
      dispose={null}
    >
      <Decal
        position={[0, 0.04, 0.15]} // Position of the design on the shirt
        rotation={[0, 0, 0]}
        scale={0.15} // Size of the design
        map={designTexture}
      />
    </mesh>
  );
}

// The main viewer component with proper lighting and camera
export const Tshirt3DViewer = ({ designUrl, color }) => {
  return (
    <Canvas 
        shadows 
        camera={{ position: [0, 0.1, 0.8], fov: 35 }}
    >
      <ambientLight intensity={1.5} /> 
      <directionalLight 
        position={[5, 5, 5]} 
        intensity={2.5} 
        castShadow 
      />
      
      <Suspense fallback={<Loader />}>
        <TshirtModel designUrl={designUrl} color={color} />
      </Suspense>
      
      <OrbitControls 
        enableZoom={true} 
        minDistance={0.4} 
        maxDistance={1.5}
        enablePan={false}
      />
    </Canvas>
  );
};