import { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const askApi = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("http://13.232.223.76:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      setResponse(data.response || []);
    } catch (err) {
      setResponse({ error: "Cannot reach backend" });
    }

    setLoading(false);
  };

  return (
    <div className="page-wrapper">
      <div className="card">
        <h1 className="title">SQL Query Assistant</h1>

        <textarea
          className="input-box"
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something like: show all details of Somnath Shil"
        />

        <button className="ask-btn" onClick={askApi} disabled={loading}>
          {loading ? "Processing..." : "Ask"}
        </button>

        {response && (
          <div className="result-box">
            <h2>Result</h2>
            <RenderTable data={response} />
          </div>
        )}
      </div>
    </div>
  );
}

// Table Component
const RenderTable = ({ data }) => {
  if (!Array.isArray(data) || data.length === 0)
    return <p className="no-data">No data found.</p>;

  const columns = Object.keys(data[0]);

  return (
    <div className="table-wrapper">
      <table className="result-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col}>{String(row[col] ?? "")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
