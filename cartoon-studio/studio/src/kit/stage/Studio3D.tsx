// One three.js world, posed for every frame, played by Remotion.
// The picture is finished in this order: contact shadows, ink lines, lens blur, bloom, tone map, colours, smooth edges.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { EffectPass, FXAAEffect, BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit, Q } from "./world";
import { N8AOPostPass } from "n8ao";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import { Kit } from "./real";
import { overlay } from "./stage";
import { VIEW } from "./view";
import { play } from "./story";
import { SHORTS } from "../../shorts";
Q.cards = (getInputProps() as { cards?: number }).cards ?? 1;
/** ink and blur sizes are px of a picture that is 1920 high */
const PX = () => 1920 / VIEW.h;

const makeBloom = () => { const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), mip = b.mipmapBlurPass, set = mip.setSize.bind(mip); mip.setSize = (w: number, h: number) => set(Math.round((VIEW.h * w) / Math.max(h, 1)), VIEW.h); return b; };
const useKit = () => { const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("studio kit")); useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h]); return kit; };
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
const Inner: React.FC<{ kit: Kit }> = ({ kit }) => {
  const f = useCurrentFrame(), { camera, scene, gl } = useThree(), world = useMemo(() => new World(kit, gl), [kit, gl]), cam = camera as THREE.PerspectiveCamera;
  const fx = useMemo(() => ({
    ao: (() => { const a = new N8AOPostPass(scene, camera), c = a.configuration as Record<string, unknown>; Object.assign(c, { aoRadius: 0.42, distanceFalloff: 0.7, intensity: 2.6, halfRes: true, depthAwareUpsampling: true, gammaCorrection: false, transparencyAware: false, aoSamples: 16, denoiseSamples: 8, denoiseRadius: 10 }); (c.color as THREE.Color).set("#140c2c"); return a; })(),
    ink: new InkPass(scene, cam, { color: "#1b1230", strength: 0.9, widthNear: 2.5 * PX(), widthFar: 1.5 * PX(), distNear: 2.5, distFar: 14, creaseScale: 0.55, concaveGain: 0.25, fadeNear: 24, fadeFar: 46 }),
    lens: new LensBlur({ maxCoC: 24 * PX(), nearScale: 1.2 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day), aa: new EffectPass(camera, new FXAAEffect()),
  }), [camera, scene, cam]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const post = useMemo(() => (<EffectComposer multisampling={4}><primitive object={fx.ao} dispose={null} /><primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} /><primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} /><primitive object={fx.aa} dispose={null} /></EffectComposer>), [fx]);
  const c = world.update(f, cam, scene); noInkFallback(world.root); cam.getWorldDirection(fwd); fpt.set(...c.look); fx.lens.focus = c.focus > 0 ? c.focus : Math.max(0.3, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = c.blur * PX(); fx.lens.band = c.band ?? 0.2; gradeFor(fx.grade, "day");
  return (<><primitive object={world.root} dispose={null} />{post}</>);
};
/** the words (drawn by the stage together with the picture) */
const Over: React.FC = () => <div style={{ position: "absolute", inset: 0 }} ref={(e) => { if (e && !e.firstChild) e.appendChild(overlay()); }} />;
export const Studio3D: React.FC<{ short: string }> = ({ short }) => { play(SHORTS.find((s) => s.id === short)!); const kit = useKit(), text = (getInputProps() as { text?: boolean }).text !== false; if (!kit) return null; return (
  <AbsoluteFill style={{ background: "#8fd0fa" }}>
    <ThreeCanvas width={VIEW.w} height={VIEW.h} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.15, far: 1600 }}><Inner kit={kit} /></ThreeCanvas>
    {text && <Over />}
  </AbsoluteFill>); };
