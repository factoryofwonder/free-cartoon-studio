// Every character we have, one running number each. The number is how you talk about it ("take 347").
//   pictures:  node tools/characters.mjs src/characters/gallery.ts png <out> "set:<set>" 1200
//   sheets:    node tools/characters.mjs src/characters/gallery.ts sheet <out> <plan.json>
import type { Item } from "./page";
import { PEOPLE_A } from "./people-a";
import { PEOPLE_B } from "./people-b";
import { PEOPLE_NEW } from "./people-new";
import { onCard, EXTRA_BOX } from "./body";
import { CREATURES } from "./creatures";
import "./kept";
/** set → folder and title */
export const SETS: Record<string, [string, string]> = {
  bridge: ["people/00-bridge", "The bridge video"], pisa: ["people/01-pisa", "Leaning Tower of Pisa"], vasa: ["people/02-vasa", "Vasa ship"], gaillard: ["people/03-gaillard", "Chateau Gaillard"], microwave: ["people/04-microwave", "Microwave"], voyager: ["people/05-voyager", "Voyager"], penicillin: ["people/06-penicillin", "Penicillin"], gorilla: ["people/07-gorilla", "Gorilla scan"],
  shark: ["people/08-shark", "Greenland shark"], stepwell: ["people/09-stepwell", "Stepwell"], chicago: ["people/10-chicago", "Chicago"], mars: ["people/11-mars", "Mars rover"], pitch: ["people/12-pitch-drop", "Pitch drop"], otis: ["people/13-otis", "Otis lift"], violet: ["people/14-violet", "Violet"], citicorp: ["people/15-skyscraper", "Skyscraper"], howrah: ["people/16-howrah", "Howrah Bridge"], hubble: ["people/17-hubble", "Hubble"], crows: ["people/18-crows", "Crows"], hans: ["people/19-hans", "Clever Hans"], long: ["people/20-long-video", "Long video"],
  science: ["people/new-science", "Space and science"], work: ["people/new-work", "Jobs"], law: ["people/new-law", "Law and disguise"], past: ["people/new-history", "History"], sport: ["people/new-sport", "Sport"], life: ["people/new-life", "Everyday life and fun"],
  animals: ["animals", "Animals"], places: ["places", "Famous places"], machines: ["machines", "Machines and things"], everyday: ["everyday", "Weather, space, spooky, everyday"], story: ["story-things", "Story things"], things: ["story-things-kept", "Heroes of our Shorts"],
};
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const all: Item[] = [...[...PEOPLE_A, ...PEOPLE_B, ...PEOPLE_NEW].map((p) => ({ id: p.id, name: p.name, set: p.set, ...EXTRA_BOX, unit: 1, draw: onCard(p.look, p.pose) })), ...CREATURES];
const order = Object.keys(SETS);
all.sort((a, b) => order.indexOf(a.set) - order.indexOf(b.set)); // same set = same order as in the files
export const ITEMS: Item[] = all.map((c, i) => { const s = SETS[c.set]; if (!s) throw new Error("no folder for set " + c.set); return { ...c, no: i + 1, note: c.id, id: `${s[0]}/${String(i + 1).padStart(3, "0")}-${slug(c.name)}` }; });
