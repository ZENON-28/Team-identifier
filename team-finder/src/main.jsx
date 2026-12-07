import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, Users, ArrowRight, RotateCcw } from "lucide-react";
import { people } from "./data";
import "./style.css";

const teamInfo = {
  builders: { label: "Builders", color: "cyan", description: "The team that builds and brings ideas to life." },
  organizers: { label: "Organizers", color: "orange", description: "The team that plans, coordinates and makes things happen." },
  preservers: { label: "Preservers", color: "yellow", description: "The team that protects, supports and keeps things running." },
  creators: { label: "Creators", color: "green", description: "The team that imagines, designs and creates." }
};

function App() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const matches = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    if (!q) return [];
    return people.filter(person => person.name.toLocaleLowerCase().includes(q));
  }, [query]);

  const choosePerson = (person) => {
    setSelected(person);
    setQuery(person.name);
  };

  const reset = () => {
    setQuery("");
    setSelected(null);
  };

  const selectedTeam = selected ? teamInfo[selected.team] : null;

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <div className="brand-mark"><Users size={18} /></div>
        <span>TEAM DIRECTORY</span>
        <span className="count">{people.length} MEMBERS</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR PEOPLE. YOUR TEAM.</p>
        <h1>Find your <span>team.</span></h1>
        <p className="intro">Type your name below to discover which team you're part of.</p>

        <div className="search-wrap">
          <Search className="search-icon" size={21} />
          <input
            type="text"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSelected(null); }}
            placeholder="Start typing your name..."
            aria-label="Search your name"
            autoComplete="off"
          />
          {query && <button className="clear-btn" onClick={reset} aria-label="Clear search"><RotateCcw size={17} /></button>}
        </div>

        {!selected && query.trim() && (
          <div className="results">
            <div className="results-label">{matches.length ? "SELECT YOUR NAME" : "NO MATCH FOUND"}</div>
            {matches.length ? matches.slice(0, 8).map(person => (
              <button className="result-row" key={person.id} onClick={() => choosePerson(person)}>
                <span className="result-avatar">{person.name.trim().charAt(0).toUpperCase()}</span>
                <span className="result-name">{person.name}</span>
                <ArrowRight size={17} />
              </button>
            )) : (
              <p className="no-results">We couldn't find that name. Check the spelling or try just your first name.</p>
            )}
            {matches.length > 8 && <p className="more-results">Showing the first 8 matches. Type a little more to narrow it down.</p>}
          </div>
        )}

        {selected && selectedTeam && (
          <section className={`team-card ${selectedTeam.color}`} aria-live="polite">
            <div className="result-kicker">YOU'RE ON THE TEAM</div>
            <div className="person-name">{selected.name}</div>
            <div className="team-divider" />
            <div className="team-label">YOUR TEAM</div>
            <div className="team-name">{selectedTeam.label}</div>
            <p className="team-description">{selectedTeam.description}</p>
            <button className="try-again" onClick={reset}>Search another name <ArrowRight size={16} /></button>
          </section>
        )}

        {!query.trim() && !selected && (
          <div className="hint"><span className="hint-dot" /> Search using the name on the team list</div>
        )}
      </section>

      <footer>
        <div className="team-legend">
          {Object.entries(teamInfo).map(([key, team]) => (
            <span key={key}><i className={`legend-dot ${team.color}`} />{team.label}</span>
          ))}
        </div>
        <p>TEAM DIRECTORY · {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
