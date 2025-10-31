import React, { useState } from "react";
import api from "../Services/api";

export default function CommandManager() {
  const [expNo, setExpNo] = useState("");
  const [cmdNo, setCmdNo] = useState("");
  const [cmd, setCmd] = useState("");
  const [output, setOutput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [singleCommand, setSingleCommand] = useState(null);
  const [cmdResult, setCmdResult] = useState(null);
  const [searchResults, setSearchResults] = useState({});
  const [message, setMessage] = useState("");

  /** ➕ Add Command */
  const handleAddCommand = async () => {
    try {
      const res = await api.post("/addcmd", { expNo, cmd, output });
      setMessage(` ${res.data.message}`);
      setCmd("");
      setOutput("");
    } catch (err) {
      setMessage(` ${err.response?.data?.message || err.message}`);
    }
  };

  /** 🔍 Fetch specific command */
  const handleFetchCommand = async () => {
    try {
      const res = await api.get(`/fetchcmd/${expNo}/${cmdNo}`);
      setSingleCommand(res.data.result || res.data.command);
      setMessage("");
    } catch (err) {
      setSingleCommand(null);
      setMessage(` ${err.response?.data?.message || "Command not found"}`);
    }
  };

  /** 🔎 Fetch result by ExpNo + Cmd */
  const handleFetchResultByExpAndCmd = async () => {
    try {
      if (!expNo || !cmd) {
        setMessage("Please enter both Experiment No and Command");
        return;
      }
      const res = await api.get(`/findcmd?cmd=${cmd}&expNo=${expNo}`);
      if (res.data.result) {
        setCmdResult(res.data.result);
        setSearchResults({});
        setMessage("Result found");
        return;
      }
      if (res.data.groupedByExperiment) {
        const allResults = Object.values(res.data.groupedByExperiment).flat();
        setCmdResult(allResults[0]);
        setSearchResults(res.data.groupedByExperiment);
        setMessage(`Multiple results found for ${cmd}`);
        return;
      }
      setCmdResult(null);
      setMessage("No result found");
    } catch (err) {
      setCmdResult(null);
      setMessage(`${err.response?.data?.message || "Error fetching result"}`);
    }
  };

  /** 🔎 Search all commands */
  const handleSearch = async () => {
    try {
      const res = await api.get(`/findcmd?cmd=${searchTerm}`);
      if (res.data.groupedByExperiment) {
        setSearchResults(res.data.groupedByExperiment);
        setMessage("");
      } else if (res.data.result) {
        setSearchResults({ [res.data.result.expNo]: [res.data.result] });
      } else {
        setSearchResults({});
        setMessage("No results found");
      }
    } catch (err) {
      setSearchResults({});
      setMessage(`${err.response?.data?.message || "Error fetching results"}`);
    }
  };

  /** 🗑️ Delete command */
  const handleDelete = async (id) => {
    try {
      const res = await api.delete(`/removecmd/${id}`);
      setMessage(` ${res.data.message}`);
      handleSearch();
    } catch (err) {
      setMessage(`${err.response?.data?.message || "Error deleting command"}`);
    }
  };

  return (
    <div className="container my-5">
      <br /><br /><br />
      <div className="card shadow-sm p-4">
        <h2 className="text-primary mb-3">⚙️ Command Manager</h2>

        {message && (
          <div
            className={`alert ${
              message.startsWith("❌") ? "alert-danger" : "alert-success"
            }`}
          >
            {message}
          </div>
        )}

        {/* ADD COMMAND */}
        <div className="card mb-4 border-0 bg-light p-3">
          <h5>➕ Add Command</h5>
          <div className="row g-2 mt-2">
            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Experiment No"
                value={expNo}
                onChange={(e) => setExpNo(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Command"
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Output"
                value={output}
                onChange={(e) => setOutput(e.target.value)}
              />
            </div>
            <div className="col-md-1 d-grid">
              <button className="btn btn-success" onClick={handleAddCommand}>
                Add
              </button>
            </div>
          </div>
        </div>

        {/* FETCH BY EXP & CMD NO */}
        <div className="card mb-4 border-0 bg-light p-3">
          <h5>🔍 Fetch Command by ExpNo & CmdNo</h5>
          <div className="row g-2 mt-2">
            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Experiment No"
                value={expNo}
                onChange={(e) => setExpNo(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Command No"
                value={cmdNo}
                onChange={(e) => setCmdNo(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button className="btn btn-primary" onClick={handleFetchCommand}>
                Fetch
              </button>
            </div>
          </div>

          {singleCommand && (
            <div className="alert alert-secondary mt-3">
              <p><strong>Exp No:</strong> {singleCommand.expNo}</p>
              <p><strong>Cmd No:</strong> {singleCommand.cmdNo}</p>
              <p><strong>Cmd:</strong> {singleCommand.cmd}</p>
              <p><strong>Output:</strong> {singleCommand.output}</p>
            </div>
          )}
        </div>

        {/* RESULT BY EXP + CMD */}
        <div className="card mb-4 border-0 bg-light p-3">
          <h5>🔎 Get Result by Experiment No & Command</h5>
          <div className="row g-2 mt-2">
            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Experiment No"
                value={expNo}
                onChange={(e) => setExpNo(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Command Text (e.g. ls)"
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button
                className="btn btn-warning text-white"
                onClick={handleFetchResultByExpAndCmd}
              >
                Get Result
              </button>
            </div>
          </div>

          {cmdResult && (
            <div className="alert alert-info mt-3">
              <p><strong>Experiment No:</strong> {cmdResult.expNo}</p>
              <p><strong>Command:</strong> {cmdResult.cmd}</p>
              <p><strong>Output:</strong> {cmdResult.output}</p>
            </div>
          )}
        </div>

        {/* SEARCH COMMANDS */}
        <div className="card border-0 bg-light p-3">
          <h5>🔎 Search Commands</h5>
          <div className="row g-2 mt-2">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Search by command text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button className="btn btn-secondary" onClick={handleSearch}>
                Search
              </button>
            </div>
          </div>

          {Object.keys(searchResults).length > 0 && (
            <div className="mt-3">
              {Object.entries(searchResults).map(([expKey, commands]) => (
                <div key={expKey} className="card border mb-3 p-3">
                  <h6 className="text-primary">🧪 Experiment No: {expKey}</h6>
                  <ul className="list-group list-group-flush">
                    {commands.map((c) => (
                      <li key={c._id} className="list-group-item">
                        <b>CmdNo:</b> {c.cmdNo} | <b>Cmd:</b> {c.cmd}
                        <br />
                        <b>Output:</b> {c.output}
                        <button
                          className="btn btn-sm btn-danger float-end"
                          onClick={() => handleDelete(c._id)}
                        >
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
