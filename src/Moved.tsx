/* Finance Path's last release (2026-11-28): it moved into Knowledge Hub as its Finance section, which syncs with the
   same encrypted gist. This screen replaces the app. On a device that syncs, it sends this device's last changes
   once (the usual merge, newest edit per item wins, so nothing newer in the hub is overwritten), then never writes
   again (localStorage financePath.finalSync). A device that never synced can save an encrypted backup to import there. */
import { useEffect, useState } from "react";
import { BackupSection } from "./components/DataSheet";
import { syncNow, useSyncStatus } from "./state/sync";

const HUB = "https://itzik-a.github.io/knowledge-path/#finance";
const DONE = "financePath.finalSync";

type Last = "sending" | "sent" | "none" | "failed";

export function Moved() {
  const s = useSyncStatus();
  const [last, setLast] = useState<Last>(() => (localStorage.getItem(DONE) ? "sent" : s.kind === "off" ? "none" : "sending"));
  useEffect(() => {
    if (last !== "sending") return;
    if (s.kind === "locked") { setLast("failed"); return; }
    void syncNow(true).then(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (last !== "sending") return;
    if (s.kind === "ok") { localStorage.setItem(DONE, String(Date.now())); setLast("sent"); }
    else if (s.kind === "error" || s.kind === "offline" || s.kind === "locked") setLast("failed");
  }, [s.kind, last]);

  return (
    <main className="moved">
      <img src="./icon.svg" alt="" width={56} height={56} />
      <h1 className="display">Finance Path moved to Knowledge Hub</h1>
      <p className="muted">
        Everything is in Knowledge Hub's <b>Finance</b> section now, behind a PIN, syncing with the same encrypted gist.
        This app no longer changes anything; you can remove it from the Home Screen or the Dock.
      </p>
      <a className="btn primary" href={HUB}>Open Knowledge Hub</a>
      <div className="card moved-card">
        {last === "sent" ? <p className="small">This device's last changes are in the gist, so Knowledge Hub has them.</p>
          : last === "sending" ? <p className="small" role="status">Sending this device's last changes to the gist…</p>
          : last === "failed" ? (
            <p className="small">
              This device's last changes couldn't be sent ({s.text}). Open this app again when you're online, or save a backup below and
              import it in Knowledge Hub → Finance settings → Backup.
            </p>
          ) : (
            <p className="small">
              This device didn't sync. In this same browser, setting Finance up in Knowledge Hub offers to start from this data. Elsewhere,
              save a backup and import it in Knowledge Hub → Finance settings → Backup.
            </p>
          )}
        {last !== "sent" && <BackupSection />}
      </div>
    </main>
  );
}
