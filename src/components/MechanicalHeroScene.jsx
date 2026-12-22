import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Sparkles } from '@react-three/drei';
import { ACESFilmicToneMapping, ExtrudeGeometry, MathUtils, Path, Shape } from 'three';
import { useReducedMotion } from 'motion/react';
import {
  getMechanicalSceneProgress,
  mechanicalSceneScrollEvent,
} from '../animation/scrollEvents';

function canCreateWebGLContext() {
  if (typeof document === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

function createGearGeometry(teeth) {
  const shape = new Shape();
  const stepsPerTooth = 10;
  const radii = [0.84, 0.86, 0.91, 0.97, 1, 1, 1, 0.97, 0.91, 0.86];
  const pointCount = teeth * stepsPerTooth;

  for (let index = 0; index < pointCount; index += 1) {
    const angle = (index / pointCount) * Math.PI * 2;
    const radius = radii[index % stepsPerTooth];
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const bore = new Path();
  bore.absarc(0, 0, 0.23, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  return new ExtrudeGeometry(shape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    curveSegments: 2,
  });
}

function Gear({ teeth, radius, position, speed, reducedMotion, scrollProgress, color = '#6f6250' }) {
  const rotationRef = useRef(null);
  const geometry = useMemo(() => createGearGeometry(teeth), [teeth]);
  const boltPositions = Array.from({ length: 10 }, (_, index) => {
    const angle = (index / 10) * Math.PI * 2;
    return [Math.cos(angle) * 0.74, Math.sin(angle) * 0.74, 0.235];
  });

  useFrame((_, delta) => {
    if (!reducedMotion && rotationRef.current) {
      const scrollBoost = 1 + scrollProgress.current * 0.12;
      rotationRef.current.rotation.z += Math.min(delta, 0.05) * speed * scrollBoost;
    }
  });

  return (
    <group ref={rotationRef} position={position} scale={radius}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.26}
          envMapIntensity={1.35}
        />
      </mesh>

      <mesh position={[0, 0, 0.235]} castShadow>
        <torusGeometry args={[0.79, 0.028, 8, 56]} />
        <meshStandardMaterial color="#b18b50" metalness={0.96} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.235]} castShadow>
        <torusGeometry args={[0.59, 0.022, 8, 48]} />
        <meshStandardMaterial color="#8f744c" metalness={0.92} roughness={0.27} />
      </mesh>

      {Array.from({ length: 8 }, (_, index) => (
        <mesh
          key={`spoke-${index}`}
          position={[0, 0.45, 0.235]}
          rotation={[0, 0, (index / 8) * Math.PI * 2]}
          castShadow
        >
          <boxGeometry args={[0.105, 0.42, 0.095]} />
          <meshStandardMaterial color="#554b3d" metalness={0.92} roughness={0.3} />
        </mesh>
      ))}

      <mesh position={[0, 0, 0.27]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.12, 32]} />
        <meshStandardMaterial color="#b18b50" metalness={0.94} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.35]} castShadow>
        <torusGeometry args={[0.27, 0.028, 8, 32]} />
        <meshStandardMaterial color="#e1bd77" metalness={0.96} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.1, 24]} />
        <meshStandardMaterial color="#3a342b" metalness={0.86} roughness={0.34} />
      </mesh>

      <mesh position={[0, 0, -0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.42, 24]} />
        <meshStandardMaterial color="#34302a" metalness={0.9} roughness={0.3} />
      </mesh>

      {boltPositions.map((boltPosition, index) => (
        <mesh
          key={`bolt-${index}`}
          position={boltPosition}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.045, 0.045, 0.045, 8]} />
          <meshStandardMaterial color="#d2b477" metalness={0.92} roughness={0.22} />
        </mesh>
      ))}
    </group>
  );
}

function Beam({ position, size, rotation = [0, 0, 0], color = '#272521' }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.78} roughness={0.48} />
    </mesh>
  );
}

function CircularFrame({ position, radius, depth = -3.8, color = '#805f35' }) {
  return (
    <group position={[position[0], position[1], depth]} rotation={[0, 0, position[2] || 0]}>
      <mesh castShadow>
        <torusGeometry args={[radius, 0.055, 8, 72]} />
        <meshStandardMaterial color={color} metalness={0.94} roughness={0.24} />
      </mesh>
      <mesh>
        <torusGeometry args={[radius - 0.16, 0.018, 6, 72]} />
        <meshStandardMaterial color="#c19a5c" metalness={0.96} roughness={0.2} />
      </mesh>
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        return (
          <mesh
            key={`frame-bolt-${index}`}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0.06]}
            castShadow
          >
            <sphereGeometry args={[0.055, 10, 8]} />
            <meshStandardMaterial color="#d3ae70" metalness={0.94} roughness={0.22} />
          </mesh>
        );
      })}
    </group>
  );
}

function RotatingShaft({ position, radius = 0.13, length = 2.2, reducedMotion }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    if (!reducedMotion && ref.current) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.24;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, length, 20]} />
        <meshStandardMaterial color="#898070" metalness={0.94} roughness={0.2} />
      </mesh>
      {[-length / 2 + 0.16, length / 2 - 0.16].map((y) => (
        <mesh key={`shaft-collar-${y}`} position={[0, y, 0]} castShadow>
          <cylinderGeometry args={[radius * 1.75, radius * 1.75, 0.12, 20]} />
          <meshStandardMaterial color="#b68e4d" metalness={0.96} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function CameraDrift({ reducedMotion, scrollProgress }) {
  const camera = useThree((state) => state.camera);
  const elapsedRef = useRef(0);
  const cameraPath = [
    { at: 0, x: 0, y: 0.15, z: 16, targetX: 0, targetY: 0.12, fov: 39, yaw: 0, roll: 0 },
    { at: 0.17, x: 0.68, y: 0.48, z: 15.6, targetX: 0.2, targetY: 0.2, fov: 39.5, yaw: 0.018, roll: 0.012 },
    { at: 0.34, x: -0.45, y: 0.18, z: 15.3, targetX: -0.1, targetY: 0.05, fov: 40, yaw: -0.018, roll: -0.009 },
    { at: 0.52, x: 0.9, y: -0.28, z: 15, targetX: 0.3, targetY: -0.04, fov: 38.5, yaw: 0.02, roll: 0.012 },
    { at: 0.7, x: -0.4, y: 0.38, z: 15.4, targetX: 0, targetY: 0.15, fov: 39.5, yaw: -0.016, roll: -0.01 },
    { at: 1, x: 0.35, y: 0, z: 14.9, targetX: 0.2, targetY: 0, fov: 38.5, yaw: 0, roll: 0 },
  ];

  useFrame((_, delta) => {
    if (reducedMotion) return;
    elapsedRef.current += delta;
    const time = elapsedRef.current;
    const progress = MathUtils.clamp(scrollProgress.current, 0, 1);
    const frameDelta = Math.min(delta, 0.05);
    const driftX = Math.sin(time * 0.12) * 0.06;
    const driftY = Math.sin(time * 0.09) * 0.045;
    let segment = 0;
    while (segment < cameraPath.length - 2 && progress > cameraPath[segment + 1].at) {
      segment += 1;
    }

    const from = cameraPath[segment];
    const to = cameraPath[segment + 1];
    const amount = MathUtils.smoothstep(progress, from.at, to.at);
    const pose = (key) => MathUtils.lerp(from[key], to[key], amount);

    camera.position.x = MathUtils.damp(camera.position.x, pose('x') + driftX, 2.4, frameDelta);
    camera.position.y = MathUtils.damp(camera.position.y, pose('y') + driftY, 2.4, frameDelta);
    camera.position.z = MathUtils.damp(camera.position.z, pose('z'), 2.4, frameDelta);
    const fov = MathUtils.damp(camera.fov, pose('fov'), 2.4, frameDelta);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(pose('targetX'), pose('targetY'), -1.2);
    camera.rotation.y += pose('yaw');
    camera.rotation.z += pose('roll');
  });

  return null;
}

function MovingLight({ reducedMotion, scrollProgress }) {
  const lightRef = useRef(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (reducedMotion || !lightRef.current) return;
    elapsedRef.current += Math.min(delta, 0.05);
    const time = elapsedRef.current;
    const progress = scrollProgress.current;
    lightRef.current.position.set(
      6.5 + Math.sin(time * 0.22) * 2.1 + (progress - 0.5) * 5.5,
      1.6 + Math.cos(time * 0.31) * 1.6 + Math.sin(progress * Math.PI) * 0.5,
      3 + Math.sin(time * 0.18) * 0.8
    );
    lightRef.current.intensity = 18 + Math.sin(progress * Math.PI) * 7;
  });

  return (
    <pointLight
      ref={lightRef}
      position={[6.5, 1.6, 3]}
      intensity={18}
      distance={8}
      color="#ffd18a"
    />
  );
}

function MechanicalComposition({ reducedMotion, scrollProgress, isMobile }) {
  const compact = useThree((state) => state.viewport.width < 11);

  return (
    <>
      <CameraDrift reducedMotion={reducedMotion} scrollProgress={scrollProgress} />
      <group position={compact ? [-1.3, 0, 0] : [0, 0, 0]} scale={compact ? 0.76 : 1}>
        <group position={[0, 0, -2.5]}>
          <Beam position={[0, 3.85, 0]} size={[18, 0.22, 0.38]} />
          <Beam position={[0, -3.55, 0]} size={[18, 0.3, 0.65]} color="#342d23" />
          <Beam position={[-7.5, 0.15, 0]} size={[0.24, 7.6, 0.42]} />
          <Beam position={[7.5, 0.15, 0]} size={[0.24, 7.6, 0.42]} />

          <mesh position={[0, -3.32, 0.2]} receiveShadow>
            <boxGeometry args={[18, 0.08, 0.8]} />
            <meshStandardMaterial color="#171614" metalness={0.85} roughness={0.55} />
          </mesh>

          {[-6.3, -3.7, 6.3].map((x) => (
            <group key={`strut-${x}`} position={[x, 0, -0.1]}>
              <Beam position={[0, 0, 0]} size={[0.1, 5.7, 0.12]} color="#76603f" />
              {[-2.65, 2.65].map((y) => (
                <mesh key={`rivet-${y}`} position={[0.08, y, 0.12]} castShadow>
                  <sphereGeometry args={[0.075, 12, 8]} />
                  <meshStandardMaterial color="#c09a5e" metalness={0.92} roughness={0.24} />
                </mesh>
              ))}
            </group>
          ))}

          <Beam position={[-1.2, 1.05, -0.8]} size={[3.5, 0.16, 0.18]} rotation={[0, 0, -0.48]} color="#544a39" />
          <Beam position={[0.2, -0.9, -0.8]} size={[3.2, 0.16, 0.18]} rotation={[0, 0, 0.52]} color="#544a39" />
        </group>

        <CircularFrame position={[-0.8, 0.55]} radius={3.1} depth={-4.15} color="#554630" />
        <CircularFrame position={[-4.7, 1.8]} radius={1.35} depth={-3.55} color="#79603c" />
        <CircularFrame position={[9.9, -0.8]} radius={1.15} depth={-3.3} color="#927143" />

        <Gear
          teeth={20}
          radius={2.45}
          position={[7.25, 1.12, -0.8]}
          speed={0.09}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          color="#9b815b"
        />
        <Gear
          teeth={12}
          radius={1.48}
          position={[4.43, -1.48, -0.8]}
          speed={-0.15}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          color="#777267"
        />
        <Gear
          teeth={10}
          radius={1.23}
          position={[8.48, 4.58, -0.8]}
          speed={-0.18}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          color="#8f744c"
        />
        <Gear
          teeth={8}
          radius={0.98}
          position={[2.95, -3.45, -0.8]}
          speed={0.225}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          color="#8d7960"
        />
        <Gear
          teeth={6}
          radius={0.74}
          position={[1.45, -4.29, -0.8]}
          speed={-0.3}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          color="#665a48"
        />
        <Gear
          teeth={9}
          radius={1.1}
          position={[10.05, -0.75, -0.8]}
          speed={-0.2}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          color="#655b4c"
        />

        <Beam
          position={[8.8, -1.9, -1.2]}
          size={[0.16, 2.4, 0.18]}
          rotation={[0, 0, -0.3]}
          color="#9b7541"
        />
        <Beam
          position={[5.2, 2.8, -2.2]}
          size={[0.12, 2.1, 0.14]}
          rotation={[0, 0, 0.6]}
          color="#947144"
        />

        <RotatingShaft
          position={[6.5, 1.55, -0.8]}
          radius={0.11}
          length={3.8}
          reducedMotion={reducedMotion}
        />
        <RotatingShaft
          position={[3.8, -0.2, -1.65]}
          radius={0.085}
          length={2.2}
          reducedMotion={reducedMotion}
        />
      </group>

      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 14 : 34}
          scale={[15, 8, 3]}
          position={[0, 0, 0.5]}
          size={1.6}
          speed={0.18}
          opacity={0.32}
          color="#d8b879"
        />
      )}

      <ContactShadows
        position={[0, -3.45, 0.4]}
        opacity={isMobile ? 0.22 : 0.36}
        scale={16}
        blur={2.5}
        far={5}
        resolution={isMobile ? 96 : 192}
        frames={1}
        color="#080706"
      />
    </>
  );
}

export default function MechanicalHeroScene() {
  const reducedMotion = useReducedMotion();
  const [webglAvailable] = useState(canCreateWebGLContext);
  const [isMobile, setIsMobile] = useState(false);
  const scrollProgress = useRef(getMechanicalSceneProgress());

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);

    scrollProgress.current = getMechanicalSceneProgress();
    const handleScrollProgress = (event) => {
      scrollProgress.current = MathUtils.clamp(event.detail, 0, 1);
    };

    window.addEventListener(mechanicalSceneScrollEvent, handleScrollProgress);
    return () => {
      mediaQuery.removeEventListener('change', updateViewport);
      window.removeEventListener(mechanicalSceneScrollEvent, handleScrollProgress);
    };
  }, []);

  if (reducedMotion || !webglAvailable) {
    return <div className="mechanical-hero-scene-fallback" />;
  }

  return (
    <Canvas
      className="mechanical-hero-canvas"
      aria-hidden="true"
      dpr={isMobile ? 1 : [1, 1.35]}
      camera={{ position: [0, 0, 16], fov: 39, near: 0.1, far: 60 }}
      shadows={isMobile ? false : 'percentage'}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      fallback={<div className="mechanical-hero-scene-fallback" />}
    >
      <hemisphereLight skyColor="#ded0b5" groundColor="#1c1c22" intensity={1.25} />
      <ambientLight intensity={0.65} color="#c3b79f" />
      <directionalLight
        position={[-4, 7, 8]}
        intensity={3.1}
        color="#f4d59a"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.00015}
      />
      <pointLight position={[8, 2, 4]} intensity={100} distance={15} color="#d99c4f" />
      <pointLight position={[-5, -1, 2]} intensity={32} distance={12} color="#71859a" />
      <MovingLight reducedMotion={reducedMotion} scrollProgress={scrollProgress} />
      <fog attach="fog" args={['#100f0d', 13, 30]} />
      <MechanicalComposition
        reducedMotion={reducedMotion}
        scrollProgress={scrollProgress}
        isMobile={isMobile}
      />
    </Canvas>
  );
}
