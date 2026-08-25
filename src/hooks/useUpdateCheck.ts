import { useState, useEffect } from 'react';
import { getVersion } from '@tauri-apps/api/app';

const LATEST_JSON_URL =
  'https://raw.githubusercontent.com/whoisthatlmao/Twosecure/main/releases/latest.json';

/**
 * Compare two semver strings (e.g. "0.2.7" vs "0.2.8").
 * Returns true if `remote` is strictly greater than `local`.
 */
function isNewerVersion(local: string, remote: string): boolean {
  const parse = (v: string) => v.replace(/^v/, '').split('.').map(Number);
  const [lMaj, lMin, lPatch] = parse(local);
  const [rMaj, rMin, rPatch] = parse(remote);
  if (rMaj !== lMaj) return rMaj > lMaj;
  if (rMin !== lMin) return rMin > lMin;
  return rPatch > lPatch;
}

interface UpdateInfo {
  hasUpdate: boolean;
  remoteVersion: string | null;
  notes: string | null;
}

/**
 * Fetches the latest.json from GitHub on mount and compares
 * the remote version against the running app version.
 */
export function useUpdateCheck(): UpdateInfo {
  const [info, setInfo] = useState<UpdateInfo>({
    hasUpdate: false,
    remoteVersion: null,
    notes: null,
  });

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      try {
        const [localVersion, res] = await Promise.all([
          getVersion(),
          fetch(LATEST_JSON_URL, { cache: 'no-store' }),
        ]);

        if (!res.ok || cancelled) return;

        const data = await res.json();
        const remoteVersion: string = data?.version ?? '';
        const notes: string = data?.notes ?? '';

        if (!cancelled && remoteVersion && isNewerVersion(localVersion, remoteVersion)) {
          setInfo({ hasUpdate: true, remoteVersion, notes });
        }
      } catch {
        // Silently fail – no network / GitHub unreachable
      }
    };

    check();
    return () => { cancelled = true; };
  }, []);

  return info;
}
