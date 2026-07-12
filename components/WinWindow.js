export default function WinWindow({ icon = "🐕", title, menu, status, children }) {
  return (
    <div className="win-shell">
      <div className="win-window">
        <div className="win-titlebar">
          <span className="title-text">
            <span>{icon}</span>
            {title}
          </span>
          <span className="title-buttons">
            <span className="title-btn" aria-hidden="true">_</span>
            <span className="title-btn" aria-hidden="true">▢</span>
            <span className="title-btn" aria-hidden="true">×</span>
          </span>
        </div>
        {menu && (
          <div className="win-menubar">
            {menu.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
        <div className="win-body">{children}</div>
        {status && (
          <div className="win-statusbar">
            {status.map((s) => (
              <span key={s} className="status-cell bevel-in">
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
