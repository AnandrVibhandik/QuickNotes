export default function Navbar({ onNewNote }) {
  return (
    <div className="header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true" />
        <div>
          <h1>QuickNotes</h1>
          <p>a distraction-free notebook</p>
        </div>
      </div>
      <button className="new-note-btn" onClick={onNewNote}>
        <span>+</span> New note
      </button>
    </div>
  );
}
