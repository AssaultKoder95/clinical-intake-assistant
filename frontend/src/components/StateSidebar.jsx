import React from "react";

const StateSidebar = ({ state, soapNote, clinicalNote, onAction }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <h3>Live Clinical Analysis</h3>
        <pre className="state-json">
          {JSON.stringify(state, null, 2)}
        </pre>
      </div>

      <div className="sidebar-card">
        <h3>Reports & Summaries</h3>
        <div className="action-buttons">
          <button className="action-btn" onClick={() => onAction("summary")}>Summary</button>
          <button className="action-btn" onClick={() => onAction("soap")}>SOAP Note</button>
          <button className="action-btn" onClick={() => onAction("clinical")}>Clinical Note</button>
        </div>

        {soapNote && (
          <div className="note-display">
            <strong>SOAP Note</strong>
            <p>{soapNote}</p>
          </div>
        )}

        {clinicalNote && (
          <div className="note-display">
            <strong>Clinical Note</strong>
            <p>{clinicalNote}</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default StateSidebar;
