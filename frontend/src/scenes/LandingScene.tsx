import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { generateHelix } from "@/scenes/helix";
import {
  chooseQualityTier,
  stepDownTier,
  TIER_SETTINGS,
  type ActiveQualityTier,
} from "@/scenes/quality";
import { useSceneStore } from "@/stores/sceneStore";

const COLOR_CYAN = new THREE.Color("#22d3ee");
const COLOR_VIOLET = new THREE.Color("#8b5cf6");
const UP_AXIS = new THREE.Vector3(0, 1, 0);

/**
 * Deterministic pseudo-random helper so particle positions stay stable across
 * re-renders without calling Math.random() inside React render bodies.
 */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Background star/molecule dust rendered as ONE THREE.Points draw call.
 * Uses vertex colors (cyan and violet) and additive blending for a soft glow.
 */
function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = seededRandom(i * 3 + 1);
      const s = seededRandom(i * 3 + 2);
      const t = seededRandom(i * 3 + 3);

      positions[i * 3] = (r - 0.5) * 26;
      positions[i * 3 + 1] = (s - 0.5) * 18;
      positions[i * 3 + 2] = (t - 0.5) * 18 - 3;

      // Alternate softly between cyan and violet tints.
      const tint = i % 3 === 0 ? COLOR_VIOLET : COLOR_CYAN;
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geom;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.065,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  // Free GPU buffers when the particle count changes or the scene unmounts.
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.015;
    pointsRef.current.rotation.x += delta * 0.005;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

/**
 * Procedural DNA double helix built from three InstancedMesh objects
 * (strand A spheres, strand B spheres, and base-pair cylinder rungs).
 * Instancing draws all spheres/rungs in just 3 GPU draw calls.
 */
function DnaHelix({ steps, isNarrow }: { steps: number; isNarrow: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const strandARef = useRef<THREE.InstancedMesh>(null);
  const strandBRef = useRef<THREE.InstancedMesh>(null);
  const rungsRef = useRef<THREE.InstancedMesh>(null);

  const helix = useMemo(
    () => generateHelix({ turns: 2.6, radius: 1.15, height: 8.4, steps }),
    [steps],
  );

  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(0.11, 10, 10), []);
  const rungGeometry = useMemo(() => new THREE.CylinderGeometry(0.032, 0.032, 1, 6), []);

  const strandAMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#22d3ee",
        emissive: "#0891b2",
        emissiveIntensity: 0.9,
        roughness: 0.25,
        metalness: 0.2,
      }),
    [],
  );

  const strandBMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#a78bfa",
        emissive: "#6d28d9",
        emissiveIntensity: 0.85,
        roughness: 0.25,
        metalness: 0.2,
      }),
    [],
  );

  const rungMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        emissive: "#38bdf8",
        emissiveIntensity: 0.35,
        roughness: 0.4,
        metalness: 0.1,
      }),
    [],
  );

  useEffect(
    () => () => {
      sphereGeometry.dispose();
      rungGeometry.dispose();
      strandAMaterial.dispose();
      strandBMaterial.dispose();
      rungMaterial.dispose();
    },
    [sphereGeometry, rungGeometry, strandAMaterial, strandBMaterial, rungMaterial],
  );

  // Position every sphere and cylinder instance once per helix step count.
  useEffect(() => {
    const dummy = new THREE.Object3D();
    const vecA = new THREE.Vector3();
    const vecB = new THREE.Vector3();
    const midpoint = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const quat = new THREE.Quaternion();

    helix.strandA.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      strandARef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (strandARef.current) strandARef.current.instanceMatrix.needsUpdate = true;

    helix.strandB.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      strandBRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (strandBRef.current) strandBRef.current.instanceMatrix.needsUpdate = true;

    helix.rungs.forEach((rung, i) => {
      vecA.set(rung.a.x, rung.a.y, rung.a.z);
      vecB.set(rung.b.x, rung.b.y, rung.b.z);
      midpoint.addVectors(vecA, vecB).multiplyScalar(0.5);
      dir.subVectors(vecB, vecA);
      const length = dir.length();
      dir.normalize();

      quat.setFromUnitVectors(UP_AXIS, dir);
      dummy.position.copy(midpoint);
      dummy.quaternion.copy(quat);
      // Cylinder height is 1, so scaling Y stretches it to span A -> B exactly.
      dummy.scale.set(1, length, 1);
      dummy.updateMatrix();

      rungsRef.current?.setMatrixAt(i, dummy.matrix);
      // Alternate base-pair colors: cyan (A–T) and violet (G–C).
      rungsRef.current?.setColorAt(i, i % 2 === 0 ? COLOR_CYAN : COLOR_VIOLET);
    });

    if (rungsRef.current) {
      rungsRef.current.instanceMatrix.needsUpdate = true;
      if (rungsRef.current.instanceColor) rungsRef.current.instanceColor.needsUpdate = true;
    }
  }, [helix]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.18;
  });

  // Push the helix to the right on desktop; center softly behind text on phones.
  const positionX = isNarrow ? 0 : 2.9;
  const scale = isNarrow ? 0.78 : 1;

  return (
    <group
      ref={groupRef}
      position={[positionX, 0, -1.2]}
      rotation={[0.12, 0, -0.34]}
      scale={scale}
    >
      <instancedMesh
        ref={strandARef}
        args={[sphereGeometry, strandAMaterial, steps]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={strandBRef}
        args={[sphereGeometry, strandBMaterial, steps]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={rungsRef}
        args={[rungGeometry, rungMaterial, steps]}
        frustumCulled={false}
      />
    </group>
  );
}

/**
 * Handles gentle pointer parallax on fine-pointer devices, first-frame callback,
 * and a one-shot 2-second FPS probe that steps quality DOWN if needed.
 */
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

  // FPS measurement refs (runs for ~2 seconds after mount, plus live debug updates)
  const frameCountRef = useRef(0);
  const elapsedRef = useRef(0);
  const hasSteppedRef = useRef(false);

  useEffect(() => {
    finePointerRef.current = window.matchMedia?.("(pointer: fine)").matches ?? false;
    if (!finePointerRef.current) return;

    function handleMove(event: PointerEvent) {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = nx * 0.55;
      pointerTarget.current.y = -ny * 0.35;
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  // Register the GSAP camera dive runner so search/chips can glide toward the helix.
  useEffect(() => {
    const store = useSceneStore.getState();
    const targetX = isNarrow ? 0 : 2.9;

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

          const state = { t: 0 };
          const startX = camera.position.x;
          const startY = camera.position.y;
          const startZ = camera.position.z;

          diveTweenRef.current = gsap.to(state, {
            t: 1,
            duration: 0.65,
            ease: "power2.inOut",
            onUpdate: () => {
              camera.position.x = THREE.MathUtils.lerp(startX, targetX * 0.65, state.t);
              camera.position.y = THREE.MathUtils.lerp(startY, 0, state.t);
              camera.position.z = THREE.MathUtils.lerp(startZ, 2.2, state.t);
              camera.lookAt(targetX * state.t, 0, -1.2);
              useSceneStore.getState().setOverlayOpacity(state.t);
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

    // Clamp huge deltas (e.g. returning from another tab) so parallax never jumps.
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

  // Pause rendering when browser tab is hidden.
  useEffect(() => {
    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Pause rendering when the hero leaves the viewport.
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

  // Track viewport width to shift and dim the helix on narrow mobile screens.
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
      // Only ever step DOWN so the scene never oscillates on borderline hardware.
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
        camera={{ position: [0, 0, 8.5], fov: 46, near: 0.1, far: 50 }}
        frameloop={isPaused ? "never" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.setAttribute("tabindex", "-1");
          gl.domElement.setAttribute("aria-hidden", "true");
        }}
      >
        <fog attach="fog" args={["#05060f", 10, 26]} />
        <ambientLight intensity={0.45} />
        <directionalLight position={[6, 5, 4]} intensity={1.8} color="#22d3ee" />
        <directionalLight position={[-6, -3, -2]} intensity={1.4} color="#8b5cf6" />

        <ParticleField count={settings.particles} />
        <DnaHelix steps={settings.helixSteps} isNarrow={isNarrow} />
        <SceneController
          onFirstFrame={() => setReady(true)}
          onMeasuredFps={handleMeasuredFps}
          isNarrow={isNarrow}
        />
      </Canvas>

      {showFpsDebug ? (
        <div className="bio-seq fixed right-3 bottom-3 z-50 rounded-md border border-border-default bg-surface/90 px-2.5 py-1 text-xs text-accent-cyan">
          tier: {tier} · fps: {fps ?? "…"}
        </div>
      ) : null}
    </div>
  );
}
