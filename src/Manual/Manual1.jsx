import React from "react";

export default function Manual1() {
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
        🧪 Experiment 1: File Metadata & Simple Timeline
      </h1>

      <h2 className="h6 text-uppercase text-secondary mt-3">🎯 Goal</h2>
      <p className="text-muted small">
        Understand how file timestamps work and how to build a simple timeline
        showing when files were created or modified.
      </p>

      <h2 className="h6 text-uppercase text-secondary mt-3">⚙️ Step-by-Step Instructions</h2>

      <ol className="ps-3">
        <li className="mb-3">
          <strong>Step 1 — Create a test directory and move into it:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`mkdir ~/forensic_test && cd ~/forensic_test`}
          </pre>
          <p className="text-muted small">
            Creates a folder named <code>forensic_test</code> in your home
            directory and switches you into it.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 2 — Create and modify test files:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`echo hello > a.txt
sleep 1
echo world > b.txt
sleep 1
echo again >> a.txt`}
          </pre>
          <p className="text-muted small">
            These commands create two files (<code>a.txt</code> and <code>b.txt</code>)
            and modify them with time gaps so each has distinct timestamps.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 3 — View file metadata (timestamps, permissions, inode):</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`ls -l --time=atime
stat a.txt`}
          </pre>
          <p className="text-muted small">
            <code>ls</code> shows access times, and <code>stat</code> gives detailed
            metadata such as access, modification, and change times.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 4 — Build a simple timeline (sorted by modification time):</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`find . -type f -printf '%TY-%Tm-%Td %TH:%TM:%TS %p\\n' | sort`}
          </pre>
          <p className="text-muted small">
            Prints modification times for each file and sorts them chronologically,
            giving you a simple timeline of file changes.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 5 — Analyze and complete the experiment:</strong>
          <p className="text-muted small">
            Review timestamps shown by each command and note how{" "}
            <strong>atime</strong>, <strong>mtime</strong>, and{" "}
            <strong>ctime</strong> differ based on your actions.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 6 — Close the lab:</strong>
          <p className="text-muted small">
            After completing all commands and observations, click the{" "}
            <strong>×</strong> button at the top-right corner of the lab interface
            to close the session.
          </p>
        </li>
      </ol>

      <h2 className="h6 text-uppercase text-secondary mt-3">📘 Expected Learning Outcome</h2>
      <ul className="small text-muted">
        <li>Understand differences between atime, mtime, and ctime.</li>
        <li>Identify when files were created, accessed, or modified.</li>
        <li>Interpret metadata using <code>stat</code> and <code>ls</code>.</li>
        <li>Generate a simple sorted file timeline using <code>find</code>.</li>
      </ul>
    </div>
  );
}
