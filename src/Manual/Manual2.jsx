import React from "react";

export default function Manual2() {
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
        🧪 Experiment 2: Basic Log Analysis (auth, syslog, journal)
      </h1>

      <h2 className="h6 text-uppercase text-secondary mt-3">🎯 Goal</h2>
      <p className="text-muted small">
        Learn how to inspect and analyze authentication and system logs to identify login attempts,
        sudo usage, and potential suspicious activities.
      </p>

      <h2 className="h6 text-uppercase text-secondary mt-3">⚙️ Step-by-Step Instructions</h2>

      <ol className="ps-3">
        <li className="mb-3">
          <strong>Step 1 — View the authentication log:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo less /var/log/auth.log`}
          </pre>
          <p className="text-muted small">
            Opens the main authentication log where system login and sudo activity are recorded.
            Scroll using arrow keys and press <strong>q</strong> to exit.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 2 — Check for older rotated logs (if available):</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo zless /var/log/auth.log.*.gz`}
          </pre>
          <p className="text-muted small">
            Opens compressed rotated logs for older authentication entries. If no such files exist,
            that’s normal on newer setups.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 3 — View SSH service logs (systemd-based systems):</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo journalctl -u ssh -n 200`}
          </pre>
          <p className="text-muted small">
            Displays the last 200 lines of the SSH service log, showing when the SSH server started or stopped.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 4 — Alternative SSH log view (filtered by systemd unit):</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo journalctl _SYSTEMD_UNIT=sshd.service -n 200`}
          </pre>
          <p className="text-muted small">
            Another way to view logs related specifically to the SSH daemon.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 5 — Search for failed or invalid login attempts:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo grep -Ei 'failed|invalid|error' /var/log/auth.log`}
          </pre>
          <p className="text-muted small">
            Filters the authentication log for failed logins or invalid users — useful for identifying
            potential security incidents or brute-force attempts.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 6 — Search for all sudo command usage:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo grep -i 'sudo' /var/log/auth.log`}
          </pre>
          <p className="text-muted small">
            Lists all sudo entries — useful for auditing administrator activity.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 7 — Check recent successful logins:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`last -a | head`}
          </pre>
          <p className="text-muted small">
            Shows the most recent successful logins and system boots. The <code>-a</code> flag includes
            source host information.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 8 — Check recent failed login attempts:</strong>
          <pre className="bg-light border rounded p-2 small mt-2 text-break">
{`sudo lastb | head`}
          </pre>
          <p className="text-muted small">
            Displays recent failed login attempts (if <code>btmp</code> exists). Helps detect unauthorized access attempts.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 9 — Complete the lab:</strong>
          <p className="text-muted small">
            Review findings such as failed logins, sudo usage, and SSH restarts. Then click the{" "}
            <strong>×</strong> button in the top-right corner of your lab interface to close the lab.
          </p>
        </li>
      </ol>

      <h2 className="h6 text-uppercase text-secondary mt-3">📘 Expected Learning Outcome</h2>
      <ul className="small text-muted">
        <li>Understand how authentication logs store login and sudo activity.</li>
        <li>Identify failed login attempts and access patterns.</li>
        <li>Use <code>journalctl</code> and <code>grep</code> effectively for targeted searches.</li>
        <li>Correlate timestamps to detect suspicious behavior.</li>
      </ul>

      <h2 className="h6 text-uppercase text-secondary mt-3">⚠️ Disclaimer</h2>
      <p className="text-muted small">
        This is a <strong>simulation lab</strong> for educational and training purposes only. The data
        and logs you view are not from a live or production system. Do not perform real forensic
        investigations without authorization.
      </p>
    </div>
  );
}
