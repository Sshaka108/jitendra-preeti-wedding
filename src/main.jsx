
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Music2,
  Pause,
  Share2,
  Navigation,
  Sparkles
} from "lucide-react";
import "./style.css";

const WEDDING_DATE = new Date("2027-02-16T17:00:00+05:30");
const MUSIC_FILE = "/audio/wedding-music.mp3";

const FAMILY_ADDRESS =
  "Village Kolana, PO Bajna, District Mathura, Uttar Pradesh";

const FAMILY_MAP =
  "https://www.google.com/maps/search/?api=1&query=Village+Kolana+Bajna+Mathura+Uttar+Pradesh";

const RESORT_MAP =
  "https://www.google.com/maps/search/?api=1&query=Gomti+Resort+Kher+Bypass+Road+Aligarh";

function OrnamentalMark() {
  return (
    <div className="ornament" aria-hidden="true">
      <span>✥</span>
      <b>ॐ</b>
      <span>✥</span>
    </div>
  );
}

function Countdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const distance = Math.max(0, WEDDING_DATE.getTime() - now);

  const units = [
    ["Days", Math.floor(distance / 86400000)],
    ["Hours", Math.floor(distance / 3600000) % 24],
    ["Minutes", Math.floor(distance / 60000) % 60],
    ["Seconds", Math.floor(distance / 1000) % 60]
  ];

  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div className="count-unit" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function EventCard({ date, day, title, time, place, address, maps, note }) {
  return (
    <article className="event-card">
      <div className="event-date">
        <span>{day}</span>
        <strong>{date}</strong>
        <small>FEB 2027</small>
      </div>

      <div className="event-info">
        <p className="eyebrow">{note}</p>
        <h3>{title}</h3>

        <p>
          <Clock3 size={16} />
          {time}
        </p>

        <p>
          <MapPin size={16} />
          {place}
        </p>

        <small className="address">{address}</small>

        <a
          className="text-link"
          href={maps}
          target="_blank"
          rel="noreferrer"
        >
          <Navigation size={14} /> Get directions
        </a>
      </div>
    </article>
  );
}

function App() {
  const audioRef = useRef(null);
  const [musicOn, setMusicOn] = useState(false);
  const [musicReady, setMusicReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const shareUrl = window.location.href;

  const shareText =
    "With joy in our hearts, we invite you to celebrate the wedding of Jeetendra Singh & Preeti on 16 February 2027. View the invitation: " +
    shareUrl;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onReady = () => setMusicReady(true);

    audio.addEventListener("canplaythrough", onReady);

    return () => audio.removeEventListener("canplaythrough", onReady);
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        alert(
          "Add your licensed MP3 as public/audio/wedding-music.mp3, then redeploy the site."
        );
      }
    }
  }

  async function shareInvite() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Jeetendra Singh & Preeti — Wedding Invitation",
          text: shareText,
          url: shareUrl
        });
      } catch {}
    } else {
      await navigator.clipboard.writeText(shareText);
      alert("Invitation link copied. You can now share it on WhatsApp.");
    }
  }

  return (
    <div className="site-shell">
      <audio
        ref={audioRef}
        src={MUSIC_FILE}
        loop
        preload="none"
        onPause={() => setMusicOn(false)}
        onPlay={() => setMusicOn(true)}
      />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">ॐ</span>
          <span>
            THE WEDDING OF
            <br />
            <b>JEETENDRA SINGH  & PREETI</b>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#story" onClick={() => setMenuOpen(false)}>
            Our Families
          </a>
          <a href="#events" onClick={() => setMenuOpen(false)}>
            Celebrations
          </a>
          <a href="#venue" onClick={() => setMenuOpen(false)}>
            Venue
          </a>
        </nav>

        <button
          className="music-button"
          onClick={toggleMusic}
          title="Play or pause wedding music"
        >
          {musicOn ? <Pause size={16} /> : <Music2 size={16} />}
          <span>{musicOn ? "Pause music" : "Play music"}</span>
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-pattern"></div>

          {Array.from({ length: 26 }, (_, i) => (
            <span
              key={i}
              className="flower-petal"
              style={{
                left: `${(i * 37) % 100}%`,
                animationDuration: `${10 + (i % 8) * 2}s`,
                animationDelay: `${-(i * 1.7)}s`,
                transform: `rotate(${i * 35}deg)`
              }}
            />
          ))}

          <div className="hero-content">
            <div className="ganesha">ॐ</div>
            <p className="hero-kicker">
              WITH THE BLESSINGS OF THE ALMIGHTY
            </p>

            <OrnamentalMark />

            <p className="script-line">Together with our families</p>

            <h1 className="hero-names">
              <span>Jeetendra Singh</span>
              <i>&</i>
              <span>Preeti</span>
            </h1>

            <p className="hero-subtitle">
              invite you to celebrate the beginning
              <br />
              of their beautiful journey together
            </p>

            <div className="hero-rule">
              <span>✦</span>
            </div>

            <p className="hero-date">
              TUESDAY <b>·</b> 16 FEBRUARY 2027
            </p>

            <a className="gold-button" href="#events">
              EXPLORE THE INVITATION <span>↓</span>
            </a>
          </div>

          <div className="hero-side left">A CELEBRATION OF LOVE</div>
          <div className="hero-side right">MATHURA · ALIGARH</div>
        </section>

        <section className="intro section" id="story">
          <div className="section-kicker">
            <Sparkles size={15} /> A NOTE FROM OUR FAMILIES
          </div>

          <h2>
            A joyous union,
            <br />
            <em>made more special by you.</em>
          </h2>

          <div className="intro-copy">
            <p>With the boundless grace of the Almighty,</p>

            <p>
              <b>Smt. Gayatri Devi & Shri Rishipal Singh</b>
            </p>

            <p className="small">
              Village Kolana, Bajna, Mathura, Uttar Pradesh
            </p>

            <p>
              cordially invite you to bless the wedding of their beloved son
            </p>

            <h3>Jeetendra Singh</h3>

            <p className="small-amp">with</p>

            <h3>Preeti</h3>

            <p>
              daughter of <b>Smt. Geeta Devi & Shri Manveer Singh</b>.
            </p>

            <p className="small">
              Village Sherpur, Pisawa, Aligarh, Uttar Pradesh
            </p>

            <p className="closing">
              Your gracious presence and blessings will make this occasion
              truly memorable.
            </p>
          </div>

          <div className="family-note">
            <span>✦</span>
            <p>With warm regards</p>
            <strong>Shri Veerpal Singh · Shri Rishipal Singh</strong>
            <small>And the entire family</small>
          </div>
        </section>

        <section className="count-section">
          <p className="section-kicker light">
            <CalendarDays size={15} /> SAVE THE DATE
          </p>

          <h2>
            Counting moments
            <br />
            <em>until forever.</em>
          </h2>

          <Countdown />

          <p className="count-caption">
            UNTIL THE CELEBRATIONS BEGIN
          </p>
        </section>

        <section className="events section" id="events">
          <div className="section-kicker">
            <Sparkles size={15} /> THE CELEBRATIONS
          </div>

          <h2>
            Three days of joy,
            <br />
            <em>one lifetime of memories.</em>
          </h2>

          <div className="event-group-label">
            SUNDAY · 14 FEBRUARY 2027
          </div>

          <EventCard
            day="SUN"
            date="14"
            title="Lagan Sagai"
            time="3:00 PM"
            place="Family Residence"
            address={FAMILY_ADDRESS}
            maps={FAMILY_MAP}
            note="THE FIRST CELEBRATION"
          />

          <EventCard
            day="SUN"
            date="14"
            title="Preetibhoj"
            time="4:00 PM"
            place="Family Residence"
            address={FAMILY_ADDRESS}
            maps={FAMILY_MAP}
            note="DINNER & TOGETHERNESS"
          />

          <div className="event-group-label second">
            MONDAY · 15 FEBRUARY 2027
          </div>

          <EventCard
  day="MON"
  date="15"
  title="Haldi & Mehndi"
  time="11:00 AM"
  place="Family Residence"
  address={FAMILY_ADDRESS}
  maps={FAMILY_MAP}
  note="CELEBRATING TOGETHER"
/>

          <div className="event-group-label second">
            TUESDAY · 16 FEBRUARY 2027
          </div>

          <EventCard
            day="TUE"
            date="16"
            title="Ghudchadhi"
            time="4:00 PM"
            place="Family Residence"
            address={FAMILY_ADDRESS}
            maps={FAMILY_MAP}
            note="THE WEDDING PROCESSION"
          />

          <EventCard
            day="TUE"
            date="16"
            title="Baraat Departure"
            time="5:00 PM"
            place="Family Residence"
            address={FAMILY_ADDRESS}
            maps={FAMILY_MAP}
            note="LET THE CELEBRATION BEGIN"
          />
        </section>

        <section className="venue-section" id="venue">
          <div className="venue-inner">
            <div className="section-kicker light">
              <MapPin size={15} /> BARAAT DEPARTURE VENUE
            </div>

            <p className="venue-overline">
              THE BARAAT WILL DEPART FROM THE FAMILY RESIDENCE AND PROCEED TO THE WEDDING VENUE 
            </p>

            <h2>Gomti Resort</h2>

            <p className="venue-address">
              Kher Bypass Road, Aligarh
              <br />
              Uttar Pradesh, India
            </p>

            <a
              className="gold-button"
              href={RESORT_MAP}
              target="_blank"
              rel="noreferrer"
            >
              <Navigation size={16} /> OPEN IN GOOGLE MAPS
            </a>
          </div>
        </section>

        <section className="closing-section section">
          <div className="closing-flower">❧</div>

          <h2>
            Your presence is
            <br />
            <em>our greatest gift.</em>
          </h2>

          <p>
            We await the pleasure of your company
            <br />
            as we celebrate love, family and new beginnings.
          </p>

          <div className="signature">With love & blessings</div>

          <h3>
            Jeetendra Singh <span>&</span> Preeti
          </h3>

          <p className="family-signoff">
            SHRI VEERPAL SINGH · SHRI RISHIPAL SINGH
            <br />
            AND THE ENTIRE FAMILY
          </p>

          <button className="share-button" onClick={shareInvite}>
            <Share2 size={17} /> SHARE THIS INVITATION
          </button>
        </section>
      </main>

      <footer>
        <span>ॐ</span>
        <p>MADE WITH LOVE FOR JEETENDRA SINGH & PREETI</p>
        <small>14–16 FEBRUARY 2027 · MATHURA & ALIGARH</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
