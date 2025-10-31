import React from "react";

export default function Manual3() {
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
        🧩 Experiment 3: Live System & Process Inspection
      </h1>

      <h2 className="h6 text-uppercase text-secondary mt-3">🎯 Goal</h2>
      <p className="text-muted small">
        Examine running processes, check open network connections, and identify potentially
        suspicious system activity.
      </p>

      <h2 className="h6 text-uppercase text-secondary mt-3">⚙️ Step-by-Step Instructions</h2>

      <ol className="ps-3">
        <li className="mb-3">
          <strong>Step 1 — View all running processes and their hierarchy:</strong>

          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`ps auxf | less`}
          </pre>
          <p className="text-muted small mb-2">
            Lists active processes in a tree format. Scroll with arrow keys, press <strong>q</strong> to exit.
          </p>

          <pre className="bg-light border rounded p-2 small text-break">
{`pstree -p`}
          </pre>
          <p className="text-muted small">
            Shows parent–child relationships with PIDs for better visualization.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 2 — Check listening ports and active network connections:</strong>

          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`ss -tulpen`}
          </pre>
          <p className="text-muted small mb-2">
            Lists listening sockets (with process & user info).
          </p>

          <pre className="bg-light border rounded p-2 small text-break">
{`ss -tupn`}
          </pre>
          <p className="text-muted small">
            Shows active TCP/UDP connections and the owning process.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 3 — Identify which process opened a specific socket or file:</strong>

          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo lsof -iTCP -sTCP:LISTEN -P -n`}
          </pre>
          <p className="text-muted small mb-2">
            Lists processes currently listening on TCP ports (command, PID, port).
          </p>

          <pre className="bg-light border rounded p-2 small text-break">
{`sudo lsof -p <PID>`}
          </pre>
          <p className="text-muted small">
            Replace <code>&lt;PID&gt;</code> to list all files (and sockets) opened by that process.
            Example: <code>sudo lsof -p 1317</code>
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 4 — Create a memory dump of a suspicious process (for later analysis):</strong>

          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo apt install -y gdb`}
          </pre>
          <p className="text-muted small mb-2">
            Install GNU debugger if not already present.
          </p>

          <pre className="bg-light border rounded p-2 small text-break">
{`sudo gcore -o /tmp/procdump <PID>`}
          </pre>
          <p className="text-muted small">
            Dumps process memory to <code>/tmp/procdump.&lt;PID&gt;</code>. Replace <code>&lt;PID&gt;</code> accordingly.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 5 — Finish the lab:</strong>
          <p className="text-muted small">
            Review the commands you ran and note which processes and ports were active. When finished,
            click the <strong>×</strong> (close) button in your lab interface to end the session.
          </p>
        </li>
      </ol>

      <h2 className="h6 text-uppercase text-secondary mt-3">📘 Expected Learning Outcome</h2>
      <ul className="small text-muted">
        <li>Correlate PIDs with binaries and network activity.</li>
        <li>Detect suspicious processes and open connections.</li>
        <li>Use <code>lsof</code> and <code>ss</code> effectively for live inspection.</li>
        <li>Generate process memory dumps safely using <code>gcore</code>.</li>
      </ul>

      <h2 className="h6 text-uppercase text-secondary mt-3">⚠️ Safety & Disclaimer</h2>
      <p className="text-muted small">
        Avoid killing or modifying live processes unless you understand their function. Collect evidence first
        using safe commands like <code>lsof</code> and <code>gcore</code>. This is a <strong>simulation lab</strong>
        for training and educational purposes only.
      </p>
    </div>
  );
}
