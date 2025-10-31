// // Exp4Lab.jsx
// import React, { useState, useRef, useEffect } from "react";
// import api from "../Services/api"; // <-- adjust path if needed

// export default function Exp4Lab() {
//   const [showTerminal, setShowTerminal] = useState(false);
//   const [command, setCommand] = useState("");
//   const [output, setOutput] = useState([]); // { type: 'cmd'|'out'|'err'|'info', text }
//   const [cwd, ] = useState("~");
//   const [busy, setBusy] = useState(false);
//   const outputRef = useRef(null);
//   const expNo = 4; // experiment number (static here; change if dynamic)

//   useEffect(() => {
//     if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
//   }, [output]);

//   const pushOutput = (type, text) =>
//     setOutput((prev) => [...prev, { type, text }]);

//   // Fetch and handle command from backend
//   const fetchCommandFromBackend = async (cmd) => {
//     try {
//       const res = await api.get(`/findcmd?cmd=${encodeURIComponent(cmd)}&expNo=${expNo}`);

//       if (res.data?.result) {
//         const out = res.data.result.output?.trim();
//         if (!out) pushOutput("out", "Command executed successfully (no output)");
//         else pushOutput("out", out);
//         return true;
//       }

//       if (res.data?.groupedByExperiment) {
//         const all = Object.values(res.data.groupedByExperiment).flat();
//         if (all.length > 0) {
//           const out = all[0].output?.trim();
//           if (!out) pushOutput("out", "Command executed successfully (no output)");
//           else pushOutput("out", out);
//           return true;
//         }
//       }

//       pushOutput("err", `bash: No results found for command: ${cmd}`);
//       return false;
//     } catch (err) {
//       if (err.response?.status === 404 || err.response?.data?.message?.includes("No results")) {
//         pushOutput("err", `bash: No results found for command: ${cmd}`);
//       } else {
//         pushOutput("err", `bash: ${err.response?.data?.message || err.message}`);
//       }
//       return false;
//     }
//   };

//   // Heuristic splitter for multi-commands
//   const heuristicSplit = (raw) => {
//     const trimmed = raw.trim();
//     const known = [
//       "echo",
//       "sleep",
//       "mkdir",
//       "cd",
//       "rm",
//       "ls",
//       "stat",
//       "find",
//       "touch",
//       "cat",
//       "mv",
//       "cp",
//       "grep",
//     ];
//     const pattern = `(?=(?:\\b(?:${known.join("|")})\\b))`;
//     const parts = trimmed.split(new RegExp(pattern, "i")).map((p) => p.trim()).filter(Boolean);
//     if (parts.length <= 1) return [trimmed];
//     return parts;
//   };

//   // Split by ; or && or heuristic
//   const splitIntoCommands = (raw) => {
//     const s = raw.trim();
//     if (!s) return [];
//     if (/[;]/.test(s) || /&&/.test(s)) {
//       return s.split(/;|&&/).map((c) => c.trim()).filter(Boolean);
//     }
//     return heuristicSplit(s);
//   };

//   const runCommandsSequentially = async (raw) => {
//     const parts = splitIntoCommands(raw);
//     if (!parts.length) return;

//     setBusy(true);
//     for (const p of parts) {
//       pushOutput("cmd", `┌─[root@parrot]─[${cwd}]`);
//       pushOutput("cmd", `└──╼ # ${p}`);

//       const t = p.trim();
//       if (t === "clear") {
//         setOutput([]);
//         continue;
//       }
//       if (t === "exit") {
//         setOutput([]);
//         setShowTerminal(false);
//         break;
//       }

//       await fetchCommandFromBackend(p);
//     }
//     setBusy(false);
//   };

//   const handleRunCommand = (cmdText) => {
//     if (!cmdText.trim()) return;
//     runCommandsSequentially(cmdText);
//     setCommand("");
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleRunCommand(command);
//     }
//   };

//   return (
//     <div
//       className="container-fluid p-4"
//       style={{
//         minHeight: "100vh",
//         background: "#2c3e50",
//         position: "relative",
//       }}
//     >
//       {/* ======= Linux desktop area ======= */}
//       <div className="d-flex flex-wrap align-items-start gap-4">
//         {/* Terminal icon */}
//         <div
//           className="text-center text-light"
//           role="button"
//           onClick={() => setShowTerminal(true)}
//         >
//           <div
//             className="rounded bg-dark d-flex align-items-center justify-content-center mb-1"
//             style={{
//               width: "80px",
//               height: "80px",
//               border: "2px solid #444",
//               cursor: "pointer",
//               fontSize: "2rem",
//             }}
//           >
//             <i className="bi bi-terminal"></i>
//           </div>
//           <div style={{ fontSize: "0.9rem" }}>Terminal</div>
//         </div>
//       </div>

//       {/* ======= Terminal window ======= */}
//       {showTerminal && (
//         <div
//           className="position-absolute shadow-lg border border-secondary rounded bg-black text-light"
//           style={{
//             top: "10%",
//             left: "10%",
//             width: "80%",
//             height: "70%",
//             zIndex: 100,
//             display: "flex",
//             flexDirection: "column",
//           }}
//         >
//           {/* Header */}
//           <div
//             className="bg-dark text-light d-flex justify-content-between align-items-center px-3 py-2 rounded-top"
//             style={{ borderBottom: "1px solid #555" }}
//           >
//             <strong>root@parrot:{cwd}</strong>
//             <div>
//               <button
//                 className="btn btn-sm btn-secondary me-2"
//                 onClick={() => setOutput([])}
//               >
//                 Clear
//               </button>
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => {
//                   setOutput([]);
//                   setShowTerminal(false);
//                 }}
//               >
//                 ×
//               </button>
//             </div>
//           </div>

//           {/* Output area */}
//           <div
//             ref={outputRef}
//             className="flex-grow-1 p-3"
//             style={{
//               overflowY: "auto",
//               fontFamily: "monospace",
//               backgroundColor: "black",
//             }}
//           >
//             {output.length === 0 && (
//               <div className="text-secondary">
//                 ┌─[root@parrot]─[~]
//                 <br />
//                 └──╼ # Welcome! Type a command below.
//               </div>
//             )}
//             {output.map((item, index) => (
//               <pre
//                 key={index}
//                 className={`mb-0 ${
//                   item.type === "err"
//                     ? "text-danger"
//                     : item.type === "cmd"
//                     ? "text-info"
//                     : item.type === "out"
//                     ? "text-light"
//                     : "text-warning"
//                 }`}
//                 style={{ whiteSpace: "pre-wrap" }}
//               >
//                 {item.text}
//               </pre>
//             ))}
//           </div>

//           {/* Input area */}
//           <div className="p-2 bg-dark border-top border-secondary">
//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 handleRunCommand(command);
//               }}
//             >
//               <div className="d-flex align-items-center">
//                 <span
//                   className="text-success me-2"
//                   style={{ fontFamily: "monospace" }}
//                 >
//                   └──╼ #
//                 </span>
//                 <input
//                   type="text"
//                   className="form-control bg-black text-light border-0"
//                   placeholder="Type command..."
//                   value={command}
//                   onChange={(e) => setCommand(e.target.value)}
//                   onKeyDown={handleKeyDown}
//                   disabled={busy}
//                   style={{
//                     fontFamily: "monospace",
//                     outline: "none",
//                     boxShadow: "none",
//                   }}
//                   autoFocus
//                 />
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// Exp4Lab.jsx
import React, { useState, useRef, useEffect } from "react";
import api from "../Services/api"; // <-- adjust path if needed

export default function Exp4Lab() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState([]); // { type: 'cmd'|'out'|'err'|'info', text }
  const [cwd] = useState("~");
  const [busy, setBusy] = useState(false);
  const outputRef = useRef(null);
  const expNo = 4; // experiment number (static here; change if dynamic)

  useEffect(() => {
    if (outputRef.current)
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [output]);

  const pushOutput = (type, text) =>
    setOutput((prev) => [...prev, { type, text }]);

  // Fetch and handle command from backend
  const fetchCommandFromBackend = async (cmd) => {
    try {
      const res = await api.get(
        `/findcmd?cmd=${encodeURIComponent(cmd)}&expNo=${expNo}`
      );

      if (res.data?.result) {
        const out = res.data.result.output?.trim();
        if (!out) pushOutput("out", "Command executed successfully (no output)");
        else pushOutput("out", out);
        return true;
      }

      if (res.data?.groupedByExperiment) {
        const all = Object.values(res.data.groupedByExperiment).flat();
        if (all.length > 0) {
          const out = all[0].output?.trim();
          if (!out) pushOutput("out", "Command executed successfully (no output)");
          else pushOutput("out", out);
          return true;
        }
      }

      pushOutput("err", `bash: No results found for command: ${cmd}`);
      return false;
    } catch (err) {
      if (err.response?.status === 404 || err.response?.data?.message?.includes("No results")) {
        pushOutput("err", `bash: No results found for command: ${cmd}`);
      } else {
        pushOutput("err", `bash: ${err.response?.data?.message || err.message}`);
      }
      return false;
    }
  };

  // 🔹 Split input into commands — only split by line breaks
  // and special handling for multiple 'sudo'
  const splitIntoCommands = (raw) => {
    const s = raw.trim();
    if (!s) return [];

    // Split only when user uses newline (Shift+Enter or multiline paste)
    const lineSplit = s.split(/\r?\n+/).map((line) => line.trim()).filter(Boolean);
    if (lineSplit.length > 1) return lineSplit;

    // Handle multiple 'sudo' in one line
    const sudoParts = s.split(/\b(sudo)\b/);
    if (sudoParts.length > 3) {
      let rebuilt = [];
      let buffer = "";
      let sudoCount = 0;

      for (let i = 0; i < sudoParts.length; i++) {
        const part = sudoParts[i];
        if (part === "sudo") {
          sudoCount++;
          if (sudoCount === 1) {
            buffer += part; // keep first sudo in same line
          } else {
            if (buffer.trim()) rebuilt.push(buffer.trim());
            buffer = "sudo";
          }
        } else {
          buffer += part;
        }
      }

      if (buffer.trim()) rebuilt.push(buffer.trim());
      return rebuilt;
    }

    // Otherwise, return as a single command
    return [s];
  };

  // Run commands sequentially
  const runCommandsSequentially = async (raw) => {
    const parts = splitIntoCommands(raw);
    if (!parts.length) return;

    setBusy(true);
    for (const p of parts) {
      pushOutput("cmd", `┌─[root@parrot]─[${cwd}]`);
      pushOutput("cmd", `└──╼ # ${p}`);

      const t = p.trim();
      if (t === "clear") {
        setOutput([]);
        continue;
      }
      if (t === "exit") {
        setOutput([]);
        setShowTerminal(false);
        break;
      }

      await fetchCommandFromBackend(p);
    }
    setBusy(false);
  };

  const handleRunCommand = (cmdText) => {
    if (!cmdText.trim()) return;
    runCommandsSequentially(cmdText);
    setCommand("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleRunCommand(command);
    }
  };

  return (
    <div
      className="container-fluid p-4"
      style={{
        minHeight: "100vh",
        background: "#2c3e50",
        position: "relative",
      }}
    >
      {/* ======= Linux desktop area ======= */}
      <div className="d-flex flex-wrap align-items-start gap-4">
        {/* Terminal icon */}
        <div
          className="text-center text-light"
          role="button"
          onClick={() => setShowTerminal(true)}
        >
          <div
            className="rounded bg-dark d-flex align-items-center justify-content-center mb-1"
            style={{
              width: "80px",
              height: "80px",
              border: "2px solid #444",
              cursor: "pointer",
              fontSize: "2rem",
            }}
          >
            <i className="bi bi-terminal"></i>
          </div>
          <div style={{ fontSize: "0.9rem" }}>Terminal</div>
        </div>
      </div>

      {/* ======= Terminal window ======= */}
      {showTerminal && (
        <div
          className="position-absolute shadow-lg border border-secondary rounded bg-black text-light"
          style={{
            top: "10%",
            left: "10%",
            width: "80%",
            height: "70%",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div
            className="bg-dark text-light d-flex justify-content-between align-items-center px-3 py-2 rounded-top"
            style={{ borderBottom: "1px solid #555" }}
          >
            <strong>root@parrot:{cwd}</strong>
            <div>
              <button
                className="btn btn-sm btn-secondary me-2"
                onClick={() => setOutput([])}
              >
                Clear
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => {
                  setOutput([]);
                  setShowTerminal(false);
                }}
              >
                ×
              </button>
            </div>
          </div>

          {/* Output area */}
          <div
            ref={outputRef}
            className="flex-grow-1 p-3"
            style={{
              overflowY: "auto",
              fontFamily: "monospace",
              backgroundColor: "black",
            }}
          >
            {output.length === 0 && (
              <div className="text-secondary">
                ┌─[root@parrot]─[~]
                <br />
                └──╼ # Welcome! Type a command below.
              </div>
            )}
            {output.map((item, index) => (
              <pre
                key={index}
                className={`mb-0 ${
                  item.type === "err"
                    ? "text-danger"
                    : item.type === "cmd"
                    ? "text-info"
                    : item.type === "out"
                    ? "text-light"
                    : "text-warning"
                }`}
                style={{ whiteSpace: "pre-wrap" }}
              >
                {item.text}
              </pre>
            ))}
          </div>

          {/* Input area */}
          <div className="p-2 bg-dark border-top border-secondary">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRunCommand(command);
              }}
            >
              <div className="d-flex align-items-center">
                <span
                  className="text-success me-2"
                  style={{ fontFamily: "monospace" }}
                >
                  └──╼ #
                </span>
                <input
                  type="text"
                  className="form-control bg-black text-light border-0"
                  placeholder="Type command..."
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={busy}
                  style={{
                    fontFamily: "monospace",
                    outline: "none",
                    boxShadow: "none",
                  }}
                  autoFocus
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
