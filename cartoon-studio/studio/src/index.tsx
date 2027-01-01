import React from "react";
import { Composition, registerRoot } from "remotion";
import { Studio3D } from "./kit/stage/Studio3D";
import { framesOf, FPS } from "./kit/stage/story";
import { SHORTS } from "./shorts";
registerRoot(() => <>{SHORTS.map((s) => <Composition key={s.id} id={s.id} component={Studio3D} defaultProps={{ short: s.id }} durationInFrames={framesOf(s)} fps={FPS} width={s.size[0]} height={s.size[1]} />)}</>);
