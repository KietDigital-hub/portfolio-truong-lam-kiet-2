import type { ComponentType } from "react";
import type { Art } from "@/lib/art";
import Prologue from "./Prologue";
import Origin from "./Origin";
import Experience from "./Experience";
import Project from "./Project";
import Finale from "./Finale";

/** Đúng thứ tự với CHAPTERS trong lib/chapters.ts */
export const SCENES: ComponentType<{ art: Art }>[] = [Prologue, Origin, Experience, Project, Finale];
