import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { projectPages } from "@/lib/projectPages";

const p = projectPages.find((x) => x.slug === "laadli-govindvan")!;
export const metadata: Metadata = { title: p.name, description: p.tagline };
export default function Page() { return <ProjectPage p={p} />; }
