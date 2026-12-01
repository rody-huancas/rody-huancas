import bannerData from "@/data/banner.json";
import featuredData from "@/data/featured.json";
import headingsData from "@/data/headings.json";
import iconsData from "@/data/icons.json";
import linksData from "@/data/links.json";
import projectsData from "@/data/projects.json";
import workData from "@/data/work.json";

import type { Banner } from "@/types/banner";
import type { Featured } from "@/types/featured";
import type { Heading } from "@/types/heading";
import type { Icon, LinkButton } from "@/types/link";
import type { Project } from "@/types/project";
import type { Job } from "@/types/work";

export const banner   : Banner               = bannerData;
export const featured : Featured             = featuredData;
export const headings : Heading[]            = headingsData;
export const icons    : Record<string, Icon> = iconsData;
export const links    : LinkButton[]         = linksData;
export const jobs     : Job[]                = workData;
export const projects                        = projectsData as Project[];
