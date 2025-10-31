import React from "react";

export default function Manual5() {
  return (
    <div
      className="p-3 overflow-auto"
      style={{
        maxHeight: "100vh",
        fontSize: "0.9rem",
        lineHeight: "1.4",
        wordWrap: "break-word",
      }}
    >
      <h1 className="h5 text-primary mb-3">
        🧪 Experiment 5: Bash History & Command Tracing Analysis
      </h1>

      <h2 className="h6 text-uppercase text-secondary mt-4">🎯 Goal</h2>
      <p className="text-muted">
        Learn how to extract, interpret, and correlate user shell history and system logs to reconstruct
        what actions were performed on a host and when — an essential incident response skill.
      </p>

      <h2 className="h6 text-uppercase text-secondary mt-4">⚙️ Step-by-Step Instructions</h2>

      <ol className="ps-3">
        <li className="mb-3">
          <strong>Step 1 — List history files for all users:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`# Find per-user history files
sudo find /home -name '.*history' -type f -ls
sudo find /home -type f -name '.bash_history' -o -name '.*history' -ls`}
          </pre>
          <p className="text-muted small mb-1">
            Look under home directories for common history filenames. Note file ownership and modification times — these help build a timeline.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 2 — View a user's bash history:</strong>
          <pre className="bg-light border rounded p-2 small text-break">
{`cat ~/.bash_history | less
sudo cat /home/username/.bash_history | less`}
          </pre>
          <p className="text-muted small">
            Bash history may not include timestamps and might be incomplete.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 3 — Check or enable timestamp formatting:</strong>
          <pre className="bg-light border rounded p-2 small text-break">
{`echo $HISTTIMEFORMAT
export HISTTIMEFORMAT='%F %T '
history`}
          </pre>
          <p className="text-muted small">
            This adds readable timestamps for the current session’s history output.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 4 — Correlate shell history with sudo/auth logs:</strong>
          <pre className="bg-light border rounded p-2 small text-break">
{`sudo grep -i "COMMAND=" /var/log/auth.log | less
sudo grep -i "session opened" /var/log/auth.log | less

(last -F | head; echo; history; echo; sudo grep -i "sudo" /var/log/auth.log) > ~/forensic_test/activity_timeline.txt
less ~/forensic_test/activity_timeline.txt`}
          </pre>
          <p className="text-muted small">
            Combine <code>last</code>, <code>history</code>, and <code>auth.log</code> to reconstruct “who did what and when.”
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 5 — Search for suspicious commands:</strong>
          <pre className="bg-light border rounded p-2 small text-break">
{`grep -Ei 'wget|curl|nc|bash|chmod|rm -rf|scp|rsync|python|perl' ~/.bash_history
grep -Ei 'aircrack|airmon|airodump|crunch' ~/.bash_history`}
          </pre>
          <p className="text-muted small">
            Adjust regexes to your environment. Flag any exfiltration or hacking tools.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 6 — Preserve evidence:</strong>
          <pre className="bg-light border rounded p-2 small text-break">
{`sudo mkdir -p ~/forensics/{evidence,analysis,mnt,recovered}
sudo dc3dd if=/dev/sda1 of=~/forensics/evidence/disk_image.dd hash=sha256 bs=4M status=progress
sha256sum ~/forensics/evidence/disk_image.dd | tee ~/forensics/evidence/disk_image.sha256`}
          </pre>
          <p className="text-muted small">
            Always hash and document evidence. Work on copies only.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 7 — Wrap up & reporting:</strong>
          <p className="text-muted small">
            Summarize timestamps, accounts, and suspicious activity in a reproducible report.
          </p>
        </li>
      </ol>

      <h2 className="h6 text-uppercase text-secondary mt-4">📘 Expected Learning Outcome</h2>
      <ul className="small text-muted">
        <li>Locate and interpret bash history files.</li>
        <li>Understand bash history limitations.</li>
        <li>Correlate shell history with system logs.</li>
        <li>Identify suspicious commands and artifacts.</li>
        <li>Preserve evidence and document the process.</li>
      </ul>

      <h2 className="h6 text-uppercase text-secondary mt-4">⚠️ Safety & Disclaimer</h2>
      <p className="text-muted small">
        Do not modify original files. Work on copies or read-only mounts. Use least privilege and document every action.
        This exercise is for <strong>educational purposes only</strong>.
      </p>
    </div>
  );
}
