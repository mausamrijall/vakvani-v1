import type { ReactNode } from "react";

export type PhoneScreen =
  | "homeMomentum"
  | "aiCoach"
  | "speakingStudio"
  | "grammarPath"
  | "vocabularyDeck"
  | "wordGames"
  | "voiceTranslate"
  | "discoverGroups"
  | "liveCourses"
  | "examsMock"
  | "byokSettings";

interface PhoneFrameProps {
  screen: PhoneScreen;
  compact?: boolean;
  className?: string;
}

/* ---------- Shared chrome ---------- */

function StatusBar() {
  return (
    <div className="pf-status">
      <span className="pf-mono">9:41</span>
      <span className="pf-notch" />
      <span className="pf-mono">100%</span>
    </div>
  );
}

function TabBar({ active }: { active: string }) {
  const tabs = [
    { key: "Home", icon: "fa-house" },
    { key: "Practice", icon: "fa-star" },
    { key: "Game", icon: "fa-gamepad" },
    { key: "Translate", icon: "fa-globe" },
    { key: "Profile", icon: "fa-user" },
  ];
  return (
    <div className="pf-tabs">
      {tabs.map((tab) => (
        <div key={tab.key} className={`pf-tab ${active === tab.key ? "active" : ""}`}>
          <i className={`fa-solid ${tab.icon}`} style={{ fontSize: 12 }} />
          <span>{tab.key}</span>
        </div>
      ))}
    </div>
  );
}

function ScreenHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="pf-kicker">{kicker}</p>
      <p className="pf-title" style={{ marginTop: 3 }}>{title}</p>
    </div>
  );
}

function StatusChips({ left, right }: { left: string; right: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end", flexShrink: 0 }}>
      <span className="pf-chip" style={{ background: "rgba(244,63,94,.12)", color: "#fb7185" }}>{left}</span>
      <span className="pf-chip" style={{ background: "var(--pf-soft)", color: "var(--theme)" }}>{right}</span>
    </div>
  );
}

function ModeChips({ items, active }: { items: string[]; active: number }) {
  return (
    <div style={{ display: "flex", gap: 6, fontSize: 9, fontWeight: 600, flexWrap: "wrap" }}>
      {items.map((label, i) => (
        <span
          key={label}
          className="pf-chip"
          style={
            i === active
              ? { backgroundImage: "var(--vv-grad)", color: "#fff" }
              : { border: "1px solid var(--pf-border)", color: "var(--pf-muted)" }
          }
        >
          {label}
        </span>
      ))}
    </div>
  );
}

/* ---------- Screens ---------- */

function HomeScreen() {
  return (
    <>
      <div className="pf-scroll">
        <ScreenHeader kicker="VĀK VĀṆĪ" title="Good afternoon, Learner." />

        <div className="pf-gradient-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div>
              <p style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: 0.12, opacity: 0.85 }}>
                TODAY'S MOMENTUM
              </p>
              <p className="pf-mono" style={{ fontSize: 17, fontWeight: 800, marginTop: 2 }}>
                0 of 15 min
              </p>
              <p style={{ fontSize: 9, opacity: 0.9, marginTop: 2, lineHeight: 1.4 }}>
                Focused minutes keep your streak alive.
              </p>
            </div>
            <div
              style={{
                width: 42, height: 42, borderRadius: "50%", border: "1px solid rgba(255,255,255,.35)",
                background: "rgba(255,255,255,.14)", display: "grid", placeItems: "center", textAlign: "center", flexShrink: 0,
              }}
            >
              <div>
                <i className="fa-solid fa-bolt" style={{ fontSize: 10, display: "block" }} />
                <span className="pf-mono" style={{ fontSize: 9, fontWeight: 800 }}>0</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
            <div style={{ flex: 1, height: 4, borderRadius: 999, background: "rgba(255,255,255,.25)" }}>
              <div style={{ width: 12, height: 4, borderRadius: 999, background: "#fff" }} />
            </div>
            <span className="pf-mono" style={{ fontSize: 8.5, fontWeight: 600 }}>0%</span>
          </div>
        </div>

        <div className="pf-card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: "10px 12px" }}>
          <div>
            <p style={{ fontSize: 8.5, color: "var(--pf-muted)" }}>TOTAL SCORE</p>
            <p className="pf-mono" style={{ fontSize: 14, fontWeight: 800, color: "var(--pf-ink)", marginTop: 2 }}>
              1,087
            </p>
          </div>
          <div>
            <p style={{ fontSize: 8.5, color: "var(--pf-muted)" }}>CURRENT STREAK</p>
            <p className="pf-mono" style={{ fontSize: 14, fontWeight: 800, color: "var(--pf-ink)", marginTop: 2 }}>
              0 days
            </p>
          </div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11 }}>
            <span style={{ fontWeight: 800, color: "var(--pf-ink)" }}>Pick your practice</span>
            <span style={{ fontWeight: 600, color: "var(--theme)" }}>See all</span>
          </div>
          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { title: "Casual chat", sub: "Practice greetings & small talk", min: "5 min" },
              { title: "Everyday words", sub: "Build your core word bank", min: "4 min" },
            ].map((item) => (
              <div
                key={item.title}
                className="pf-card"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px" }}
              >
                <div style={{ minWidth: 0, paddingRight: 8 }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "var(--pf-ink)" }}>{item.title}</p>
                  <p style={{ fontSize: 9, color: "var(--pf-muted)", marginTop: 1 }}>{item.sub}</p>
                </div>
                <span className="pf-mono" style={{ fontSize: 9.5, color: "var(--pf-muted)", flexShrink: 0 }}>
                  {item.min}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TabBar active="Home" />
    </>
  );
}

function CoachScreen() {
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <ScreenHeader kicker="AI-COACH" title="AI Coach" />
          <StatusChips left="LIVE SCORE · 1087" right="277 credits" />
        </div>
        <p className="pf-sub">Chat with a coach who replies in text and reads answers back — every conversation is saved.</p>
        <ModeChips items={["Discover", "AI Coach", "Vocabulary"]} active={1} />

        <div className="pf-card" style={{ padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="pf-avatar" style={{ width: 32, height: 32, fontSize: 14 }}>
              <i className="fa-solid fa-message" style={{ fontSize: 13 }} />
            </span>
            <div>
              <p style={{ fontSize: 8.5, fontWeight: 800, color: "var(--theme)", letterSpacing: 0.08 }}>AI COACH</p>
              <p style={{ fontSize: 13, fontWeight: 800, color: "var(--pf-ink)" }}>Talk it out, learn faster.</p>
            </div>
          </div>
          <div style={{ marginTop: 10, display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span className="pf-chip" style={{ background: "var(--pf-soft)", color: "var(--theme)" }}>
              <i className="fa-solid fa-check" style={{ fontSize: 9 }} /> AI READY
            </span>
          </div>
          <p style={{ marginTop: 10, fontSize: 9, color: "var(--pf-muted)", background: "var(--pf-soft)", borderRadius: 8, padding: "6px 10px", lineHeight: 1.5 }}>
            Spoken replies · typing indicator · history
          </p>
          <div className="pf-btn" style={{ marginTop: 10 }}>
            <i className="fa-solid fa-message" style={{ fontSize: 12 }} />
            <span>Open AI Coach →</span>
          </div>
        </div>
      </div>
      <TabBar active="Practice" />
    </>
  );
}

function SpeakingScreen() {
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <ScreenHeader kicker="SPEAKING" title="Speaking" />
          <StatusChips left="LIVE SCORE · 1087" right="277 credits" />
        </div>
        <p className="pf-sub">Build fluency and confidence with guided pronunciation</p>
        <ModeChips items={["Reading", "Speaking", "Listening"]} active={1} />

        <div className="pf-card" style={{ padding: 14 }}>
          <span className="pf-avatar" style={{ width: 32, height: 32, background: "#b83b0e", color: "#fff" }}>
            <i className="fa-solid fa-microphone" style={{ fontSize: 14 }} />
          </span>
          <p style={{ marginTop: 10, fontSize: 8.5, fontWeight: 800, color: "#b83b0e", letterSpacing: 0.08 }}>SPEAKING</p>
          <p style={{ fontSize: 14, fontWeight: 800, color: "var(--pf-ink)" }}>Speaking Studio</p>
          <p style={{ marginTop: 4, fontSize: 10, lineHeight: 1.5, color: "var(--pf-muted)" }}>
            Read aloud, record your voice, and build confidence one phrase at a time.
          </p>
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            <p style={{ fontSize: 9, color: "var(--pf-muted)", background: "var(--pf-soft)", borderRadius: 8, padding: "6px 10px" }}>
              1 level · nested sections · clear review
            </p>
            <p style={{ fontSize: 9, color: "var(--pf-muted)", background: "var(--pf-soft)", borderRadius: 8, padding: "6px 10px" }}>
              Record your practice and receive feedback
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#b83b0e", borderRadius: 12, padding: "10px 14px", color: "#fff", fontWeight: 700, fontSize: 10.5 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <i className="fa-solid fa-microphone" style={{ fontSize: 12 }} /> Start Speaking
          </span>
          <i className="fa-solid fa-arrow-right" style={{ fontSize: 11 }} />
        </div>
      </div>
      <TabBar active="Practice" />
    </>
  );
}

function GrammarScreen() {
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <ScreenHeader kicker="GRAMMAR" title="Grammar" />
          <StatusChips left="LIVE SCORE · 1087" right="277 credits" />
        </div>
        <p className="pf-sub">Master sentence structure and essential language rules</p>
        <ModeChips items={["Vocabulary", "Grammar", "Beginner"]} active={1} />

        <div style={{ borderRadius: 16, padding: 14, color: "#fff", backgroundImage: "linear-gradient(120deg,#3730a3,#4f46e5)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 8.5, opacity: 0.85 }}>
            <i className="fa-solid fa-pen" style={{ fontSize: 12 }} />
            <span>3 levels</span>
          </div>
          <p style={{ marginTop: 8, fontSize: 14, fontWeight: 800 }}>English Grammar Path</p>
          <p style={{ marginTop: 4, fontSize: 9, lineHeight: 1.5, opacity: 0.9 }}>
            Build clear sentences with verbs, tenses, and everyday grammar patterns.
          </p>
          <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 8, fontSize: 10 }}>
            <div><p style={{ fontWeight: 800 }}>3</p><p style={{ fontSize: 8, opacity: 0.8 }}>levels</p></div>
            <div><p style={{ fontWeight: 800 }}>24</p><p style={{ fontSize: 8, opacity: 0.8 }}>questions</p></div>
            <div><p style={{ fontWeight: 800 }}>9</p><p style={{ fontSize: 8, opacity: 0.8 }}>skills</p></div>
          </div>
        </div>

        <div className="pf-card" style={{ padding: "10px 12px" }}>
          <p style={{ fontSize: 9.5, fontWeight: 800, color: "var(--pf-ink)" }}>Level 1: Grammar Foundations</p>
          <p style={{ fontSize: 8, color: "var(--pf-muted)", marginTop: 2 }}>8 interactive checkpoints</p>
        </div>
      </div>
      <TabBar active="Practice" />
    </>
  );
}

function VocabularyScreen() {
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <ScreenHeader kicker="VOCABULARY" title="Script & Word Bank" />
          <span className="pf-chip" style={{ background: "var(--pf-soft)", color: "var(--theme)" }}>
            <span className="pf-mono">42 / 60 mastered</span>
          </span>
        </div>

        <div className="pf-card" style={{ padding: 14, textAlign: "center" }}>
          <p style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: 0.1, color: "#be7516" }}>NEPALI · DEVANAGARI</p>
          <p style={{ fontSize: 24, fontWeight: 800, color: "var(--pf-ink)", marginTop: 8 }}>धन्यवाद</p>
          <p style={{ fontSize: 10, fontWeight: 600, color: "var(--theme)", marginTop: 4 }}>Dhanyavād · Thank you</p>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 8 }}>
            <span className="pf-chip" style={{ backgroundImage: "var(--vv-grad)", color: "#fff", padding: "6px 10px" }}>
              <i className="fa-solid fa-volume-high" style={{ fontSize: 10 }} /> Listen
            </span>
            <span className="pf-chip" style={{ border: "1px solid var(--pf-border)", color: "var(--pf-ink)", padding: "6px 10px" }}>
              <i className="fa-solid fa-bookmark" style={{ fontSize: 10 }} /> Saved
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { native: "नमस्ते", gloss: "Namaste · Hello" },
            { native: "सुभ प्रभात", gloss: "Subha Prabhāt · Good morning" },
            { native: "कृपया", gloss: "Kṛpayā · Please" },
          ].map((card) => (
            <div key={card.native} className="pf-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px" }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 800, color: "var(--pf-ink)" }}>{card.native}</p>
                <p style={{ fontSize: 8.5, color: "var(--pf-muted)" }}>{card.gloss}</p>
              </div>
              <i className="fa-solid fa-volume-high" style={{ fontSize: 12, color: "var(--theme)" }} />
            </div>
          ))}
        </div>
      </div>
      <TabBar active="Practice" />
    </>
  );
}

const WORD_BLAST = [
  ["W", "T", "B", "B", "E", "I", "E", "Z"],
  ["W", "E", "L", "E", "E", "E", "S", "A"],
  ["R", "H", "O", "X", "O", "A", "E", "I"],
  ["O", "A", "A", "Y", "P", "E", "I", "C"],
  ["D", "L", "P", "A", "Y", "T", "A", "A"],
  ["E", "H", "E", "S", "E", "T", "D", "E"],
  ["U", "F", "N", "W", "S", "Q", "P", "I"],
  ["T", "E", "S", "A", "Z", "N", "A", "H"],
];
const TILE_BG = ["#ede9fe", "#dcfce7", "#fef3c7", "#e0f2fe", "#fce7f3"];
const TILE_FG = ["#4c1d95", "#14532d", "#78350f", "#0c4a6e", "#831843"];

function GamesScreen() {
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <ScreenHeader kicker="LEVEL 1" title="First Steps" />
          <span className="pf-chip" style={{ background: "var(--pf-soft)", color: "var(--theme)" }}>
            <span className="pf-mono">1/5</span>
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          <div className="pf-card" style={{ padding: "6px 10px" }}>
            <p style={{ fontSize: 8, color: "var(--pf-muted)" }}>SCORE</p>
            <p className="pf-mono" style={{ fontSize: 12, fontWeight: 800, color: "var(--pf-ink)" }}>0</p>
          </div>
          <div className="pf-card" style={{ padding: "6px 10px" }}>
            <p style={{ fontSize: 8, color: "var(--pf-muted)" }}>FOUND</p>
            <p className="pf-mono" style={{ fontSize: 12, fontWeight: 800, color: "var(--pf-ink)" }}>0/3</p>
          </div>
        </div>

        <div style={{ borderRadius: 14, background: "#27272a", padding: 6 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 3 }}>
            {WORD_BLAST.map((row, r) =>
              row.map((ch, c) => {
                const idx = (r + c) % TILE_BG.length;
                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      height: 21, borderRadius: 5, display: "grid", placeItems: "center",
                      fontSize: 9, fontWeight: 800, background: TILE_BG[idx], color: TILE_FG[idx],
                    }}
                  >
                    {ch}
                  </div>
                );
              }),
            )}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, background: "#d97706", borderRadius: 9, padding: "8px 0", color: "#fff", fontWeight: 700, fontSize: 9.5 }}>
            <i className="fa-solid fa-shuffle" style={{ fontSize: 10 }} /> Shuffle
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, backgroundImage: "var(--vv-grad)", borderRadius: 9, padding: "8px 0", color: "#fff", fontWeight: 700, fontSize: 9.5 }}>
            <i className="fa-solid fa-rotate-right" style={{ fontSize: 10 }} /> Regenerate
          </div>
        </div>
      </div>
      <TabBar active="Game" />
    </>
  );
}

function TranslateScreen() {
  return (
    <>
      <div className="pf-scroll">
        <ScreenHeader kicker="TRANSLATE" title="Any language, instantly." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: 12, border: "1px solid var(--pf-border)", background: "var(--pf-soft)", padding: 4, fontSize: 10, fontWeight: 700 }}>
          <div style={{ padding: "5px 0", textAlign: "center", color: "var(--pf-muted)" }}>T Text</div>
          <div style={{ borderRadius: 8, background: "var(--pf-card)", textAlign: "center", padding: "5px 0", color: "var(--theme)" }}>Voice</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 8 }}>
          <div className="pf-card" style={{ padding: "8px 10px", fontSize: 10, fontWeight: 600, color: "var(--pf-ink)" }}>English</div>
          <span style={{ width: 28, height: 28, borderRadius: 8, background: "var(--pf-soft)", color: "var(--theme)", display: "grid", placeItems: "center" }}>
            <i className="fa-solid fa-arrow-right-arrow-left" style={{ fontSize: 12 }} />
          </span>
          <div className="pf-card" style={{ padding: "8px 10px", fontSize: 10, fontWeight: 600, color: "var(--pf-ink)" }}>Spanish</div>
        </div>

        <div className="pf-card" style={{ padding: 14, textAlign: "center" }}>
          <p style={{ fontSize: 13, fontWeight: 800, color: "var(--pf-ink)" }}>Voice translation</p>
          <p style={{ fontSize: 9.5, color: "var(--pf-muted)", marginTop: 3 }}>Speak in English — hear it in Spanish.</p>
          <div style={{ margin: "14px auto 12px", width: 88, height: 88, borderRadius: "50%", background: "var(--pf-soft)", display: "grid", placeItems: "center" }}>
            <div style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--pf-muted)", color: "#fff", display: "grid", placeItems: "center" }}>
              <i className="fa-solid fa-volume-high" style={{ fontSize: 18 }} />
            </div>
          </div>
          <p style={{ fontSize: 11, fontWeight: 800, color: "var(--pf-ink)" }}>Tap to start speaking</p>
          <div className="pf-btn" style={{ marginTop: 10 }}>
            <i className="fa-solid fa-microphone" style={{ fontSize: 12 }} />
            <span>Tap to start speaking</span>
          </div>
        </div>
      </div>
      <TabBar active="Translate" />
    </>
  );
}

function DiscoverScreen() {
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 26, height: 26, borderRadius: 8, border: "1px solid var(--pf-border)", background: "var(--pf-card)", color: "var(--pf-muted)", display: "grid", placeItems: "center" }}>
            <i className="fa-solid fa-arrow-left" style={{ fontSize: 10 }} />
          </span>
          <div>
            <p style={{ fontSize: 15, fontWeight: 800, color: "var(--pf-ink)", lineHeight: 1.1 }}>Discover</p>
            <p style={{ fontSize: 8.5, color: "var(--pf-muted)" }}>Meet people · Make the first move</p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { title: "Discover", sub: "Meet new people" },
            { title: "Friends", sub: "Your conversation partners", badge: "4" },
            { title: "Groups", sub: "Join a chat circle" },
            { title: "Requests", sub: "Incoming invites", badge: "3" },
            { title: "Inbox", sub: "All your chats" },
            { title: "Create group", sub: "Pick anyone to build a group" },
          ].map((row) => (
            <div key={row.title} className="pf-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, background: "var(--pf-soft)", color: "var(--theme)", display: "grid", placeItems: "center" }}>
                  <i className="fa-solid fa-users" style={{ fontSize: 10 }} />
                </span>
                <div>
                  <p style={{ fontSize: 9.5, fontWeight: 700, color: "var(--pf-ink)" }}>{row.title}</p>
                  <p style={{ fontSize: 8, color: "var(--pf-muted)" }}>{row.sub}</p>
                </div>
              </div>
              {row.badge ? (
                <span style={{ borderRadius: "50%", backgroundImage: "var(--vv-grad)", color: "#fff", fontSize: 8, fontWeight: 700, width: 18, height: 18, display: "grid", placeItems: "center" }}>
                  {row.badge}
                </span>
              ) : (
                <i className="fa-solid fa-arrow-right" style={{ fontSize: 10, color: "var(--pf-muted)" }} />
              )}
            </div>
          ))}
        </div>

        <div>
          <p style={{ fontSize: 10, fontWeight: 800, color: "var(--pf-ink)" }}>Recent conversations</p>
          <div className="pf-card" style={{ marginTop: 6, padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: 9.5, fontWeight: 700, color: "var(--pf-ink)" }}>Spanish Study Partner</p>
              <p style={{ fontSize: 8, color: "var(--pf-muted)", marginTop: 1 }}>“Hola, ¿cómo estás?”</p>
            </div>
            <span style={{ fontSize: 8, color: "var(--pf-muted)" }}>24m</span>
          </div>
        </div>
      </div>
      <TabBar active="Home" />
    </>
  );
}

function CoursesScreen() {
  return (
    <>
      <div className="pf-scroll">
        <ScreenHeader kicker="COURSES" title="Courses & Live Classes" />
        <p className="pf-sub">Small-cohort teachers synced to your app chapters</p>

        <div style={{ borderRadius: 16, padding: 14, color: "#fff", background: "#344643" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 8.5, color: "#da8e27", fontWeight: 700 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <i className="fa-solid fa-calendar" style={{ fontSize: 10 }} /> NEXT LIVE COHORT
            </span>
            <span>6 weeks</span>
          </div>
          <p style={{ marginTop: 6, fontSize: 13, fontWeight: 800, lineHeight: 1.3 }}>
            Nepali Conversation & Devanagari Foundations
          </p>
          <p style={{ marginTop: 4, fontSize: 8.5, opacity: 0.85 }}>Tue & Thu · 7:00 PM NPT · Live Instructor</p>
          <div style={{ marginTop: 10, display: "inline-flex", alignItems: "center", background: "#da8e27", color: "#1c2725", borderRadius: 9, padding: "6px 12px", fontSize: 9, fontWeight: 800 }}>
            Join Session Room →
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { title: "Japanese Hiragana & N5 Speaking", meta: "Mon & Wed · Beginner", prog: "Chapter 3/8" },
            { title: "IELTS Spoken Confidence Lab", meta: "Sat · Intermediate", prog: "Chapter 5/10" },
          ].map((c) => (
            <div key={c.title} className="pf-card" style={{ padding: "8px 12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: "var(--pf-ink)" }}>{c.title}</p>
                <span style={{ fontSize: 8.5, fontWeight: 700, color: "var(--theme)", flexShrink: 0 }}>{c.prog}</span>
              </div>
              <p style={{ fontSize: 8, color: "var(--pf-muted)", marginTop: 2 }}>{c.meta}</p>
            </div>
          ))}
        </div>
      </div>
      <TabBar active="Home" />
    </>
  );
}

function ExamsScreen() {
  const options = ["A swimming lane", "A badminton court", "A fitness class", "A party room"];
  return (
    <>
      <div className="pf-scroll">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 10.5, fontWeight: 700, color: "var(--pf-ink)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <i className="fa-solid fa-arrow-left" style={{ fontSize: 11 }} /> Exams
          </span>
          <span className="pf-chip" style={{ background: "var(--pf-soft)", color: "var(--theme)" }}>
            <span className="pf-mono">0/14 answered</span>
          </span>
        </div>

        <ScreenHeader kicker="IELTS GENERAL TRAINING" title="Reading" />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
          <div style={{ display: "grid", placeItems: "center", backgroundImage: "var(--vv-grad)", borderRadius: 9, padding: "7px 0", color: "#fff" }}>
            <i className="fa-solid fa-file-lines" style={{ fontSize: 12 }} />
          </div>
          <div style={{ display: "grid", placeItems: "center", border: "1px solid var(--pf-border)", background: "var(--pf-card)", borderRadius: 9, padding: "7px 0", color: "var(--pf-muted)" }}>
            <i className="fa-solid fa-pen" style={{ fontSize: 12 }} />
          </div>
          <div style={{ display: "grid", placeItems: "center", border: "1px solid var(--pf-border)", background: "var(--pf-card)", borderRadius: 9, padding: "7px 0", color: "var(--pf-muted)" }}>
            <i className="fa-solid fa-microphone" style={{ fontSize: 12 }} />
          </div>
        </div>

        <div className="pf-card" style={{ padding: 14 }}>
          <p style={{ fontSize: 8.5, fontWeight: 700, color: "var(--theme)" }}>MULTIPLE CHOICE · Q1/14</p>
          <p style={{ marginTop: 6, fontSize: 13, fontWeight: 800, lineHeight: 1.3, color: "var(--pf-ink)" }}>
            What does the caller want to book?
          </p>
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            {options.map((opt, idx) => (
              <div
                key={opt}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  borderRadius: 9, border: "1px solid var(--pf-border)", background: "var(--pf-soft)",
                  padding: "7px 10px", fontSize: 9.5, fontWeight: 600, color: "var(--pf-ink)",
                }}
              >
                <span>{String.fromCharCode(65 + idx)}. {opt}</span>
                {idx === 1 && <i className="fa-solid fa-check" style={{ fontSize: 10, color: "#10b981" }} />}
              </div>
            ))}
          </div>
        </div>
      </div>
      <TabBar active="Practice" />
    </>
  );
}

function SettingsScreen() {
  const langs = ["Spanish", "French", "Japanese", "German"];
  const levels = ["Beginner", "Intermediate", "Advanced"];
  return (
    <>
      <div className="pf-scroll">
        <ScreenHeader kicker="SETTINGS" title="Make the app fit you." />
        <p className="pf-sub" style={{ marginTop: 3 }}>Your account, learning path, and AI provider.</p>

        <div>
          <p style={{ fontSize: 10.5, fontWeight: 800, color: "var(--pf-ink)" }}>Account</p>
          <div className="pf-card" style={{ marginTop: 6, display: "flex", flexDirection: "column" }}>
            {[
              { icon: "fa-user", title: "Learner Profile", sub: "learner@vakhvani.com" },
              { icon: "fa-pen", title: "View & edit profile", sub: "Preferences & study stats" },
              { icon: "fa-key", title: "AI Provider", sub: "Connect your own model (BYOK)" },
            ].map((row, i) => (
              <div
                key={row.title}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 11px", borderBottom: i < 2 ? "1px solid var(--pf-border)" : "none" }}
              >
                <span className="pf-avatar" style={{ width: 28, height: 28, fontSize: 12, background: "var(--pf-soft)", color: "var(--theme)" }}>
                  <i className={`fa-solid ${row.icon}`} style={{ fontSize: 11 }} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 10.5, fontWeight: 700, color: "var(--pf-ink)" }}>{row.title}</p>
                  <p style={{ fontSize: 8.5, color: "var(--pf-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {row.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontSize: 10.5, fontWeight: 800, color: "var(--pf-ink)" }}>Learning path</p>
          <div style={{ marginTop: 6, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {langs.map((lang) => (
              <div
                key={lang}
                style={{
                  borderRadius: 9, padding: "6px 0", textAlign: "center", fontSize: 10, fontWeight: 700,
                  backgroundImage: lang === "Japanese" ? "var(--vv-grad)" : undefined,
                  background: lang === "Japanese" ? undefined : "var(--pf-card)",
                  color: lang === "Japanese" ? "#fff" : "var(--pf-ink)",
                  border: lang === "Japanese" ? "none" : "1px solid var(--pf-border)",
                }}
              >
                {lang}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 6, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
            {levels.map((lvl) => (
              <div
                key={lvl}
                style={{
                  borderRadius: 9, padding: "4px 0", textAlign: "center", fontSize: 8.5, fontWeight: 700,
                  background: lvl === "Beginner" ? "var(--pf-soft)" : "var(--pf-card)",
                  color: lvl === "Beginner" ? "var(--theme)" : "var(--pf-muted)",
                  border: "1px solid var(--pf-border)",
                }}
              >
                {lvl}
              </div>
            ))}
          </div>
        </div>
      </div>
      <TabBar active="Profile" />
    </>
  );
}

function ScreenBody({ screen }: { screen: PhoneScreen }): ReactNode {
  switch (screen) {
    case "homeMomentum":
      return <HomeScreen />;
    case "aiCoach":
      return <CoachScreen />;
    case "speakingStudio":
      return <SpeakingScreen />;
    case "grammarPath":
      return <GrammarScreen />;
    case "vocabularyDeck":
      return <VocabularyScreen />;
    case "wordGames":
      return <GamesScreen />;
    case "voiceTranslate":
      return <TranslateScreen />;
    case "discoverGroups":
      return <DiscoverScreen />;
    case "liveCourses":
      return <CoursesScreen />;
    case "examsMock":
      return <ExamsScreen />;
    case "byokSettings":
    default:
      return <SettingsScreen />;
  }
}

export default function PhoneFrame({ screen, compact = false, className = "" }: PhoneFrameProps) {
  const frame = (
    <div className={`pf-frame ${compact ? "is-compact" : ""} ${className}`}>
      <StatusBar />
      <div className="pf-body">
        <ScreenBody screen={screen} />
      </div>
    </div>
  );

  if (compact) {
    return (
      <div style={{ width: 211, height: 412, overflow: "hidden", position: "relative" }} aria-hidden="true">
        {frame}
      </div>
    );
  }

  return frame;
}
