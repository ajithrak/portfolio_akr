/**
 * The interactive 3D lanyard badge. Loaded on demand by BadgeHero, never part of the
 * initial bundle. A fixed anchor, three rope-jointed segments and a ball joint to the
 * card give it real swing; dragging switches the card to kinematic until release.
 */
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useFrame, useThree, type ThreeElement, type ThreeEvent } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
  type RigidBodyProps,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { drawBack, drawFront, drawStrap } from './drawBadgeTextures';

extend({ MeshLineGeometry, MeshLineMaterial });

declare module '@react-three/fiber' {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

/** World units. Card keeps the 1000 × 1400 face ratio. */
export const CARD_W = 1.6;
export const CARD_H = 2.24;
const CARD_T = 0.02;
const CLIP_OFFSET = 0.15; // from card top edge to the joint
const SEGMENT = 1; // rope length between bodies
const ANCHOR_Y = 4; // above the top of the view, so the strap enters from off-screen

type Body = RapierRigidBody & { lerped?: THREE.Vector3 };

type Textures = { front: THREE.Texture; back: THREE.Texture; strap: THREE.Texture };

const toTexture = (canvas: HTMLCanvasElement, anisotropy: number) => {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  return t;
};

const segmentProps: RigidBodyProps = {
  type: 'dynamic',
  canSleep: true,
  colliders: false,
  angularDamping: 3,
  linearDamping: 3,
};

function Lanyard({ textures, onReady, offsetX }: { textures: Textures; onReady: () => void; offsetX: number }) {
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null!);
  const fixed = useRef<Body>(null!);
  const j1 = useRef<Body>(null!);
  const j2 = useRef<Body>(null!);
  const j3 = useRef<Body>(null!);
  const card = useRef<Body>(null!);
  const readyCalled = useRef(false);

  const [tmp] = useState(() => ({
    vec: new THREE.Vector3(),
    dir: new THREE.Vector3(),
    ang: new THREE.Vector3(),
    rot: new THREE.Vector3(),
    resolution: new THREE.Vector2(1, 1),
    curve: Object.assign(
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
      { curveType: 'chordal' as const }
    ),
  }));
  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);
  const size = useThree((s) => s.size);
  const viewportWidth = useThree((s) => s.viewport.width);
  const anchorX = viewportWidth * offsetX;
  const [initialX] = useState(anchorX);

  // Keep the anchor over the badge column when the window is resized; the rope follows.
  useEffect(() => {
    fixed.current?.setTranslation({ x: anchorX, y: ANCHOR_Y, z: 0 }, true);
  }, [anchorX]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], SEGMENT]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], SEGMENT]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], SEGMENT]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, CARD_H / 2 + CLIP_OFFSET, 0]]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? 'grabbing' : 'grab';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, dragged]);

  // Never leave the card stuck to the pointer if the release happens outside the canvas.
  useEffect(() => {
    if (!dragged) return;
    const release = () => setDragged(false);
    window.addEventListener('pointerup', release);
    window.addEventListener('blur', release);
    return () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('blur', release);
    };
  }, [dragged]);

  useFrame((state, delta) => {
    const { vec, dir, ang, rot, curve } = tmp;
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current || !band.current) return;

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }

    // Smooth the two middle points so the strap doesn't jitter at low frame rates.
    for (const ref of [j1, j2]) {
      const body = ref.current!;
      const t = body.translation();
      body.lerped ??= new THREE.Vector3(t.x, t.y, t.z);
      const dist = Math.max(0.1, Math.min(1, body.lerped.distanceTo(t)));
      body.lerped.lerp(t, Math.min(1, delta * (10 + dist * 40)));
    }

    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(j2.current.lerped!);
    curve.points[2].copy(j1.current.lerped!);
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(32));

    // Gently turn the card back to face the viewer.
    ang.copy(card.current.angvel());
    rot.copy(card.current.rotation());
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);

    if (!readyCalled.current) {
      readyCalled.current = true;
      // A small push so the badge sways and settles as it appears.
      card.current.applyImpulse({ x: 0.06, y: 0, z: -0.02 }, true);
      requestAnimationFrame(onReady);
    }
  });

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const t = card.current!.translation();
    setDragged(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(t.x, t.y, t.z)));
  };
  const onPointerUp = (e: ThreeEvent<PointerEvent>) => {
    (e.target as Element).releasePointerCapture?.(e.pointerId);
    setDragged(false);
  };

  const cardY = ANCHOR_Y - 3 * SEGMENT - CLIP_OFFSET - CARD_H / 2;

  return (
    <>
      <group>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" position={[initialX, ANCHOR_Y, 0]} />
        <RigidBody ref={j1} {...segmentProps} position={[initialX, ANCHOR_Y - SEGMENT, 0]}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j2} {...segmentProps} position={[initialX, ANCHOR_Y - 2 * SEGMENT, 0]}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j3} {...segmentProps} position={[initialX, ANCHOR_Y - 3 * SEGMENT, 0]}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          ref={card}
          {...segmentProps}
          position={[initialX, cardY, 0]}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, CARD_T / 2]} />
          <group
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <RoundedBox args={[CARD_W, CARD_H, CARD_T]} radius={0.05} smoothness={3}>
              <meshStandardMaterial color="#1C1B26" roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0, CARD_T / 2 + 0.001]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshStandardMaterial map={textures.front} transparent roughness={0.45} />
            </mesh>
            <mesh position={[0, 0, -CARD_T / 2 - 0.001]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshStandardMaterial map={textures.back} transparent roughness={0.45} />
            </mesh>
            {/* Metal clip */}
            <mesh position={[0, CARD_H / 2 + 0.05, 0]}>
              <boxGeometry args={[0.26, 0.12, 0.05]} />
              <meshStandardMaterial color="#A3A8B8" metalness={0.85} roughness={0.3} />
            </mesh>
            <mesh position={[0, CARD_H / 2 + CLIP_OFFSET - 0.02, 0]}>
              <torusGeometry args={[0.06, 0.015, 8, 24]} />
              <meshStandardMaterial color="#A3A8B8" metalness={0.85} roughness={0.3} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: tmp.resolution }]}
          color="white"
          depthTest={false}
          resolution={[size.width, size.height]}
          useMap={1}
          map={textures.strap}
          repeat={[-4, 1]}
          lineWidth={1.25}
        />
      </mesh>
    </>
  );
}

function Scene({ active, onReady, offsetX }: SceneProps) {
  const gl = useThree((s) => s.gl);
  const [textures, setTextures] = useState<Textures | null>(null);

  useEffect(() => {
    let cancelled = false;
    const aniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    drawFront().then((front) => {
      if (cancelled) return;
      const strap = toTexture(drawStrap(), aniso);
      strap.wrapS = strap.wrapT = THREE.RepeatWrapping;
      setTextures({ front: toTexture(front, aniso), back: toTexture(drawBack(), aniso), strap });
    });
    return () => {
      cancelled = true;
    };
  }, [gl]);

  useEffect(
    () => () => {
      textures?.front.dispose();
      textures?.back.dispose();
      textures?.strap.dispose();
    },
    [textures]
  );

  if (!textures) return null;

  return (
    <>
      <ambientLight intensity={Math.PI * 0.42} />
      <directionalLight position={[2, 3, 6]} intensity={1.6} />
      <directionalLight position={[-4, -2, 3]} intensity={0.4} color="#7C6FF7" />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60} interpolate paused={!active}>
        <Lanyard textures={textures} onReady={onReady} offsetX={offsetX} />
      </Physics>
    </>
  );
}

type SceneProps = {
  active: boolean;
  onReady: () => void;
  /** Horizontal position of the anchor, as a fraction of the view width from centre (0.25 = right column centre). */
  offsetX: number;
};

export default function BadgeScene({
  eventSource,
  ...props
}: SceneProps & { eventSource: React.RefObject<HTMLElement | null> }) {
  return (
    <Canvas
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={props.active ? 'always' : 'never'}
      camera={{ position: [0, 0, 13], fov: 25 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
