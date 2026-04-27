import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

function Model({ url }) {
  const { scene } = useGLTF(url, true);
  return <primitive object={scene} scale={1.5} />;
}

export default function Viewer({ url }) {
  return (
    <Canvas style={{ height: "400px" }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} />
      <Model url={url} />
      <OrbitControls />
    </Canvas>
  );
}