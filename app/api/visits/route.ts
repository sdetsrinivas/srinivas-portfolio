import { handleVisit } from "./handler.mjs";
import { totals } from "./store.mjs";

export const runtime = "nodejs";

export function POST(request: Request) {
  return handleVisit(request, async (source: string | null) => {
    const counts: Record<string, number> = await totals(source);
    return Object.values(counts).reduce((sum, count) => sum + count, 0);
  });
}
