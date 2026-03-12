"use client";

import * as THREE from "three";
import React, { useMemo, useRef } from "react";
import { Decal, useGLTF, useTexture } from "@react-three/drei";
import { GLTF } from "three-stdlib";

type GLTFResult = GLTF & {
  nodes: {
    Object_4: THREE.Mesh;
    mesh_1: THREE.Mesh;
    mesh_1_1: THREE.Mesh;
  };
  materials: {
    ["HG_Body_.Human.001_BAKED"]: THREE.MeshStandardMaterial;
    [".HG_Eyes_Outer_FAST.001"]: THREE.MeshStandardMaterial;
    ["HG_Eyes_.HG_Eyes_Inner.001_BAKED"]: THREE.MeshStandardMaterial;
  };
  animations: THREE.AnimationClip[];
};

export type PlacedTattoo = {
  id: string;
  imgUrl: string;
  position: [number, number, number];
  normal: [number, number, number];
  rotation: number;
  scale: number;
  opacity: number;
  isGrayscale: boolean;
};

export type BodyClickEvent = {
  position: [number, number, number];
  normal: [number, number, number];
};

type MaleBodyProps = React.ComponentProps<"group"> & {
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

type TattooDecalProps = {
  tattoo: PlacedTattoo;
};

function TattooDecal({ tattoo }: TattooDecalProps) {
  const texture = useTexture(tattoo.imgUrl);
  const baseScale = tattoo.scale;
  const tex: any = texture;
  const textureAspect =
    tex && tex.image?.width && tex.image?.height
      ? tex.image.height / tex.image.width
      : 1;

  const finalScale: [number, number, number] = [
    baseScale,
    baseScale * textureAspect,
    baseScale * 0.65,
  ];

  // Slightly offset the decal along the surface normal so it hugs the skin
  // without projecting too far through the limb.
  const decalPosition: [number, number, number] = useMemo(() => {
    const pos = new THREE.Vector3(...tattoo.position);
    const normal = new THREE.Vector3(...tattoo.normal).normalize();
    // Nudge a tiny bit into the mesh to avoid floating / misalignment
    const offset = normal.clone().multiplyScalar(-0.003);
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
  }, [tattoo.position, tattoo.normal, tattoo.rotation]);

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
        polygonOffsetFactor={-4}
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

export default function MaleBody({
  placedTattoo,
  onBodyClick,
  ...props
}: MaleBodyProps) {
  const { nodes, materials } = useGLTF("/3D/badan.glb") as unknown as GLTFResult;
  const meshRef = useRef<THREE.Mesh | null>(null);

  const handlePointerDown = (e: any) => {
    if (!meshRef.current || !onBodyClick) return;
    e.stopPropagation();

    const localPoint = meshRef.current.worldToLocal(e.point.clone());
    const faceNormal = e.face?.normal.clone() ?? new THREE.Vector3(0, 0, 1);
    const normalMatrix = new THREE.Matrix3()
      .getNormalMatrix(meshRef.current.matrixWorld)
      .invert();
    faceNormal.applyMatrix3(normalMatrix).normalize();

    onBodyClick({
      position: [localPoint.x, localPoint.y, localPoint.z],
      normal: [faceNormal.x, faceNormal.y, faceNormal.z],
    });
  };

  return (
    <group {...props} dispose={null}>
      <mesh
        ref={meshRef}
        geometry={nodes.Object_4.geometry}
        material={materials["HG_Body_.Human.001_BAKED"]}
        onPointerDown={handlePointerDown}
        onPointerOver={() => {
          document.body.style.cursor = "crosshair";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {placedTattoo && <TattooDecal tattoo={placedTattoo} />}
      </mesh>
      <mesh
        geometry={nodes.mesh_1.geometry}
        material={materials[".HG_Eyes_Outer_FAST.001"]}
      />
      <mesh
        geometry={nodes.mesh_1_1.geometry}
        material={materials["HG_Eyes_.HG_Eyes_Inner.001_BAKED"]}
      />
    </group>
  );
}

useGLTF.preload("/3D/badan.glb");

