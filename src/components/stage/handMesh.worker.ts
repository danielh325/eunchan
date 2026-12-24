import { buildHandMesh, smoothNormals } from "./handMesh";

const mesh = buildHandMesh();
const normals = smoothNormals(mesh);
postMessage({ ...mesh, normals }, { transfer: [mesh.positions.buffer, mesh.indices.buffer, normals.buffer] });
