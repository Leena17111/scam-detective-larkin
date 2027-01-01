import React, { useState as state, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck,
  Settings,
  Volume2,
  VolumeX,
  Maximize,
  Play,
  Pause,
  Phone,
  PhoneOff,
  Star,
  Lock,
  KeyRound,
  Fingerprint,
  Medal,
  TriangleAlert,
  Mail,
  MessageCircle,
  Clock,
  Target,
  Wifi,
  BatteryFull,
  UserRound,
  X,
  Gift,
  Plane,
  Check,
} from "lucide-react";
import "@fontsource/fredoka/latin-700.css";
import "@fontsource/nunito/latin-800.css";
import Cat from "./Cat";
import "./style.css";
import ms from "./ms.mp3";
import en from "./en.mp3";
if (location.protocol.startsWith("http") && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js");
let ctx: AudioContext;
function ding(...freq: number[]) {
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    freq.forEach((f, i) => {
      let o = ctx.createOscillator(),
        g = ctx.createGain(),
        t = ctx.currentTime + i * 0.12;
      o.frequency.value = f;
      o.connect(g).connect(ctx.destination);
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.start(t);
      o.stop(t + 0.4);
    });
  } catch {}
}
const blank = () => ({ n: 0, en: 0, hits: [0, 0, 0, 0, 0] });
function read() {
  try {
    return JSON.parse(localStorage.eagles) || blank();
  } catch {
    return blank();
  }
}
function App() {
  const [english, lang] = state(false),
    [sound, mute] = state(true),
    [i, go] = state(-1),
    [answers, set] = state<boolean[]>([]),
    [selected, pick] = state<number[]>([]),
    [called, call] = state(false),
    [ready, show] = state(false),
    [order, shuffle] = state([0, 1, 2]),
    [stats, save] = state(read),
    [playing, play] = state(false),
    [hint, inspect] = state(-1);
  const [seconds, tick] = state(0);
  useEffect(() => {
    tick(0);
    if (!called) return;
    const timer = setInterval(() => tick((v) => v + 1), 1000);
    return () => clearInterval(timer);
  }, [called]);
  const modal = useRef<HTMLDialogElement>(null),
    audio = useRef<HTMLAudioElement>(null);
  const t = (a: string, b: string) => (english ? b : a),
    score = answers.filter(Boolean).length,
    done = answers.length > i,
    ok = answers[i],
    ring = i === 1 && !called && !done;
  const titles = [
    t("Hadiah misteri", "Mystery giveaway"),
    t("Panggilan bank", "Bank call"),
    t("Fikir sebelum kongsi", "Think before you post"),
    t("Suara yang dikenali", "A familiar voice"),
    t("Lindungi e-mel!", "Protect your email!"),
  ];
  const tips = [
    t(
      "Hadiah RM500 tanpa penyertaan dan had lima minit ialah tanda bahaya. Jangan buka pautan. Semak melalui saluran rasmi.",
      "An unexpected RM500 prize and a five-minute deadline are red flags. Avoid the link and check through official channels.",
    ),
    t(
      "Jangan berikan kod sekali guna (OTP) kepada pemanggil. Tamatkan panggilan dan hubungi nombor di belakang kad bank.",
      "Never share a one-time password (OTP) with a caller. Hang up and call the number on your bank card.",
    ),
    t(
      "Kongsi gambar makanan dan pemandangan sahaja. Kod tempahan dan nombor kad pengenalan perlu dirahsiakan.",
      "Share only the meal and scenery here. Keep booking codes and identity numbers private.",
    ),
    t(
      "AI boleh meniru suara. Hubungi abang melalui nombor yang biasa digunakan sebelum menghantar wang.",
      "AI can copy a voice. Call your brother on his usual number before sending money.",
    ),
    t(
      "Gunakan kata laluan yang panjang, rawak dan unik untuk setiap akaun. Simpan dalam pengurus kata laluan.",
      "Use a long, random password for each account. Keep it unique and store it in a password manager.",
    ),
  ];
  const keys = [
    [
      "Q7!vN2#rP9@kT4$x",
      t("Dijana khas untuk e-mel ini", "Generated just for this email"),
    ],
    ["Aina2012!", t("Nama dan tahun lahir Aina", "Aina’s name and birth year")],
    [
      "M8@fL3!zB6&jW5#s",
      t("Sudah digunakan untuk permainan", "Already used for gaming"),
    ],
  ];
  const reasons = [
    t(
      "Kata laluan ini sukar diteka dan hanya digunakan untuk e-mel Aina.",
      "This password is hard to guess and only protects Aina’s email.",
    ),
    t(
      "Nama dan tahun lahir mudah diteka walaupun ditambah tanda seru.",
      "A name and birth year are easy to guess, even with an exclamation mark.",
    ),
    t(
      "Jika kata laluan permainan bocor, orang lain boleh menggunakannya untuk membuka e-mel Aina.",
      "If the game leaks its password, someone could use it to open Aina’s email.",
    ),
  ];
  const choices = [
    [
      t("Sekat dan laporkan", "Block and report"),
      t("Tekan pautan hadiah", "Tap the prize link"),
      t("Kongsi dengan kawan", "Forward to friends"),
    ],
    [
      t("Tamatkan panggilan", "Hang up"),
      t("Baca kod OTP", "Read out the OTP"),
      t("Hantar OTP melalui SMS", "Text the OTP"),
    ],
    [],
    [
      t("Telefon nombor biasa abang", "Call his usual number"),
      t("Terus hantar RM300", "Send RM300 now"),
      t(
        "Minta satu lagi mesej suara sebagai bukti",
        "Trust a second voice note",
      ),
    ],
  ];
  const store = (s: ReturnType<typeof blank>) => {
    save(s);
    try {
      localStorage.eagles = JSON.stringify(s);
    } catch {
      alert(t("Statistik sementara sahaja", "Session statistics only"));
    }
  };
  function answer(right: boolean) {
    if (done) return;
    play(false);
    audio.current?.pause();
    let list = [...answers, right];
    set(list);
    if (sound) right ? ding(520, 790, 1060) : ding(310, 180);
    if (i === 4)
      store({
        n: stats.n + 1,
        en: stats.en + Number(english),
        hits: list.map((v, j) => stats.hits[j] + Number(v)),
      });
  }
  function start(n: number) {
    play(false);
    if (n <= 0) set([]);
    if (n === -1) lang(false);
    go(n);
    pick([]);
    call(false);
    show(false);
    inspect(-1);
    shuffle(
      Math.random() < 0.5
        ? [1, 0, 2]
        : Math.random() < 0.5
          ? [2, 1, 0]
          : [0, 2, 1],
    );
    window.scrollTo(0, 0);
    if (sound) ding(650, 850);
  }
  useEffect(() => {
    let id = setTimeout(() => show(true), 850);
    return () => clearTimeout(id);
  }, [i]);
  useEffect(() => {
    if (!sound) return;
    if (ring) {
      let id = setInterval(() => ding(830, 960, 830), 1700);
      return () => clearInterval(id);
    }
    if (i === 0 && ready && !done) ding(900, 1200);
  }, [ring, sound, ready, i]);
  useEffect(() => {
    document.documentElement.lang = english ? "en" : "ms";
    document.title = t("Detektif Scam", "Scam Detective") + " • Team Eagles";
  }, [english]);
  const toggle = (j: number) =>
    pick(
      selected.includes(j) ? selected.filter((x) => x !== j) : [...selected, j],
    );
  let low = Math.min(...stats.hits),
    rows = [
      [t("Permainan selesai", "Completed games"), stats.n],
      [
        t("Purata", "Average"),
        (
          stats.hits.reduce((a: number, b: number) => a + b, 0) / (stats.n || 1)
        ).toFixed(2),
      ],
      ["BM", stats.n - stats.en],
      ["EN", stats.en],
      ...titles.map((x, j) => [x, stats.hits[j]]),
      [
        t("Paling kerap salah", "Most missed"),
        low === stats.n
          ? "–"
          : titles.filter((_, j) => stats.hits[j] === low).join(" / "),
      ],
    ];
  let check = t("Semak jawapan", "Check answer"),
    brand = t("Detektif Scam", "Scam Detective");
  return (
    <>
      <header>
        <div className="logo">
          <ShieldCheck size={39} strokeWidth={2.6} /> Team Eagles
        </div>
        <div className="tools">
          <div className="lang">
            {["BM", "EN"].map((l, j) => (
              <button
                key={l}
                aria-pressed={english === !!j}
                onClick={() => {
                  if (english !== !!j) {
                    audio.current?.pause();
                    play(false);
                    lang(!!j);
                  }
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            aria-label={t("Bunyi", "Sound")}
            aria-pressed={sound}
            onClick={() => {
              mute(!sound);
              if (!sound) ding(800);
            }}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            aria-label={t("Skrin penuh", "Fullscreen")}
            onClick={() => {
              if (document.fullscreenElement) document.exitFullscreen();
              else if (document.fullscreenEnabled)
                document.documentElement.requestFullscreen();
              else alert(t("Gunakan menu pelayar", "Use the browser menu"));
            }}
          >
            <Maximize />
          </button>
        </div>
      </header>
      <main key={i}>
        {i < 0 ? (
          <section className="hero">
            <article>
              <strong>
                <span />{" "}
                {t(
                  "LINDUNGI IDENTITI DIGITAL ANDA",
                  "PROTECT YOUR DIGITAL IDENTITY",
                )}
              </strong>
              <h1>
                {brand.split(" ")[0]}
                <br />
                <em>{brand.split(" ")[1]}</em>
              </h1>
              <p>
                {t("Boleh kesan taktik scammer?", "Can you spot the scam?")}
                <br />
                {t(
                  "Selesaikan 5 misi dan buktikan kepakaran anda!",
                  "Solve 5 missions and prove your detective skills!",
                )}
              </p>
              <button className="gold" onClick={() => start(0)}>
                <Play fill="currentColor" />
                {t("Mula Main", "Start Playing")}
              </button>
              <div className="meta">
                <Target />5 {t("Misi", "Missions")} <b>•</b> <Clock />
                2–3 {t("minit", "min")}
              </div>
            </article>
            <div className="art">
              <Cat />
              <Mail />
              <TriangleAlert />
              <Lock />
              <MessageCircle />
            </div>
          </section>
        ) : i === 5 ? (
          <section className="results">
            {Array.from({ length: 45 }, (_, j) => (
              <i
                key={j}
                style={{
                  left: ((j * 37) % 100) + "%",
                  animationDelay: -j * 0.17 + "s",
                  background: ["#79f1df", "#ffcf55", "#ff786b"][j % 3],
                }}
              />
            ))}
            <Medal size={76} className="badge" />
            <h2>
              {score === 5
                ? brand
                : score === 4
                  ? t("Pelindung Digital", "Digital Guardian")
                  : score === 3
                    ? t("Detektif Junior", "Junior Detective")
                    : t("Detektif Pelatih", "Detective in Training")}{" "}
              · {score}/5
            </h2>
            <strong>
              {t("BERHENTI. FIKIR. LINDUNGI.", "STOP. THINK. PROTECT.")}
            </strong>
            {titles.map((x, j) => (
              <details key={j} open={j === answers.indexOf(false)}>
                <summary>
                  {answers[j] ? "✅" : "❌"} {x}
                </summary>
                {tips[j]}
              </details>
            ))}
            <button className="gold" onClick={() => start(-1)}>
              {t("Pemain Seterusnya", "Next Player")}
            </button>{" "}
            <button onClick={() => start(0)}>
              {t("Main Lagi", "Play Again")}
            </button>
          </section>
        ) : (
          <section className="game">
            <div className="progress">
              {t("Misi", "Mission")} {i + 1}/5{" "}
              {titles.map((_, j) => (
                <span
                  key={j}
                  style={{ background: j <= i ? "#79f1df" : "#344968" }}
                />
              ))}{" "}
              <b key={score}>
                <Star fill="#ffcf55" />
                {score}/5
              </b>
            </div>
            <div className="split">
              <div className={"phone p" + i}>
                <div className="time">
                  9:41 <Wifi size={17} />
                  <BatteryFull size={20} />
                </div>
                {i === 0 ? (
                  <>
                    <div className="sender">
                      <Gift /> Rezeki Mega
                    </div>
                    <div
                      className={"bubble " + (done ? "warn" : "")}
                      key={+ready}
                    >
                      {!ready ? (
                        t("Sedang menaip …", "Typing …")
                      ) : (
                        <>
                          🎉{" "}
                          {t(
                            "Tahniah! Anda menang",
                            "Congratulations! You won",
                          )}{" "}
                          <u>RM500</u>! {t("Tuntut dalam", "Claim within")}{" "}
                          <u>{t("5 minit", "5 minutes")}</u>!<br />
                          <u>bonus500.invalid/claim</u>
                        </>
                      )}
                    </div>
                  </>
                ) : i === 1 ? (
                  <>
                    <div className={ring ? "ring" : ""}>
                      <UserRound size={60} />
                    </div>
                    Bank Awan
                    <small>
                      {done
                        ? t("Panggilan tamat", "Call ended")
                        : called
                          ? new Date(seconds * 1000).toISOString().slice(14, 19)
                          : t("Panggilan masuk…", "Incoming call…")}
                    </small>
                    {called || done ? (
                      <div className="bubble">
                        {t(
                          "Akaun anda disekat. Berikan kod OTP untuk aktifkan semula.",
                          "Your account is blocked. Tell me your OTP to reactivate it.",
                        )}
                      </div>
                    ) : (
                      <div className="pair">
                        <button onClick={() => answer(true)}>
                          <PhoneOff />
                          {t("Tolak", "Decline")}
                        </button>
                        <button onClick={() => call(true)}>
                          <Phone />
                          {t("Jawab", "Accept")}
                        </button>
                      </div>
                    )}
                  </>
                ) : i === 2 ? (
                  <>
                    <div className="sender">
                      <UserRound />
                      {t("Hantaran baharu", "New post")}
                    </div>
                    <div className="grid">
                      {[
                        t("Pas masuk", "Boarding pass"),
                        t("Makanan", "Meal"),
                        t("Kad pengenalan", "ID card"),
                        t("Pemandangan", "Landscape"),
                      ].map((x, j) => (
                        <div key={j}>
                          <button
                            disabled={done}
                            aria-pressed={selected.includes(j)}
                            className={done ? (j % 2 ? "yes" : "no") : ""}
                            onClick={() => toggle(j)}
                          >
                            {j % 2 ? (
                              <svg viewBox="0 0 120 56" width="100%">
                                {j === 1 ? (
                                  <>
                                    <ellipse
                                      cx="60"
                                      cy="28"
                                      rx="43"
                                      ry="27"
                                      fill="white"
                                    />
                                    <ellipse
                                      cx="60"
                                      cy="28"
                                      rx="35"
                                      ry="22"
                                      fill="#eda337"
                                    />
                                    <path
                                      d="M33 25Q49 3 72 19T65 43Q31 45 33 25"
                                      fill="#fff6de"
                                    />
                                    <circle
                                      cx="55"
                                      cy="27"
                                      r="11"
                                      fill="orange"
                                    />
                                    <circle
                                      cx="83"
                                      cy="24"
                                      r="7"
                                      fill="#659932"
                                    />
                                  </>
                                ) : (
                                  <>
                                    <circle
                                      cx="82"
                                      cy="17"
                                      r="13"
                                      fill="#ffcf55"
                                    />
                                    <path
                                      fill="#297775"
                                      d="M0 55L45 6L100 55"
                                    />
                                    <path
                                      fill="#45b998"
                                      d="M32 56L80 22L120 56"
                                    />
                                  </>
                                )}
                              </svg>
                            ) : j ? (
                              <UserRound />
                            ) : (
                              <Plane />
                            )}
                            {selected.includes(j) ? "✓ " : ""}
                            {x}
                          </button>
                          {j % 2 === 0 && (
                            <button className="hot" onClick={() => inspect(j)}>
                              {j ? "XX-XX-1234" : "PNR: ABC123"}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <small>
                      {hint < 0
                        ? t(
                            "Tekan kod bertitik untuk petunjuk.",
                            "Tap a dotted code for a clue.",
                          )
                        : hint
                          ? t(
                              "Nombor ini mengenal pasti anda.",
                              "This number identifies you.",
                            )
                          : t(
                              "Kod ini boleh mendedahkan butiran perjalanan.",
                              "This code can reveal trip details.",
                            )}
                    </small>
                  </>
                ) : i === 3 ? (
                  <>
                    <div className="sender">
                      <UserRound />
                      {t("Nombor tidak dikenali", "Unknown number")}
                    </div>
                    <small>
                      {t(
                        "“Dik, ini abang. Tolong hantar RM300 sekarang!”",
                        "“It’s your brother. Send RM300 now, please!”",
                      )}
                    </small>
                    <audio
                      ref={audio}
                      src={english ? en : ms}
                      onEnded={() => play(false)}
                      muted={!sound}
                    />
                    <div className="wave" style={{ margin: "14px 0" }}>
                      <button
                        aria-label={
                          playing ? t("Jeda", "Pause") : t("Main", "Play")
                        }
                        onClick={() => {
                          if (playing) audio.current?.pause();
                          else {
                            mute(true);
                            audio.current?.play();
                          }
                          play(!playing);
                        }}
                      >
                        {playing ? <Pause /> : <Play />}
                      </button>
                      {Array.from({ length: 28 }, (_, j) => (
                        <span
                          key={j}
                          style={{
                            height: 10 + ((j * 23) % 39),
                            animationDelay: -j * 0.14 + "s",
                            animationPlayState: playing ? "running" : "paused",
                          }}
                        />
                      ))}
                    </div>
                    <div className="bubble" style={{ fontSize: 17 }}>
                      {t(
                        "Simulasi penipuan. Seseorang mengaku sebagai abang anda. Dia kata telefonnya rosak dan minta RM300 dengan segera. Apa tindakan anda?",
                        "Scam simulation. Someone claims to be your brother. He says his phone broke and asks for RM300 urgently. What should you do?",
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="vault">
                      <div className="seal" key={done ? "done" : "open"}>
                        {done ? (
                          ok ? (
                            <ShieldCheck />
                          ) : (
                            <TriangleAlert />
                          )
                        ) : (
                          <Fingerprint />
                        )}
                      </div>
                      <small>
                        {t("E-mel baharu Aina", "Aina’s new email")}
                      </small>
                      {order.map((j) => (
                        <button
                          key={j}
                          className={
                            "key " +
                            (done && j === 0
                              ? "yes"
                              : done && selected[0] === j
                                ? "miss"
                                : "")
                          }
                          disabled={done}
                          aria-pressed={selected[0] === j}
                          onClick={() => {
                            pick([j]);
                            if (sound) ding(740);
                          }}
                        >
                          {done && j === 0 ? (
                            <Check />
                          ) : done && selected[0] === j ? (
                            <X />
                          ) : (
                            <KeyRound />
                          )}
                          <span>
                            <code>{keys[j][0]}</code>
                            {keys[j][1]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <article aria-live="polite">
                <h2>{titles[i]}</h2>
                {done ? (
                  <div className="feedback">
                    <strong style={{ color: ok ? "#79f1df" : "#ff998d" }}>
                      {ok
                        ? t("Tepat sekali!", "Well spotted!")
                        : t("Hampir berjaya!", "Good try!")}
                    </strong>
                    {i === 4 && <p>{reasons[selected[0]]}</p>}
                    <p>{tips[i]}</p>
                    <button className="gold" onClick={() => start(i + 1)}>
                      {i === 4
                        ? t("Lihat Keputusan", "See Results")
                        : t("Misi Seterusnya", "Next Mission")}
                    </button>
                  </div>
                ) : (
                  <p>
                    {
                      [
                        t("Apa tindakan anda?", "What will you do?"),
                        called
                          ? t("Apa jawapan anda?", "How will you respond?")
                          : t(
                              "Bank telefon anda. Jawab atau tolak?",
                              "Your bank is calling. Accept or decline?",
                            ),
                        t(
                          "Pilih semua gambar yang selamat dikongsi. Tekan sekali lagi untuk batal.",
                          "Select all photos safe to share. Tap again to deselect.",
                        ),
                        t(
                          "Jika suara itu mirip suara abang, apa tindakan anda?",
                          "What if the voice sounds like your brother?",
                        ),
                        t(
                          "Kata laluan manakah paling selamat untuk e-mel baharu Aina? Pilih satu pada telefon.",
                          "Which password is safest for Aina’s new email? Choose one on the phone.",
                        ),
                      ][i]
                    }
                  </p>
                )}
                {!ring &&
                  i !== 2 &&
                  i !== 4 &&
                  order.map((j) => (
                    <button
                      key={j}
                      className={"choice " + (done && j === 0 ? "yes" : "")}
                      disabled={done || (!i && !ready)}
                      onClick={() => answer(!j)}
                    >
                      {done && !j && <Check />}
                      {choices[i][j]}
                    </button>
                  ))}
                {!done && (i === 2 || i === 4) && (
                  <button
                    className="gold"
                    disabled={!selected.length}
                    onClick={() =>
                      answer(
                        i === 2
                          ? selected.length === 2 &&
                              selected.every((j) => j % 2)
                          : selected[0] === 0,
                      )
                    }
                  >
                    {i === 4 ? t("Kunci akaun", "Lock account") : check}
                  </button>
                )}
              </article>
            </div>
          </section>
        )}
      </main>
      <footer>
        UTM <b>•</b> Karnival BJB Larkin Kita 2027 <b>•</b> IT in Business
        <button
          aria-label={t("Tetapan", "Settings")}
          onClick={() => modal.current?.showModal()}
        >
          <Settings size={21} />
        </button>
      </footer>
      <dialog ref={modal}>
        <button
          style={{ float: "right" }}
          aria-label={t("Tutup", "Close")}
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h3>{t("Statistik penganjur", "Organiser statistics")}</h3>
        {rows.map(([a, b], j) => (
          <div className="row" key={j}>
            {a}
            <b>{b}</b>
          </div>
        ))}
        <button
          onClick={() => {
            let a = document.createElement("a");
            a.href =
              "data:text/csv;charset=utf-8," +
              encodeURIComponent(rows.map((r) => r.join(",")).join("\r\n"));
            a.download = "eagles.csv";
            a.click();
          }}
        >
          CSV
        </button>{" "}
        <button
          onClick={() =>
            confirm(t("Padam semua statistik?", "Erase all statistics?")) &&
            store(blank())
          }
        >
          {t("Set semula", "Reset")}
        </button>{" "}
        <button
          onClick={() => {
            modal.current?.close();
            start(-1);
          }}
        >
          {t("Laman utama", "Home")}
        </button>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
