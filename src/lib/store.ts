import fs from "fs/promises";
import path from "path";
import { INITIAL_STORE } from "@/data/seed";
import { SiteStore } from "@/types";

const LOCAL_DATA_PATH = path.join(process.cwd(), "data", "store.json");
const TMP_DATA_PATH = "/tmp/crown-virsa-store.json";

let memoryStore: SiteStore | null = null;

async function resolveReadablePath(): Promise<string | null> {
  for (const p of [LOCAL_DATA_PATH, TMP_DATA_PATH]) {
    try {
      await fs.access(p);
      return p;
    } catch {
      // try next
    }
  }
  return null;
}

export async function readStore(): Promise<SiteStore> {
  if (memoryStore) {
    return memoryStore;
  }

  const existingPath = await resolveReadablePath();
  if (existingPath) {
    try {
      const raw = await fs.readFile(existingPath, "utf-8");
      const parsed = JSON.parse(raw) as Partial<SiteStore>;
      memoryStore = {
        ...structuredClone(INITIAL_STORE),
        enquiries: Array.isArray(parsed.enquiries)
          ? parsed.enquiries
          : INITIAL_STORE.enquiries,
      };
      return memoryStore;
    } catch {
      // fall back to initial store
    }
  }

  memoryStore = structuredClone(INITIAL_STORE);
  return memoryStore;
}

export async function writeStore(next: SiteStore): Promise<void> {
  memoryStore = next;
  const serialized = JSON.stringify(next, null, 2);

  // Try local project data directory first; if read-only (e.g. Vercel serverless), fall back to /tmp
  try {
    await fs.mkdir(path.dirname(LOCAL_DATA_PATH), { recursive: true });
    await fs.writeFile(LOCAL_DATA_PATH, serialized, "utf-8");
    return;
  } catch {
    try {
      await fs.writeFile(TMP_DATA_PATH, serialized, "utf-8");
    } catch {
      // Keep in-memory store if filesystem is completely locked
    }
  }
}
