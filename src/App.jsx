import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;0,900;1,400&family=Instrument+Sans:wght@400;500;600&display=swap');`;

const css = `
${FONTS}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #faf7f2;
  --ink: #1a1208;
  --muted: #8a7a60;
  --border: #e8e0d0;
  --gold: #c8860a;
  --gold-light: #f5e6c0;
  --gold-bg: #fffbf0;
  --green: #2d6a4f;
  --green-light: #d8f3dc;
  --red: #c0392b;
  --red-light: #fde8e6;
  --surface: #fff;
  --shadow: 0 2px 16px rgba(26,18,8,0.08);
}
body { background: var(--bg); color: var(--ink); font-family: 'Instrument Sans', sans-serif; }

.app {
  min-height: 100vh;
  background: var(--bg);
  background-image: radial-gradient(ellipse at 80% 0%, rgba(200,134,10,0.06) 0%, transparent 50%);
}

/* NAV */
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 28px;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav-logo {
  font-family: 'Fraunces', serif;
  font-size: 20px;
  font-weight: 900;
  color: var(--ink);
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-logo span { color: var(--gold); }
.nav-actions { display: flex; align-items: center; gap: 10px; }
.nav-badge {
  font-size: 11px;
  background: var(--gold-light);
  color: var(--gold);
  border-radius: 100px;
  padding: 4px 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
}
.nav-premium-btn {
  background: var(--ink);
  color: var(--bg);
  border: none;
  border-radius: 10px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Instrument Sans', sans-serif;
  transition: all 0.2s;
}
.nav-premium-btn:hover { background: var(--gold); }

/* HERO */
.hero {
  padding: 60px 28px 48px;
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  animation: fadeUp 0.5s ease;
}
.hero-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
  margin-bottom: 20px;
}
.hero h1 {
  font-family: 'Fraunces', serif;
  font-size: clamp(2.4rem, 6vw, 3.8rem);
  font-weight: 900;
  line-height: 1.08;
  color: var(--ink);
  margin-bottom: 18px;
}
.hero h1 em {
  font-style: italic;
  color: var(--gold);
}
.hero-sub {
  font-size: 16px;
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 36px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}
.hero-ctas {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 48px;
}
.btn-primary {
  background: var(--ink);
  color: var(--bg);
  border: none;
  border-radius: 12px;
  padding: 14px 32px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Instrument Sans', sans-serif;
  transition: all 0.2s;
}
.btn-primary:hover { background: var(--gold); transform: translateY(-1px); }
.btn-outline {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Instrument Sans', sans-serif;
  transition: all 0.2s;
}
.btn-outline:hover { border-color: var(--gold); color: var(--gold); }

.stats-row {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}
.stat { text-align: center; }
.stat-n {
  font-family: 'Fraunces', serif;
  font-size: 28px;
  font-weight: 900;
  color: var(--ink);
  display: block;
}
.stat-l { font-size: 12px; color: var(--muted); }

/* FREEMIUM SECTION */
.section {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 28px 60px;
}
.section-title {
  font-family: 'Fraunces', serif;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 6px;
}
.section-sub { font-size: 13px; color: var(--muted); margin-bottom: 24px; }

.topic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
  margin-bottom: 32px;
}
.topic-card {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 16px;
  padding: 20px 16px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
  position: relative;
}
.topic-card:hover { border-color: var(--gold); transform: translateY(-2px); box-shadow: var(--shadow); }
.topic-card.locked { opacity: 0.6; cursor: default; }
.topic-card.locked:hover { transform: none; border-color: var(--border); }
.topic-card.selected { border-color: var(--gold); background: var(--gold-bg); }
.topic-icon { font-size: 32px; margin-bottom: 8px; display: block; }
.topic-name { font-size: 14px; font-weight: 600; color: var(--ink); }
.topic-count { font-size: 11px; color: var(--muted); margin-top: 3px; }
.lock-badge {
  position: absolute;
  top: 10px; right: 10px;
  font-size: 13px;
}
.free-tag {
  position: absolute;
  top: 8px; right: 8px;
  font-size: 10px;
  background: var(--green-light);
  color: var(--green);
  border-radius: 100px;
  padding: 2px 8px;
  font-weight: 600;
}

/* QUIZ */
.quiz-area {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 20px;
  padding: 28px;
  animation: fadeUp 0.35s ease;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
.quiz-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.quiz-topic-tag {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
}
.quiz-score {
  font-size: 13px;
  color: var(--muted);
  font-weight: 500;
}
.progress-bar {
  height: 4px;
  background: var(--border);
  border-radius: 10px;
  margin-bottom: 28px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--gold), #e8a020);
  border-radius: 10px;
  transition: width 0.4s ease;
}
.q-text {
  font-family: 'Fraunces', serif;
  font-size: clamp(17px, 3vw, 21px);
  font-weight: 700;
  line-height: 1.45;
  color: var(--ink);
  margin-bottom: 24px;
}
.options { display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; }
.opt-btn {
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: 12px;
  padding: 14px 18px;
  text-align: left;
  cursor: pointer;
  font-size: 14px;
  font-family: 'Instrument Sans', sans-serif;
  color: var(--ink);
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.15s;
  font-weight: 500;
}
.opt-btn:hover:not(:disabled) { border-color: var(--gold); background: var(--gold-bg); }
.opt-btn:disabled { cursor: default; }
.opt-btn.correct { border-color: var(--green); background: var(--green-light); color: var(--green); }
.opt-btn.wrong { border-color: var(--red); background: var(--red-light); color: var(--red); }
.opt-btn.revealed { opacity: 0.45; }
.opt-letter {
  width: 26px; height: 26px;
  border-radius: 7px;
  border: 1.5px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700; flex-shrink: 0;
}
.opt-btn.correct .opt-letter { border-color: var(--green); background: rgba(45,106,79,0.15); }
.opt-btn.wrong .opt-letter { border-color: var(--red); background: rgba(192,57,43,0.15); }
.explanation {
  background: var(--gold-bg);
  border: 1px solid var(--gold-light);
  border-radius: 12px;
  padding: 14px 18px;
  font-size: 13px;
  color: #7a5800;
  line-height: 1.6;
  margin-bottom: 16px;
  animation: fadeUp 0.3s ease;
}
.next-btn {
  width: 100%;
  background: var(--ink);
  color: var(--bg);
  border: none;
  border-radius: 12px;
  padding: 13px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Instrument Sans', sans-serif;
  transition: all 0.2s;
}
.next-btn:hover { background: var(--gold); }

.loading-box {
  display: flex; align-items: center; gap: 12px;
  padding: 24px; background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 16px;
  font-size: 14px; color: var(--muted);
}
.dot-spin {
  width: 18px; height: 18px;
  border: 2px solid var(--border);
  border-top-color: var(--gold);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* RESULT */
.result-box {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 20px;
  padding: 36px 28px;
  text-align: center;
  animation: fadeUp 0.4s ease;
}
.result-emoji { font-size: 52px; margin-bottom: 16px; display: block; }
.result-title {
  font-family: 'Fraunces', serif;
  font-size: 26px;
  font-weight: 900;
  margin-bottom: 8px;
}
.result-msg { font-size: 14px; color: var(--muted); margin-bottom: 28px; line-height: 1.6; }
.result-stats {
  display: flex; gap: 12px; justify-content: center; margin-bottom: 28px; flex-wrap: wrap;
}
.r-stat {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px 20px;
  min-width: 90px;
}
.r-val {
  font-family: 'Fraunces', serif;
  font-size: 24px;
  font-weight: 900;
  display: block;
}
.r-lbl { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; }
.result-btns { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }

/* PAYWALL */
.paywall-overlay {
  position: fixed;
  inset: 0;
  background: rgba(26,18,8,0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
  animation: fadeIn 0.3s ease;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.paywall-card {
  background: var(--surface);
  border-radius: 24px;
  padding: 40px 36px;
  max-width: 440px;
  width: 100%;
  text-align: center;
  box-shadow: 0 24px 80px rgba(26,18,8,0.25);
  animation: fadeUp 0.35s ease;
}
.paywall-icon { font-size: 48px; margin-bottom: 16px; display: block; }
.paywall-title {
  font-family: 'Fraunces', serif;
  font-size: 26px;
  font-weight: 900;
  margin-bottom: 10px;
}
.paywall-sub { font-size: 14px; color: var(--muted); margin-bottom: 28px; line-height: 1.6; }
.feature-list {
  list-style: none;
  margin-bottom: 32px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.feature-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--ink);
}
.feature-list li span { font-size: 16px; }
.price-row {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 6px;
  margin-bottom: 20px;
}
.price-main {
  font-family: 'Fraunces', serif;
  font-size: 42px;
  font-weight: 900;
  color: var(--ink);
}
.price-note { font-size: 14px; color: var(--muted); }
.buy-btn {
  width: 100%;
  background: var(--gold);
  color: white;
  border: none;
  border-radius: 14px;
  padding: 16px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  font-family: 'Instrument Sans', sans-serif;
  margin-bottom: 12px;
  transition: all 0.2s;
  box-shadow: 0 4px 20px rgba(200,134,10,0.3);
}
.buy-btn:hover { background: #b07508; transform: translateY(-1px); }
.paywall-close {
  font-size: 13px;
  color: var(--muted);
  cursor: pointer;
  background: none;
  border: none;
  font-family: 'Instrument Sans', sans-serif;
  transition: color 0.2s;
}
.paywall-close:hover { color: var(--ink); }
.guarantee {
  margin-top: 16px;
  font-size: 12px;
  color: var(--muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

/* PURCHASED */
.purchased-banner {
  background: var(--green-light);
  border: 1px solid rgba(45,106,79,0.2);
  border-radius: 12px;
  padding: 12px 18px;
  font-size: 13px;
  color: var(--green);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}
`;

const FREE_TOPICS = [
  { id: "geo", icon: "🌍", name: "Geographie", count: "10 Fragen", free: true },
  { id: "science", icon: "🔬", name: "Wissenschaft", count: "10 Fragen", free: true },
];
const PREMIUM_TOPICS = [
  { id: "history", icon: "🏛️", name: "Geschichte", count: "30 Fragen", free: false },
  { id: "culture", icon: "🎨", name: "Kunst & Kultur", count: "30 Fragen", free: false },
  { id: "sports", icon: "⚽", name: "Sport", count: "25 Fragen", free: false },
  { id: "tech", icon: "💻", name: "Technologie", count: "25 Fragen", free: false },
  { id: "nature", icon: "🌿", name: "Natur & Tiere", count: "30 Fragen", free: false },
  { id: "food", icon: "🍜", name: "Essen & Küche", count: "20 Fragen", free: false },
];
const ALL_TOPICS = [...FREE_TOPICS, ...PREMIUM_TOPICS];

export default function WissensApp() {
  const [screen, setScreen] = useState("home"); // home | quiz | result
  const [purchased, setPurchased] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const q = questions[current];
  const answered = selected !== null;

  function selectTopic(topic) {
    if (!topic.free && !purchased) {
      setShowPaywall(true);
      return;
    }
    setSelectedTopic(topic);
    startQuiz(topic);
  }

  async function startQuiz(topic) {
    setScreen("quiz");
    setLoading(true);
    setQuestions([]);
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setAnimKey(k => k + 1);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `Erstelle 6 Allgemeinwissen-Fragen zum Thema "${topic.name}" auf Deutsch, mittleres Niveau.
Antworte NUR mit einem JSON-Array ohne Markdown:
[{"question":"...","options":["A","B","C","D"],"correct":0,"explanation":"Kurze Erklärung (1 Satz)."}]
correct = Index (0-3) der richtigen Antwort. Nur JSON.`
          }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      setQuestions(JSON.parse(clean));
    } catch (e) {
      setScreen("home");
    } finally {
      setLoading(false);
    }
  }

  function pickAnswer(i) {
    if (answered) return;
    setSelected(i);
    if (i === q.correct) setScore(s => s + 1);
  }

  function next() {
    if (current + 1 >= questions.length) {
      setScreen("result");
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnimKey(k => k + 1);
    }
  }

  function mockPurchase() {
    setPurchased(true);
    setShowPaywall(false);
  }

  const pct = questions.length > 0 ? ((current + (answered ? 1 : 0)) / questions.length) * 100 : 0;
  const scorePct = questions.length > 0 ? score / questions.length : 0;

  function resultEmoji() {
    if (scorePct >= 0.83) return "🏆";
    if (scorePct >= 0.5) return "🌟";
    return "📚";
  }
  function resultTitle() {
    if (scorePct >= 0.83) return "Ausgezeichnet!";
    if (scorePct >= 0.5) return "Gut gemacht!";
    return "Weiter üben!";
  }

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo">◈ <span>Wissen</span>Plus</div>
          <div className="nav-actions">
            {purchased
              ? <span className="nav-badge">✓ Premium</span>
              : <button className="nav-premium-btn" onClick={() => setShowPaywall(true)}>Premium — 1,99 €</button>
            }
          </div>
        </nav>

        {/* HOME */}
        {screen === "home" && (
          <>
            <div className="hero">
              <div className="hero-label">✦ Allgemeinwissen App</div>
              <h1>Lerne <em>täglich</em><br />Neues dazu</h1>
              <p className="hero-sub">Teste dein Wissen mit KI-generierten Fragen aus über 8 Themenbereichen – jederzeit und überall.</p>
              <div className="hero-ctas">
                <button className="btn-primary" onClick={() => selectTopic(FREE_TOPICS[0])}>Kostenlos starten</button>
                <button className="btn-outline" onClick={() => setShowPaywall(true)}>Alles freischalten →</button>
              </div>
              <div className="stats-row">
                <div className="stat"><span className="stat-n">200+</span><span className="stat-l">Fragen</span></div>
                <div className="stat"><span className="stat-n">8</span><span className="stat-l">Themen</span></div>
                <div className="stat"><span className="stat-n">1,99€</span><span className="stat-l">Einmalig</span></div>
              </div>
            </div>

            <div className="section">
              {purchased && (
                <div className="purchased-banner">✓ Premium freigeschaltet – alle Themen verfügbar!</div>
              )}
              <div className="section-title">Themenbereiche</div>
              <div className="section-sub">2 kostenlose Themen · {PREMIUM_TOPICS.length} Premium-Themen</div>
              <div className="topic-grid">
                {ALL_TOPICS.map(t => (
                  <div
                    key={t.id}
                    className={`topic-card${(!t.free && !purchased) ? " locked" : ""}`}
                    onClick={() => selectTopic(t)}
                  >
                    {t.free && <span className="free-tag">Gratis</span>}
                    {!t.free && !purchased && <span className="lock-badge">🔒</span>}
                    <span className="topic-icon">{t.icon}</span>
                    <div className="topic-name">{t.name}</div>
                    <div className="topic-count">{t.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* QUIZ */}
        {screen === "quiz" && (
          <div className="section" style={{ paddingTop: 32 }}>
            {loading ? (
              <div className="loading-box">
                <div className="dot-spin" />
                KI generiert Fragen zu „{selectedTopic?.name}"…
              </div>
            ) : q ? (
              <div className="quiz-area" key={animKey}>
                <div className="quiz-meta">
                  <span className="quiz-topic-tag">{selectedTopic?.icon} {selectedTopic?.name}</span>
                  <span className="quiz-score">⬡ {score} Punkte</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="q-text">{q.question}</div>
                <div className="options">
                  {q.options.map((opt, i) => {
                    let cls = "opt-btn";
                    if (answered) {
                      if (i === q.correct) cls += " correct";
                      else if (i === selected) cls += " wrong";
                      else cls += " revealed";
                    }
                    return (
                      <button key={i} className={cls} onClick={() => pickAnswer(i)} disabled={answered}>
                        <span className="opt-letter">{["A","B","C","D"][i]}</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <>
                    <div className="explanation">💡 {q.explanation}</div>
                    <button className="next-btn" onClick={next}>
                      {current + 1 < questions.length ? "Nächste Frage →" : "Ergebnis →"}
                    </button>
                  </>
                )}
              </div>
            ) : null}
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && (
          <div className="section" style={{ paddingTop: 32 }}>
            <div className="result-box">
              <span className="result-emoji">{resultEmoji()}</span>
              <div className="result-title">{resultTitle()}</div>
              <p className="result-msg">
                Du hast <strong>{score} von {questions.length}</strong> Fragen richtig beantwortet<br />
                im Thema „{selectedTopic?.name}".
              </p>
              <div className="result-stats">
                <div className="r-stat">
                  <span className="r-val" style={{ color: "var(--green)" }}>{score}</span>
                  <span className="r-lbl">Richtig</span>
                </div>
                <div className="r-stat">
                  <span className="r-val" style={{ color: "var(--red)" }}>{questions.length - score}</span>
                  <span className="r-lbl">Falsch</span>
                </div>
                <div className="r-stat">
                  <span className="r-val" style={{ color: "var(--gold)" }}>{Math.round(scorePct * 100)}%</span>
                  <span className="r-lbl">Quote</span>
                </div>
              </div>
              <div className="result-btns">
                <button className="btn-primary" onClick={() => startQuiz(selectedTopic)}>Nochmal spielen</button>
                <button className="btn-outline" onClick={() => setScreen("home")}>Thema wechseln</button>
              </div>
              {!purchased && (
                <div style={{ marginTop: 24, padding: "16px", background: "var(--gold-bg)", borderRadius: 12, border: "1px solid var(--gold-light)", fontSize: 13, color: "#7a5800" }}>
                  🔓 Schalte alle 8 Themen frei – nur <strong>1,99 €</strong> einmalig!
                  <button className="btn-primary" style={{ marginTop: 10, width: "100%", fontSize: 13 }} onClick={() => setShowPaywall(true)}>
                    Jetzt freischalten →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PAYWALL */}
        {showPaywall && (
          <div className="paywall-overlay" onClick={e => e.target === e.currentTarget && setShowPaywall(false)}>
            <div className="paywall-card">
              <span className="paywall-icon">✨</span>
              <div className="paywall-title">WissenPlus Premium</div>
              <p className="paywall-sub">Einmalig kaufen – für immer alle Inhalte nutzen.</p>
              <ul className="feature-list">
                <li><span>🗂️</span> Alle 8 Themenbereiche freischalten</li>
                <li><span>🤖</span> KI-generierte Fragen – immer neu</li>
                <li><span>📊</span> Fortschritts-Tracking</li>
                <li><span>♾️</span> Lebenslanger Zugang</li>
                <li><span>🚫</span> Keine Werbung</li>
              </ul>
              <div className="price-row">
                <span className="price-main">1,99 €</span>
                <span className="price-note">einmalig · kein Abo</span>
              </div>
              <button className="buy-btn" onClick={mockPurchase}>
                Jetzt kaufen & freischalten
              </button>
              <button className="paywall-close" onClick={() => setShowPaywall(false)}>
                Nein danke, kostenlos weiter
              </button>
              <div className="guarantee">🔒 Sichere Zahlung · 14 Tage Rückgabe</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
