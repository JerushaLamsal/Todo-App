import { useTheme } from "../context/ThemeContext";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="settings-page">
      <section className="settings-card">
        <h3>Appearance</h3>
        <p>Theme mode currently set to {theme}.</p>
        <button className="primary-btn" type="button" onClick={toggleTheme}>
          Toggle Theme
        </button>
      </section>

      <section className="settings-card">
        <h3>Productivity Tips</h3>
        <ul>
          <li>Break large tasks into focused subtasks.</li>
          <li>Set reminders for high-priority deadlines.</li>
          <li>Review dashboard metrics each morning.</li>
        </ul>
      </section>
    </div>
  );
};

export default SettingsPage;
