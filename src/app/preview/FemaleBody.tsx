"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { Decal, useGLTF, useTexture } from "@react-three/drei";
import { useGraph } from "@react-three/fiber";
import { GLTF } from "three-stdlib";
import type { PlacedTattoo, BodyClickEvent } from "./MaleBody";

type GLTFResult = GLTF & {
  nodes: {
    Object_85: THREE.SkinnedMesh;
    _rootJoint: THREE.Bone;
  };
  materials: {
    ["Scene_-_Root"]: THREE.MeshStandardMaterial;
  };
};

type FemaleBodyProps = React.ComponentProps<"group"> & {
  placedTattoo: PlacedTattoo | null;
  onBodyClick?: (hit: BodyClickEvent) => void;
};

function applyGrayscale(shader: { fragmentShader: string }) {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <map_fragment>",
    `
      #include <map_fragment>
      if (diffuseColor.a > 0.0) {
        float g = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        diffuseColor.rgb = vec3(g);
      }
    `,
  );
}

// Female model has different local scale; tune decal so it sits on the skin cleanly
const FEMALE_DECAL_SCALE_FACTOR = 1.4;
const FEMALE_DECAL_DEPTH_FACTOR = 0.5;
const FEMALE_DECAL_POSITION_OFFSET = -0.004;
const FEMALE_POLYGON_OFFSET_FACTOR = -6;

type TattooDecalProps = {
  tattoo: PlacedTattoo;
};

function TattooDecal({ tattoo }: TattooDecalProps) {
  const texture = useTexture(tattoo.imgUrl);
  const baseScale = tattoo.scale * FEMALE_DECAL_SCALE_FACTOR;
  const tex = texture as THREE.Texture & { image?: { width?: number; height?: number } };
  const textureAspect =
    tex?.image?.width && tex?.image?.height
      ? tex.image.height / tex.image.width
      : 1;

  const finalScale: [number, number, number] = [
    baseScale,
    baseScale * textureAspect,
    baseScale * FEMALE_DECAL_DEPTH_FACTOR,
  ];

  const decalPosition: [number, number, number] = useMemo(() => {
    const pos = new THREE.Vector3(...tattoo.position);
    const normal = new THREE.Vector3(...tattoo.normal).normalize();
    const offset = normal.clone().multiplyScalar(FEMALE_DECAL_POSITION_OFFSET);
    const finalPos = pos.clone().add(offset);
    return [finalPos.x, finalPos.y, finalPos.z];
  }, [tattoo.position, tattoo.normal]);

  const rotationEuler: [number, number, number] = useMemo(() => {
    const dummy = new THREE.Object3D();
    const pos = new THREE.Vector3(...decalPosition);
    const normal = new THREE.Vector3(...tattoo.normal).normalize();
    dummy.position.copy(pos);
    const target = pos.clone().add(normal);
    dummy.lookAt(target);
    dummy.rotateZ((tattoo.rotation * Math.PI) / 180);
    return [dummy.rotation.x, dummy.rotation.y, dummy.rotation.z];
  }, [tattoo.position, tattoo.normal, tattoo.rotation, decalPosition]);

  const onBeforeCompile = useMemo(
    () => (tattoo.isGrayscale ? applyGrayscale : undefined),
    [tattoo.isGrayscale],
  );

  return (
    <Decal
      position={decalPosition}
      rotation={rotationEuler}
      scale={finalScale}
    >
      <meshStandardMaterial
        map={texture}
        transparent={true}
        polygonOffset={true}
        polygonOffsetFactor={FEMALE_POLYGON_OFFSET_FACTOR}
        polygonOffsetUnits={-2}
        depthTest={true}
        depthWrite={false}
        roughness={0.8}
        metalness={0.1}
        opacity={tattoo.opacity}
        side={THREE.FrontSide}
        onBeforeCompile={onBeforeCompile}
      />
    </Decal>
  );
}

export default function FemaleBody({
  placedTattoo,
  onBodyClick,
  ...props
}: FemaleBodyProps) {
  const { scene } = useGLTF("/3D/female.glb");
  const { nodes, materials } = useGraph(scene) as unknown as GLTFResult;
  const meshRef = useRef<THREE.SkinnedMesh | null>(null);

  const rootJoint = nodes?._rootJoint ?? null;
  const bodyMesh = nodes?.Object_85 ?? null;
  const bodyMaterial = materials?.["Scene_-_Root"] ?? null;
  const ready = rootJoint && bodyMesh && bodyMaterial;

  const handlePointerDown = (e: { point: THREE.Vector3; face?: { normal: THREE.Vector3 }; stopPropagation: () => void }) => {
    if (!meshRef.current || !onBodyClick) return;
    e.stopPropagation();

    const localPoint = meshRef.current.worldToLocal(e.point.clone());
    const faceNormal =
      e.face?.normal.clone() ??
      new THREE.Vector3(0, 0, 1);
    const normalMatrix = new THREE.Matrix3()
      .getNormalMatrix(meshRef.current.matrixWorld)
      .invert();
    faceNormal.applyMatrix3(normalMatrix).normalize();

    onBodyClick({
      position: [localPoint.x, localPoint.y, localPoint.z],
      normal: [faceNormal.x, faceNormal.y, faceNormal.z],
    });
  };

  if (!ready) return null;

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <group position={[0, -0.823, 0]} scale={16.138}>
          <primitive object={rootJoint} />
          <skinnedMesh
            ref={meshRef}
            geometry={bodyMesh.geometry}
            material={bodyMaterial}
            skeleton={bodyMesh.skeleton}
            onPointerDown={handlePointerDown}
            onPointerOver={() => {
              document.body.style.cursor = "crosshair";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            {placedTattoo && <TattooDecal tattoo={placedTattoo} />}
          </skinnedMesh>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/3D/female.glb");
