import type { Metadata } from "next";
import { Suspense } from "react";
import { EnrollFlow } from "./EnrollFlow";

export const metadata: Metadata = {
  title: "Enroll · Elite Swim Academy",
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

async function Flow({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  return <EnrollFlow initialSeason={one(sp.season)} initialProgram={one(sp.program)} />;
}

export default function EnrollPage({ searchParams }: PageProps<"/enroll">) {
  return (
    <Suspense fallback={<div className="flow-page"><div className="flow skeleton" /></div>}>
      <Flow searchParams={searchParams} />
    </Suspense>
  );
}
