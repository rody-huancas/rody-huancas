import { staticFiles } from "@/renderers/static-files";
import { writeOutput } from "@/utils/write-file";

staticFiles().forEach(writeOutput);
