import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { generateHelix, type Point3D } from "@/scenes/helix";
import {
  chooseQualityTier,
  stepDownTier,
  TIER_SETTINGS,
  type ActiveQualityTier,
} from "@/scenes/quality";
import { useSceneStore } from "@/stores/sceneStore";

const COLOR_LIME = new THREE.Color("#B7F34A");
const COLOR_VIOLET = new THREE.Color("#8057FF");
const UP_AXIS = new THREE.Vector3(0, 1, 0);

const TUBE_SEGMENTS: Record<ActiveQualityTier, { tubular: number; radial: number }> = {
  high: { tubular: 160, radial: 10 },
  medium: { tubular: 112, radial: 8 },
  low: { tubular: 72, radial: 6 },
};

const PARTICLE_COUNTS: Record<ActiveQualityTier, number> = {
  high: 750,
  medium: 420,
  low: 220,
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Builds a smooth THREE.TubeGeometry along a CatmullRomCurve3 through the strand
 * points, with vertex colors blending from lime at the top to violet at the bottom.
 */
function buildColoredTube(
  points: Point3D[],
  height: number,
  tubularSegments: number,
  radialSegments: number,
): THREE.TubeGeometry {
  const vectors = points.map((p) => new THREE.Vector3(p.x, p.y, p.z));
  const curve = new THREE.CatmullRomCurve3(vectors);
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, 0.085, radialSegments, false);

  const posAttr = geometry.getAttribute("position");
  const colors = new Float32Array(posAttr.count * 3);
  const tempColor = new THREE.Color();
  const halfHeight = height / 2;

  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    // 0 at bottom (violet) -> 1 at top (lime)
    const t = THREE.MathUtils.clamp((y + halfHeight) / height, 0, 1);
    tempColor.copy(COLOR_VIOLET).lerp(COLOR_LIME, t);
    colors[i * 3] = tempColor.r;
    colors[i * 3 + 1] = tempColor.g;
    colors[i * 3 + 2] = tempColor.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

/** Subtle ambient dust field rendered as a single draw call; dimmer toward the back. */
function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const temp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const rx = seededRandom(i * 3 + 1);
      const ry = seededRandom(i * 3 + 2);
      const rz = seededRandom(i * 3 + 3);

      const x = (rx - 0.5) * 24;
      const y = (ry - 0.5) * 16;
      const z = (rz - 0.5) * 18 - 4;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Dim particles farther behind the helix so the foreground stays crisp.
      const depthFade = THREE.MathUtils.clamp((z + 13) / 18, 0.2, 1);
      temp.copy(i % 3 === 0 ? COLOR_VIOLET : COLOR_LIME).multiplyScalar(depthFade * 0.85);
      colors[i * 3] = temp.r;
      colors[i * 3 + 1] = temp.g;
      colors[i * 3 + 2] = temp.b;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geom;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.012;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

/**
 * Glossy procedural DNA double helix:
 * - Two smooth TubeGeometry backbones (vertex-colored lime top -> violet bottom)
 * - Instanced capsule half-rungs meeting at the midpoint, alternating A-T / G-C pairs
 */
function DnaHelix({ tier, isNarrow }: { tier: ActiveQualityTier; isNarrow: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const halfARef = useRef<THREE.InstancedMesh>(null);
  const halfBRef = useRef<THREE.InstancedMesh>(null);

  const steps = Math.max(24, Math.round(TIER_SETTINGS[tier].helixSteps * 0.55));
  const { tubular, radial } = TUBE_SEGMENTS[tier];
  const height = 8.4;

  const helix = useMemo(
    () => generateHelix({ turns: 2.5, radius: 1.15, height, steps }),
    [steps],
  );

  const tubeA = useMemo(
    () => buildColoredTube(helix.strandA, height, tubular, radial),
    [helix.strandA, tubular, radial],
  );
  const tubeB = useMemo(
    () => buildColoredTube(helix.strandB, height, tubular, radial),
    [helix.strandB, tubular, radial],
  );

  // Unit capsule centered at origin, scaled per rung to span half the diameter.
  const capsuleGeometry = useMemo(() => new THREE.CapsuleGeometry(0.042, 0.92, 4, 8), []);

  const backboneMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.35,
        metalness: 0.15,
        emissive: "#231a42",
        emissiveIntensity: 0.45,
      }),
    [],
  );

  const rungMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.35,
        metalness: 0.12,
        emissive: "#1a2010",
        emissiveIntensity: 0.35,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      tubeA.dispose();
      tubeB.dispose();
    };
  }, [tubeA, tubeB]);

  useEffect(() => {
    return () => {
      capsuleGeometry.dispose();
      backboneMaterial.dispose();
      rungMaterial.dispose();
    };
  }, [capsuleGeometry, backboneMaterial, rungMaterial]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const vecA = new THREE.Vector3();
    const vecB = new THREE.Vector3();
    const midpoint = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const quat = new THREE.Quaternion();

    helix.rungs.forEach((rung, i) => {
      vecA.set(rung.a.x, rung.a.y, rung.a.z);
      vecB.set(rung.b.x, rung.b.y, rung.b.z);
      midpoint.addVectors(vecA, vecB).multiplyScalar(0.5);
      dir.subVectors(vecB, vecA);
      const halfLen = dir.length() * 0.48;
      dir.normalize();
      quat.setFromUnitVectors(UP_AXIS, dir);

      // Half A: strand A -> midpoint
      dummy.position.addVectors(vecA, midpoint).multiplyScalar(0.5);
      dummy.quaternion.copy(quat);
      dummy.scale.set(1, halfLen, 1);
      dummy.updateMatrix();
      halfARef.current?.setMatrixAt(i, dummy.matrix);

      // Half B: midpoint -> strand B
      dummy.position.addVectors(midpoint, vecB).multiplyScalar(0.5);
      dummy.quaternion.copy(quat);
      dummy.scale.set(1, halfLen, 1);
      dummy.updateMatrix();
      halfBRef.current?.setMatrixAt(i, dummy.matrix);

      // Alternate lime/violet halves across consecutive base-pair rungs.
      const even = i % 2 === 0;
      halfARef.current?.setColorAt(i, even ? COLOR_LIME : COLOR_VIOLET);
      halfBRef.current?.setColorAt(i, even ? COLOR_VIOLET : COLOR_LIME);
    });

    if (halfARef.current) {
      halfARef.current.instanceMatrix.needsUpdate = true;
      if (halfARef.current.instanceColor) halfARef.current.instanceColor.needsUpdate = true;
    }
    if (halfBRef.current) {
      halfBRef.current.instanceMatrix.needsUpdate = true;
      if (halfBRef.current.instanceColor) halfBRef.current.instanceColor.needsUpdate = true;
    }
  }, [helix]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.16;
  });

  const positionX = isNarrow ? 0 : 2.85;
  const scale = isNarrow ? 0.78 : 1;

  return (
    <group
      ref={groupRef}
      position={[positionX, 0, -1.2]}
      rotation={[0.14, 0, -0.34]}
      scale={scale}
    >
      <mesh geometry={tubeA} material={backboneMaterial} />
      <mesh geometry={tubeB} material={backboneMaterial} />
      <instancedMesh
        ref={halfARef}
        args={[capsuleGeometry, rungMaterial, steps]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={halfBRef}
        args={[capsuleGeometry, rungMaterial, steps]}
        frustumCulled={false}
      />
    </group>
  );
}

function SceneController({
  onFirstFrame,
  onMeasuredFps,
  isNarrow,
}: {
  onFirstFrame: () => void;
  onMeasuredFps: (fps: number) => void;
  isNarrow: boolean;
}) {
  const hasRenderedFirstRef = useRef(false);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const finePointerRef = useRef(false);
  const cameraRef = useRef<THREE.Camera | null>(null);
  const diveTweenRef = useRef<gsap.core.Tween | null>(null);
  const isDivingRef = useRef(false);

  const frameCountRef = useRef(0);
  const elapsedRef = useRef(0);
  const hasSteppedRef = useRef(false);

  useEffect(() => {
    finePointerRef.current = window.matchMedia?.("(pointer: fine)").matches ?? false;
    if (!finePointerRef.current) return;

    function handleMove(event: PointerEvent) {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = nx * 0.5;
      pointerTarget.current.y = -ny * 0.3;
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useEffect(() => {
    const store = useSceneStore.getState();
    const targetX = isNarrow ? 0 : 2.85;

    store.registerDiveRunner(
      () =>
        new Promise<void>((resolve) => {
          const camera = cameraRef.current;
          if (!camera) {
            resolve();
            return;
          }

          isDivingRef.current = true;
          diveTweenRef.current?.kill();

          const tweenState = { t: 0 };
          const startX = camera.position.x;
          const startY = camera.position.y;
          const startZ = camera.position.z;

          diveTweenRef.current = gsap.to(tweenState, {
            t: 1,
            duration: 0.65,
            ease: "power2.inOut",
            onUpdate: () => {
              camera.position.x = THREE.MathUtils.lerp(startX, targetX * 0.65, tweenState.t);
              camera.position.y = THREE.MathUtils.lerp(startY, 0, tweenState.t);
              camera.position.z = THREE.MathUtils.lerp(startZ, 2.2, tweenState.t);
              camera.lookAt(targetX * tweenState.t, 0, -1.2);
              useSceneStore.getState().setOverlayOpacity(tweenState.t);
            },
            onComplete: () => {
              resolve();
            },
          });
        }),
    );

    return () => {
      diveTweenRef.current?.kill();
      diveTweenRef.current = null;
      isDivingRef.current = false;
      useSceneStore.getState().registerDiveRunner(null);
      useSceneStore.getState().setReady(false);
    };
  }, [isNarrow]);

  useFrame((state, delta) => {
    cameraRef.current = state.camera;

    if (!hasRenderedFirstRef.current) {
      hasRenderedFirstRef.current = true;
      useSceneStore.getState().setReady(true);
      onFirstFrame();
    }

    const dt = Math.min(delta, 0.1);

    if (finePointerRef.current && !isDivingRef.current) {
      const factor = 1 - Math.exp(-3.5 * dt);
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        pointerTarget.current.x,
        factor,
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        pointerTarget.current.y,
        factor,
      );
      state.camera.lookAt(0, 0, -1.2);
    }

    frameCountRef.current += 1;
    elapsedRef.current += delta;

    if (elapsedRef.current >= 2 && !hasSteppedRef.current) {
      hasSteppedRef.current = true;
      onMeasuredFps(frameCountRef.current / elapsedRef.current);
      frameCountRef.current = 0;
      elapsedRef.current = 0;
    } else if (hasSteppedRef.current && elapsedRef.current >= 0.75) {
      onMeasuredFps(frameCountRef.current / elapsedRef.current);
      frameCountRef.current = 0;
      elapsedRef.current = 0;
    }
  });

  return null;
}

export default function LandingScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<ActiveQualityTier>("high");
  const [ready, setReady] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(
    () => typeof document !== "undefined" && document.hidden,
  );
  const [isNarrow, setIsNarrow] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768,
  );
  const [fps, setFps] = useState<number | null>(null);

  const showFpsDebug =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("debug") === "fps";

  useEffect(() => {
    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => setIsNarrow(window.innerWidth < 768);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handleMeasuredFps(measured: number) {
    setFps(Math.round(measured));
    const candidate = chooseQualityTier({
      webgl: true,
      reducedMotion: false,
      userReduced: false,
      fps: measured,
    });
    if (candidate !== "off") {
      setTier((prev) => stepDownTier(prev, candidate));
    }
  }

  const settings = TIER_SETTINGS[tier];
  const isPaused = isTabHidden || !isVisible;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ${
        ready ? (isNarrow ? "opacity-45" : "opacity-100") : "opacity-0"
      }`}
    >
      <Canvas
        dpr={[1, settings.maxDpr]}
        camera={{ position: [0, 0, 8.6], fov: 45, near: 0.1, far: 50 }}
        frameloop={isPaused ? "never" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.setAttribute("tabindex", "-1");
          gl.domElement.setAttribute("aria-hidden", "true");
        }}
      >
        <fog attach="fog" args={["#101014", 10, 26]} />
        <ambientLight intensity={0.45} />
        <directionalLight position={[-6, 6, 4]} intensity={2.2} color="#B7F34A" />
        <directionalLight position={[6, -2, -2]} intensity={1.9} color="#8057FF" />

        <ParticleField count={PARTICLE_COUNTS[tier]} />
        <DnaHelix tier={tier} isNarrow={isNarrow} />
        <SceneController
          onFirstFrame={() => setReady(true)}
          onMeasuredFps={handleMeasuredFps}
          isNarrow={isNarrow}
        />
      </Canvas>

      {showFpsDebug ? (
        <div className="bio-seq fixed right-3 bottom-3 z-50 rounded-md border border-border-default bg-surface/90 px-2.5 py-1 text-xs text-accent-lime">
          tier: {tier} · fps: {fps ?? "…"}
        </div>
      ) : null}
    </div>
  );
}
