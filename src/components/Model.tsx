import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useMemo, useRef, Suspense } from "react";
import { Group, TextureLoader, SRGBColorSpace, MathUtils } from "three";
import fragmentShader from "./record.frag";
function Label({ src }: { src: string }) {
  const texture = useLoader(TextureLoader, src);
  texture.colorSpace = SRGBColorSpace;
  return (
    <mesh position-z={0.066}>
      <ringGeometry args={[0.07, 0.39, 96]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}
function Object3D({
  src,
  playing,
  kind,
}: {
  src: string;
  playing: boolean;
  kind: string;
}) {
  const rig = useRef<Group>(null),
    spin = useRef<Group>(null);
  const uniforms = useMemo(() => ({ phase: { value: 0 } }), []);
  useFrame(({ pointer, clock }, dt) => {
    const t = clock.elapsedTime;
    const a = rig.current!,
      b = spin.current!;
    a.rotation.y = MathUtils.damp(
      a.rotation.y,
      pointer.x * 0.55 + 0.15 * Math.sin(t),
      6,
      dt,
    );
    a.rotation.x = MathUtils.damp(a.rotation.x, 0.18 - pointer.y * 0.55, 6, dt);
    if (playing) b.rotation.z -= Math.min(dt, 0.05) * 0.95;
    uniforms.phase.value = -b.rotation.z + a.rotation.y * 6;
  });
  return (
    <group ref={rig}>
      {kind === "key" ? (
        <group rotation-z={-0.72}>
          <mesh position-y={0.55}>
            <torusGeometry args={[0.36, 0.105, 24, 72]} />
            <meshStandardMaterial
              color="#ffd684"
              metalness={0.55}
              roughness={0.21}
            />
          </mesh>
          {[
            [0, -0.35, 0.14, 1.13],
            [0.15, -0.82, 0.38, 0.16],
            [0.1, -0.52, 0.26, 0.13],
          ].map(([x, y, w, h], i) => (
            <mesh key={i} position={[x, y, 0]}>
              <boxGeometry args={[w, h, 0.17]} />
              <meshStandardMaterial color="#ffd684" metalness={0.45} />
            </mesh>
          ))}
        </group>
      ) : (
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[1, 1, 0.09, 128]} />
          <meshStandardMaterial color="#45424b" metalness={0.7} />
        </mesh>
      )}
      <group ref={spin} visible={kind !== "key"}>
        <mesh position-z={0.05}>
          <ringGeometry args={[0.06, 1, 160]} />
          <shaderMaterial
            uniforms={uniforms}
            vertexShader="varying vec2 disc;void main(){disc=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
            fragmentShader={fragmentShader}
          />
        </mesh>
        <mesh position-z={0.06}>
          <ringGeometry args={[0.36, 0.4, 96]} />
          <meshBasicMaterial color="#ffdf99" />
        </mesh>
        {kind !== "key" && (
          <Suspense fallback={null}>
            <Label src={src} />
          </Suspense>
        )}
      </group>
    </group>
  );
}
export default function Model({ src = "", playing = false, kind = "record" }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 3.3], fov: 37 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[2, 4, 4]} intensity={3} />
      <pointLight color="#a7e6ff" position={[-2, 1, 2]} intensity={15} />
      <Object3D src={src} playing={playing} kind={kind} />
    </Canvas>
  );
}
