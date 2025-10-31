// import React from "react";

// export default function Manual4() {
//   return (
//     <div
//       className="p-3 overflow-auto"
//       style={{
//         maxHeight: "100vh",
//         fontSize: "0.9rem",
//         lineHeight: "1.4",
//         wordWrap: "break-word",
//       }}
//     >
//       <h1 className="h5 text-primary mb-3">
//         🧠 Experiment 4: Persistence & Startup Artifact Checks
//       </h1>

//       <h2 className="h6 text-uppercase text-secondary mt-4">🎯 Goal</h2>
//       <p className="text-muted">
//         Identify locations and mechanisms attackers often use to maintain persistence
//         on a Linux system after compromise or reboot.
//       </p>

//       <h2 className="h6 text-uppercase text-secondary mt-4">
//         ⚙️ Step-by-Step Instructions
//       </h2>

//       <ol className="ps-3">
//         <li className="mb-3">
//           <strong>Step 1 — Check user crontabs and system cron jobs:</strong>
//           <pre className="bg-light border rounded p-2 small text-break mt-2">
// {`crontab -l
// sudo ls -l /etc/cron.* /etc/crontab`}
//           </pre>
//           <p className="text-muted small">
//             Use <code>crontab -l</code> to view scheduled user jobs. Then, list all system-wide cron directories and scripts.
//             Look for unusual entries or scripts that don’t belong to the normal configuration.
//           </p>
//         </li>

//         <li className="mb-3">
//           <strong>Step 2 — Inspect systemd services for persistence:</strong>
//           <pre className="bg-light border rounded p-2 small text-break mt-2">
// {`systemctl list-unit-files --type=service | grep enabled
// sudo systemctl status suspicious.service`}
//           </pre>
//           <p className="text-muted small">
//             Lists all enabled services that start automatically. If you see a suspicious name, use <code>systemctl status</code> for details.
//           </p>
//         </li>

//         <li className="mb-3">
//           <strong>Step 3 — Review rc and init scripts:</strong>
//           <pre className="bg-light border rounded p-2 small text-break mt-2">
// {`sudo ls -l /etc/init.d /etc/rc.local`}
//           </pre>
//           <p className="text-muted small">
//             Some older systems still use <code>/etc/init.d</code> or <code>/etc/rc.local</code>. Check for unexpected or custom startup scripts.
//           </p>
//         </li>

//         <li className="mb-3">
//           <strong>Step 4 — Check user shell startup files:</strong>
//           <pre className="bg-light border rounded p-2 small text-break mt-2">
// {`ls -la ~/*.bashrc ~/*.profile ~/.bash_profile ~/.bash_login ~/.bash_logout`}
//           </pre>
//           <p className="text-muted small">
//             These files run automatically at login or shell start. Review them for suspicious commands, aliases, or script calls.
//           </p>
//         </li>

//         <li className="mb-3">
//           <strong>Step 5 — Search for suspicious SUID/SGID binaries:</strong>
//           <pre className="bg-light border rounded p-2 small text-break mt-2">
// {`sudo find / -perm /6000 -type f -exec ls -ld {} \\; 2>/dev/null`}
//           </pre>
//           <p className="text-muted small">
//             This finds files with SUID/SGID bits set — which can be used for privilege escalation.
//             Pay attention to binaries outside standard directories like <code>/bin</code> or <code>/usr/bin</code>.
//           </p>
//         </li>

//         <li className="mb-3">
//           <strong>Step 6 — Wrap up and close the lab:</strong>
//           <p className="text-muted small">
//             Once all areas are inspected and findings noted, click the <strong>×</strong> (close) button in your lab interface to finish.
//           </p>
//         </li>
//       </ol>

//       <h2 className="h6 text-uppercase text-secondary mt-4">
//         📘 Expected Learning Outcome
//       </h2>
//       <ul className="small text-muted">
//         <li>Understand where persistence mechanisms are typically placed.</li>
//         <li>Recognize how malicious scripts or services survive reboots.</li>
//         <li>Inspect crontabs, systemd units, and shell startup scripts for anomalies.</li>
//         <li>Detect potentially dangerous SUID/SGID files on disk.</li>
//       </ul>

//       <h2 className="h6 text-uppercase text-secondary mt-4">
//         ⚠️ Safety & Disclaimer
//       </h2>
//       <p className="text-muted small">
//         Do not modify, remove, or change file permissions during this experiment.
//         Always <strong>preserve evidence first</strong> — copy or document suspicious files before taking any action.
//         This exercise is for <strong>educational and training purposes only</strong>.
//       </p>
//     </div>
//   );
// }




import React from "react";

export default function Manual4() {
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
        🧠 Experiment 4: Persistence & Startup Artifact Checks
      </h1>

      <h2 className="h6 text-uppercase text-secondary mt-4">🎯 Goal</h2>
      <p className="text-muted">
        Identify locations and mechanisms attackers often use to maintain persistence
        on a Linux system after compromise or reboot.
      </p>

      <h2 className="h6 text-uppercase text-secondary mt-4">
        ⚙️ Step-by-Step Instructions
      </h2>

      <ol className="ps-3">
        <li className="mb-3">
          <strong>Step 1 — Check user crontabs and system cron jobs:</strong>
          <pre className="bg-light border rounded p-2 small text-break mt-2">
{`crontab -l
sudo ls -l /etc/cron.* /etc/crontab`}
          </pre>
          <p className="text-muted small">
            View scheduled user and system-wide cron jobs. Look for unusual or custom scripts.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 2 — Inspect systemd services for persistence:</strong>
          <pre className="bg-light border rounded p-2 small text-break mt-2">
{`systemctl list-unit-files --type=service | grep enabled
sudo systemctl status suspicious.service`}
          </pre>
          <p className="text-muted small">
            List all enabled systemd services and check any suspicious ones.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 3 — Review rc and init scripts:</strong>
          <pre className="bg-light border rounded p-2 small text-break mt-2">
{`sudo ls -l /etc/init.d /etc/rc.local`}
          </pre>
          <p className="text-muted small">
            Check for legacy init scripts or custom rc.local startup commands.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 4 — Check user shell startup files:</strong>
          <pre className="bg-light border rounded p-2 small text-break mt-2">
{`ls -la ~/*.bashrc ~/*.profile ~/.bash_profile ~/.bash_login ~/.bash_logout`}
          </pre>
          <p className="text-muted small">
            Inspect shell startup files that execute on login for hidden persistence.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 5 — Search for suspicious SUID/SGID binaries:</strong>
          <pre className="bg-light border rounded p-2 small text-break mt-2">
{`sudo find / -perm /6000 -type f -exec ls -ld {} \\; 2>/dev/null`}
          </pre>
          <p className="text-muted small">
            Locate files with SUID/SGID bits set, which can allow privilege escalation.
          </p>
        </li>

        <li className="mb-3">
          <strong>Step 6 — Wrap up and close the lab:</strong>
          <p className="text-muted small">
            Once all areas are inspected and findings noted, click the <strong>×</strong> (close) button in your lab interface to finish.
          </p>
        </li>
      </ol>

      <h2 className="h6 text-uppercase text-secondary mt-4">
        📘 Expected Learning Outcome
      </h2>
      <ul className="small text-muted">
        <li>Understand where persistence mechanisms are typically placed.</li>
        <li>Recognize how malicious scripts or services survive reboots.</li>
        <li>Inspect crontabs, systemd units, and shell startup scripts for anomalies.</li>
        <li>Detect potentially dangerous SUID/SGID files on disk.</li>
      </ul>

      <h2 className="h6 text-uppercase text-secondary mt-4">
        ⚠️ Safety & Disclaimer
      </h2>
      <p className="text-muted small">
        Do not modify, remove, or change file permissions during this experiment.
        Always <strong>preserve evidence first</strong> — copy or document suspicious files before taking any action.
        This exercise is for <strong>educational and training purposes only</strong>.
      </p>
    </div>
  );
}
