import { buildSegment, buildShell, DIGITS, segmentWidth, type PartMesh } from "./handMesh";

const buffers = (part: PartMesh) => [part.positions.buffer, part.indices.buffer, part.normals.buffer, part.light.buffer];

onmessage = ({ data: fine }: MessageEvent<boolean>) => {
  const shell = buildShell(fine ? 0.019 : 0.025);
  const digits = DIGITS.map((digit) => digit.lengths.map((length, i) => buildSegment(length, segmentWidth(digit, i), i === digit.lengths.length - 1, fine ? 0.0145 : 0.018)));
  postMessage({ shell, digits }, { transfer: [shell, ...digits.flat()].flatMap(buffers) });
};
