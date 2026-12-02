import * as T from 'three';

// Animate the original hierarchy, then submit repeated shapes in a handful of draw calls.
export function instanceCampus(source: T.Scene) {
  const output = new T.Scene();
  output.add(...source.children.filter((c) => c instanceof T.Light));
  const solid = new T.MeshStandardMaterial({ roughness: 0.77 });
  const slots = new Map<T.Mesh, { batch: T.InstancedMesh; index: number }>();
  const groups = new Map<string, T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>[]>();
  source.traverse((obj) => {
    if (!(obj instanceof T.Mesh)) return;
    const key = obj.geometry.uuid + (obj.material.transparent ? obj.material.uuid : '');
    const list = groups.get(key) ?? [];
    list.push(obj);
    groups.set(key, list);
  });
  for (const list of groups.values()) {
    const seed = list[0],
      transparent = seed.material.transparent;
    const batch = new T.InstancedMesh(seed.geometry, transparent ? seed.material : solid, list.length);
    batch.frustumCulled = false;
    batch.castShadow = !transparent;
    batch.receiveShadow = true;
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    list.forEach((obj, index) => {
      slots.set(obj, { batch, index });
      if (!transparent) batch.setColorAt(index, obj.material.color);
    });
    output.add(batch);
  }
  const hidden = new T.Matrix4().makeScale(0, 0, 0);
  return {
    scene: output,
    sync() {
      source.updateMatrixWorld();
      function visit(obj: T.Object3D, visible: boolean) {
        visible = visible && obj.visible;
        if (obj instanceof T.Mesh) {
          const slot = slots.get(obj)!;
          slot.batch.setMatrixAt(slot.index, visible ? obj.matrixWorld : hidden);
        }
        for (const child of obj.children) visit(child, visible);
      }
      visit(source, true);
      for (const child of output.children)
        if (child instanceof T.InstancedMesh) child.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      for (const child of output.children) if (child instanceof T.InstancedMesh) child.dispose();
      solid.dispose();
    },
  };
}

