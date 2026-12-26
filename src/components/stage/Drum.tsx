import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { bentCard, cardMaterial, FOOT, footBlock, mirrorMaterial, plateUniforms } from "./drumCard";
import { CARD_H, drumShape, nearestTurn, wrap } from "./drumPath";
import { dragBy, isHeld, onTap, pointer, takeDrag, type DrumCard } from "./stageStore";
import { CAMERA_Z, ease, fitToSlot, frameTime, useAppear, WORLD_H } from "./studio";
import { loadPhoto } from "./tokenTexture";

const FAR_DETAIL = 0.65; // of the pixels a card would cover at the front; the far side is smaller and dimmer
const NEARBY = 2.5; // cards either side that get full detail once the table rests
const SETTLE_SECONDS = 0.3;
const ASK_EVERY = 0.06; // seconds between downloads, so decoding never piles up in one frame
const GROW = 0.36;
const PLATE_LIP = 0.17; // of plate showing beyond the cards
const SPREAD = 0.1; // rad of extra room beside the card in front
const FAR_RISE = 0.86; // how far above the front foot the far side shows, in card widths
const FLICK_SECONDS = 0.28; // how long a flick keeps going before it settles on a card
const MAX_FLICK = 4;
const NUDGE = 0.15; // of a card; a shorter pull springs back
const SPRING = 62;
const WHEEL_HOLD_MS = 90;

type Props = { el: HTMLElement; cards: DrumCard[]; active: number; onActive: (index: number) => void; onOpen: (index: number) => void; onReady: () => void; motion: boolean };

/** Every project picture standing on one turntable. Drag or flick it; the card in front is the one being described. */
export default function Drum({ el, cards, active, onActive, onOpen, onReady, motion }: Props) {
  const count = cards.length;
  const root = useRef<THREE.Group>(null);
  const table = useRef<THREE.Group>(null);
  const stands = useRef<(THREE.Group | null)[]>([]);
  const sheets = useRef<(THREE.Mesh | null)[]>([]);
  const mirrors = useRef<(THREE.Mesh | null)[]>([]);
  const { size, camera, viewport } = useThree();
  const appear = useAppear(2.1);
  const turn = useRef({ at: active, target: active, from: active, speed: 0, dragged: false, byHand: false, told: active, still: 0, wheeled: 0, over: -1, asked: 0, ready: false });
  const lean = useRef({ x: 0, y: 0 });
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const { step, arc, radius } = drumShape(count);

  const model = useMemo(() => {
    const faces = cards.map(cardMaterial), plateSeen = plateUniforms();
    return {
      card: bentCard(radius, arc), foot: footBlock(radius, arc), faces, plateSeen, reflections: faces.map((face) => mirrorMaterial(face, plateSeen)),
      feet: cards.map(({ colour }) => new THREE.MeshPhysicalMaterial({ color: colour, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 })),
      plate: new THREE.CylinderGeometry(radius + PLATE_LIP, radius + PLATE_LIP + 0.03, 0.05, 128),
      rim: new THREE.TorusGeometry(radius + PLATE_LIP, 0.007, 8, 160).rotateX(Math.PI / 2),
      dark: new THREE.MeshPhysicalMaterial({ color: "#0d2b2f", roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.22 }),
      metal: new THREE.MeshPhysicalMaterial({ color: "#9fd8cf", metalness: 1, roughness: 0.3 }),
    };
  }, [cards, radius, arc]);

  const loads = useRef<number[]>([]); // pixels asked for, per card
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      model.faces.forEach((face) => { (face.uniforms.uMap.value as THREE.Texture | null)?.dispose(); face.dispose(); });
      [...model.reflections, ...model.feet, model.card, model.foot, model.plate, model.rim, model.dark, model.metal].forEach((part) => part.dispose());
      delete el.dataset.tip;
      el.style.cursor = "";
    };
  }, [model, el]);

  function request(index: number, width: number) {
    loads.current[index] = width;
    loadPhoto(cards[index].image, 1 / CARD_H, width, (texture) => {
      if (!alive.current) { texture.dispose(); return; }
      const { uMap, uCrop } = model.faces[index].uniforms;
      (uMap.value as THREE.Texture | null)?.dispose();
      uMap.value = texture;
      uCrop.value.set(texture.repeat.x, texture.repeat.y, texture.offset.x, texture.offset.y);
    });
  }

  // Chosen on the page: go there by the shorter way round. What the hand chose is already in front.
  useEffect(() => {
    const t = turn.current;
    if (t.told === active) return;
    t.told = active;
    t.byHand = false;
    t.target = nearestTurn(Math.round(t.target), active, count);
  }, [active, count]);

  // A sideways swipe on a trackpad turns it too, without the browser going back a page.
  useEffect(() => {
    const swipe = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      dragBy(el, -event.deltaX, 0);
      turn.current.wheeled = performance.now();
    };
    el.addEventListener("wheel", swipe, { passive: false });
    return () => el.removeEventListener("wheel", swipe);
  }, [el]);

  function cardAt(x: number, y: number) {
    ray.setFromCamera(new THREE.Vector2((x / size.width) * 2 - 1, 1 - (y / size.height) * 2), camera);
    const hit = ray.intersectObjects(sheets.current.filter((sheet): sheet is THREE.Mesh => sheet !== null), false)[0];
    return hit ? sheets.current.indexOf(hit.object as THREE.Mesh) : -1;
  }
  useEffect(() => onTap(el, (x, y) => {
    const index = cardAt(x, y);
    if (index < 0) return;
    if (index === wrap(Math.round(turn.current.target), count)) onOpen(index);
    else onActive(index);
  }));

  useFrame(({ clock }, delta) => {
    if (!root.current || !table.current) return;
    const dt = frameTime(delta), t = turn.current, now = clock.elapsedTime;
    const box = fitToSlot(root.current, el, size);
    const width = Math.min(box.width * 0.66, box.height * 0.78);
    root.current.scale.setScalar(width);
    root.current.position.y += -box.height / 2 + width * 0.09;

    // Turning: the hand moves it directly; let go and it coasts to a card.
    const { dx } = takeDrag(el), perCard = (width / WORLD_H) * size.height * step * radius;
    const held = isHeld(el) || performance.now() - t.wheeled < WHEEL_HOLD_MS;
    if (held && (dx || t.dragged)) {
      t.at -= dx / perCard;
      t.speed = ease(t.speed, -dx / perCard / Math.max(dt, 0.004), 16, dt);
      if (!t.dragged) t.from = Math.round(t.target);
      t.dragged = t.byHand = true;
      t.target = t.at;
    } else {
      if (t.dragged) {
        const pulled = t.at - t.from, lands = Math.round(t.at + THREE.MathUtils.clamp(t.speed * FLICK_SECONDS, -MAX_FLICK, MAX_FLICK));
        t.dragged = false;
        t.target = lands === t.from && Math.abs(pulled) > NUDGE ? t.from + Math.sign(pulled) : lands;
      }
      if (motion) {
        t.speed += ((t.target - t.at) * SPRING - t.speed * 2 * Math.sqrt(SPRING)) * dt;
        t.at += t.speed * dt;
      } else { t.at = t.target; t.speed = 0; }
    }
    const front = wrap(Math.round(t.at), count);
    if (t.byHand && front !== t.told) { t.told = front; onActive(front); }
    t.still = Math.abs(t.at - Math.round(t.at)) < 0.02 ? t.still + dt : 0;

    // Pictures arrive nearest first, one at a time, each at the size the screen can show; near ones sharpen once the table rests.
    if (now - t.asked > ASK_EVERY) {
      const covered = (width / WORLD_H) * size.height * viewport.dpr, resting = t.still > SETTLE_SECONDS;
      const next = cards.map((_, i) => ({ i, away: Math.abs(nearestTurn(t.at, i, count) - t.at) })).sort((a, b) => a.away - b.away)
        .map(({ i, away }) => ({ i, want: covered * (away < 0.5 ? 1 + GROW : resting && away < NEARBY ? 1 : FAR_DETAIL) }))
        .find(({ i, want }) => !loads.current[i] || (resting && want > loads.current[i] * 1.05));
      if (next) { request(next.i, next.want); t.asked = now; }
    }

    // Keep the far side in view above the front card wherever the slot is on the screen.
    const foot = root.current.position.y, deep = 2 * radius * width, shrink = CAMERA_Z / (CAMERA_Z + deep);
    const tilt = Math.asin(THREE.MathUtils.clamp(((foot + FAR_RISE * width) / shrink - foot) / deep, 0.02, 0.6));
    table.current.rotation.x = tilt;
    table.current.updateWorldMatrix(true, false);
    const { uCentre, uUp, uReach } = model.plateSeen;
    uCentre.value.set(0, 0, -radius).applyMatrix4(table.current.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    uUp.value.set(0, 1, 0).transformDirection(table.current.matrixWorld).transformDirection(camera.matrixWorldInverse);
    uReach.value = (radius + PLATE_LIP) * width;

    const inside = pointer.over === el && !t.dragged;
    t.over = inside ? cardAt(pointer.x, pointer.y) : -1;
    const tip = t.over >= 0 && t.over !== front ? cards[t.over].label : "";
    if ((el.dataset.tip ?? "") !== tip) { if (tip) el.dataset.tip = tip; else delete el.dataset.tip; }
    if (tip) { const rect = el.getBoundingClientRect(); el.style.setProperty("--tip-x", `${pointer.x - rect.left}px`); el.style.setProperty("--tip-y", `${pointer.y - rect.top}px`); }
    el.style.cursor = t.over >= 0 ? "pointer" : "";
    const look = inside && motion;
    lean.current.x = ease(lean.current.x, look ? (pointer.x / size.width) * 2 - 1 : 0, 5, dt);
    lean.current.y = ease(lean.current.y, look ? (pointer.y / size.height) * 2 - 1 : 0, 5, dt);

    // They arrive as one deck behind the card in front, then fan out around the table.
    const fan = motion ? THREE.MathUtils.smoothstep(appear.current, 0.1, 0.97) : 1;
    const sway = motion && !t.dragged ? Math.sin(now * 0.55) * 0.025 : 0;
    cards.forEach((_, i) => {
      const stand = stands.current[i], sheet = sheets.current[i], mirror = mirrors.current[i], u = model.faces[i].uniforms;
      if (!stand || !sheet || !mirror) return;
      const away = nearestTurn(t.at + sway, i, count) - t.at - sway, far = Math.abs(away);
      const near = THREE.MathUtils.smoothstep(1 - far, 0, 1);
      const angle = (away * step + Math.sign(away) * SPREAD * Math.min(1, far) * (1 - far / (count / 2))) * fan;
      const facing = Math.cos(angle);
      stand.position.set(Math.sin(angle) * radius, 0, facing * radius - radius);
      stand.rotation.y = angle;
      const risen = motion ? THREE.MathUtils.smoothstep(appear.current * 2.4 - far * 0.05, 0, 1) : 1;
      const lift = sheet.userData.lift = ease(sheet.userData.lift ?? 0, i === t.over && i !== front ? 1 : 0, 9, dt);
      const grown = 1 + GROW * near;
      sheet.scale.setScalar(grown);
      sheet.position.set(0, FOOT + (CARD_H / 2) * grown + lift * 0.07 - (1 - risen) * 0.35, near * 0.1);
      sheet.rotation.set((lean.current.y * 0.1 - tilt) * near, lean.current.x * 0.22 * near, 0);
      sheet.renderOrder = Math.round((facing + 1) * 100 + near * 10);
      mirror.scale.set(grown, -grown, grown);
      mirror.position.set(0, -sheet.position.y, sheet.position.z);
      mirror.rotation.set(-sheet.rotation.x, sheet.rotation.y, 0);
      mirror.renderOrder = -1; // on the plate, under every card
      stand.scale.y = Math.max(0.001, risen);
      u.uFlat.value = near;
      u.uLoaded.value = ease(u.uLoaded.value, u.uMap.value ? 1 : 0, 6, dt);
      u.uAlpha.value = risen * u.uLoaded.value; // no empty frames while pictures arrive
      u.uLight.value = Math.min(1, 0.36 + 0.64 * ((facing + 1) / 2) ** 1.4 + lift * 0.3);
    });
    if (!t.ready && model.faces[front].uniforms.uLoaded.value > 0.97) { t.ready = true; onReady(); }
  });

  return (
    <group ref={root}>
      <group ref={table}>
        <mesh geometry={model.plate} material={model.dark} position={[0, -0.026, -radius]} receiveShadow />
        <mesh geometry={model.rim} material={model.metal} position={[0, 0, -radius]} />
        {cards.map((card, i) => <group key={card.id} ref={(stand) => (stands.current[i] = stand)}>
          <mesh geometry={model.foot} material={model.feet[i]} castShadow receiveShadow />
          <mesh ref={(sheet) => (sheets.current[i] = sheet)} geometry={model.card} material={model.faces[i]} castShadow />
          <mesh ref={(mirror) => (mirrors.current[i] = mirror)} geometry={model.card} material={model.reflections[i]} />
        </group>)}
      </group>
    </group>
  );
}
