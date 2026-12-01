export type ProjectType = "Library" | "CLI";

export interface Project {
  npm         : string;
  name        : string;
  type        : ProjectType;
  stack       : string;
  description : string;
  repo        : string;
  docs       ?: string;
}
