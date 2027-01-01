import { PEOPLE_A } from "../../characters/people-a"; import { PEOPLE_B } from "../../characters/people-b"; import { PEOPLE_NEW } from "../../characters/people-new";
import type { Pose } from "../../characters/body";
export type { Pose } from "../../characters/body";
export { look } from "../flat/kit";
const ALL = [...PEOPLE_A, ...PEOPLE_B, ...PEOPLE_NEW], P = new Map(ALL.map((p) => [p.id, p.pose] as const));
/** what a library person does and holds in its own picture */
export const poseOf = (id: string): Pose => P.get(id) ?? {};
export const IDS = PEOPLE_NEW.map((p) => p.id);
