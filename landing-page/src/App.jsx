import "./App.css";
import jeejaLogo from "./assets/jeeja.png";
import bearLogo from "./assets/bear_logo.png";
import { Link, Route, Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/explore" element={<ExplorePage />} />
    </Routes>
  );
}

function HomePage() {
  const adventures = [
    {
      title: "Rainbow Story Forest",
      note: "Kids follow a friendly guide through mini stories, sounds, and word games.",
    },
    {
      title: "Ocean Number Quest",
      note: "Count sea treasures, solve simple puzzles, and celebrate progress with cheers.",
    },
    {
      title: "Space Explorer Lab",
      note: "Practice curiosity through tiny science moments and ask-why conversations.",
    },
    {
      title: "Kindness Town",
      note: "Learn social habits, empathy, and daily routines through character role play.",
    },
    {
      title: "Music and Movement Park",
      note: "Move, clap, and sing along while building memory and listening skills.",
    },
  ];

  const benefits = [
    "Interactive characters that keep children engaged and curious",
    "Tailored learning journeys based on age, interests, and pace",
    "Parent controls for routines, rest windows, and screen boundaries",
    "Progress visibility so families can support growth with confidence",
  ];

  const delightMoments = [
    "Character high-fives and celebration sounds after each mini-win",
    "Name-based greetings that make every session feel personal",
    "Bedtime and break-time story goodbyes with calm transitions",
    "Sticker-style rewards that unlock playful surprise scenes",
    "Friendly daily check-ins that build routine and confidence",
  ];

  return (
    <div className="page">
      <header className="topbar">
        <p className="brand">
          <Link to="/" className="brand-link" aria-label="jeeja home">
            <img className="brand-logo" src={jeejaLogo} alt="jeeja logo" />
          </Link>
        </p>
        <div className="topbar-actions">
          <Link className="pill-link secondary" to="/about">
            About
          </Link>
          <a className="pill-link" href="/login">
            Parent Login
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-badge">
            Ages 0 to 8 • Voice + Animation • Parent Moderation
          </div>
          <div className="hero-title-row">
            <h1>
              A cute AI learning pal that calls your child by name and learns
              how they learn.
            </h1>
            <img className="hero-bear-image" src={bearLogo} alt="jeeja logo" />
          </div>
          <p className="hero-copy">
            jeeja is a fullstack interactive learning world where animated
            characters teach through playful conversations, guided activities,
            and story-based exploration. Every lesson adapts to each
            child&apos;s age, interests, and progress patterns.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/explore">
              Start An Adventure
            </a>
            <a
              className="btn btn-secondary"
              href="/accounts/profiles/preferences"
            >
              Configure Profile
            </a>
          </div>
          <div className="floating-bubbles" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </section>

        <section className="section">
          <h2>What problem jeeja solves</h2>
          <p>
            Most kids content is passive. jeeja creates a two-way relationship:
            characters ask questions, wait for voice responses, react with
            emotion, and guide children through meaningful tasks. This can
            improve speech confidence, habit formation, social imagination, and
            support expressive learning for children including those with ADHD.
          </p>
        </section>

        <section className="section">
          <h2>Why families choose jeeja</h2>
          <div className="simple-grid">
            {benefits.map((item) => (
              <article key={item} className="mini-card">
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Core learner flow</h2>
          <div className="flow-grid">
            <article>
              <h3>1. Parent onboarding</h3>
              <p>Sign in with OAuth and set up account-level controls.</p>
            </article>
            <article>
              <h3>2. Profile setup</h3>
              <p>
                Create learner profile, interests, activity windows, and rest
                periods.
              </p>
            </article>
            <article>
              <h3>3. First-time welcome</h3>
              <p>
                Character introduces itself and starts age-appropriate
                activities.
              </p>
            </article>
            <article>
              <h3>4. Daily loop</h3>
              <p>
                Track discussions, refine lessons, and surface progress to
                parents.
              </p>
            </article>
          </div>
        </section>

        <section className="section">
          <h2>Fun adventures kids can jump into</h2>
          <div className="cards-grid">
            {adventures.map((adventure) => (
              <article key={adventure.title} className="route-card">
                <p className="route">New world</p>
                <h3>{adventure.title}</h3>
                <p>{adventure.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section playful-note">
          <h2>Kid delight moments</h2>
          <div className="simple-grid">
            {delightMoments.map((item) => (
              <article key={item} className="mini-card">
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section cta-panel">
          <h2>Bring magical learning into everyday routines</h2>
          <p>
            Start with one profile in minutes, launch daily learning adventures,
            and watch each session become smarter and more personal over time.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/login">
              Get Started
            </a>
            <a className="btn btn-secondary" href="/accounts">
              View Parent Account
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>jeeja • Interactive early childhood development platform</p>
      </footer>
    </div>
  );
}

function AboutPage() {
  const needs = [
    {
      title: "Children need conversation, not just consumption",
      body: "Most screen content talks at children. Early learners develop faster when they are asked questions, encouraged to respond, and guided through back-and-forth dialogue.",
    },
    {
      title: "Families need support for modern routines",
      body: "Parents are balancing work, home, and learning support. A guided interactive companion helps keep routines consistent without replacing real parenting.",
    },
    {
      title: "Personalized learning matters early",
      body: "Two children the same age can have very different interests and expression styles. Adaptive sessions make learning feel less frustrating and more joyful.",
    },
    {
      title: "Safe digital spaces should be the default",
      body: "Young children need moderated environments, predictable boundaries, and parent visibility so growth and safety happen together.",
    },
  ];

  return (
    <div className="page">
      <header className="topbar">
        <p className="brand">
          <Link to="/" className="brand-link" aria-label="jeeja home">
            <img className="brand-logo" src={jeejaLogo} alt="jeeja logo" />
          </Link>
        </p>
        <div className="topbar-actions">
          <Link className="pill-link secondary" to="/">
            Home
          </Link>
          <a className="pill-link" href="/login">
            Parent Login
          </a>
        </div>
      </header>

      <main>
        <section className="hero about-hero">
          <div className="hero-badge">Why this matters now</div>
          <div className="hero-title-row">
            <h1>
              Why children need interactive learning companions like jeeja
            </h1>
            <img
              className="hero-bear-image"
              src={bearLogo}
              alt="jeeja mascot"
            />
          </div>
          <p className="hero-copy">
            The first years of life shape confidence, speech, curiosity, and
            emotional habits. jeeja exists to turn passive screen time into
            active learning time with guided dialogue, playful practice, and
            family-aware routines.
          </p>
        </section>

        <section className="section">
          <h2>The need this app addresses</h2>
          <div className="cards-grid">
            {needs.map((need) => (
              <article key={need.title} className="route-card">
                <h3>{need.title}</h3>
                <p>{need.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section cta-panel">
          <h2>Built for joyful learning and parent trust</h2>
          <p>
            jeeja helps children feel seen while helping parents stay in
            control. It is playful, age-aware, and designed to support healthy
            early development through interaction.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/">
              Back to Homepage
            </Link>
            <a className="btn btn-secondary" href="/login">
              Parent Login
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>jeeja • Interactive early childhood development platform</p>
      </footer>
    </div>
  );
}

function ExplorePage() {
  const scenes = [
    {
      title: "Morning Greeting",
      body: "A friendly character says hello, checks the child’s mood, and starts the day with a warm prompt.",
    },
    {
      title: "Learning Quest",
      body: "The child explores a themed scene, answers questions, and completes tiny interactive tasks.",
    },
    {
      title: "Calm Break Time",
      body: "A short rest moment with gentle music, breathing prompts, and a soft transition before the next activity.",
    },
    {
      title: "Progress Celebration",
      body: "Wins are reinforced with animations, praise, and parent-visible progress summaries.",
    },
  ];

  return (
    <div className="page">
      <header className="topbar">
        <p className="brand">
          <Link to="/" className="brand-link" aria-label="jeeja home">
            <img className="brand-logo" src={jeejaLogo} alt="jeeja logo" />
          </Link>
        </p>
        <div className="topbar-actions">
          <Link className="pill-link secondary" to="/about">
            About
          </Link>
          <Link className="pill-link secondary" to="/">
            Home
          </Link>
        </div>
      </header>

      <main>
        <section className="hero about-hero">
          <div className="hero-badge">Explore the day with a character</div>
          <div className="hero-title-row">
            <h1>Pick a scene and start a playful learning adventure</h1>
            <img
              className="hero-bear-image"
              src={bearLogo}
              alt="jeeja mascot"
            />
          </div>
          <p className="hero-copy">
            The explore page is the child’s daily entry point. It is where
            characters greet, guide, teach, and gently transition children
            through activities that match their age, interests, and attention
            span.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/login">
              Start Session
            </a>
            <Link className="btn btn-secondary" to="/about">
              Why It Matters
            </Link>
          </div>
        </section>

        <section className="section">
          <h2>Today’s adventure scenes</h2>
          <div className="cards-grid">
            {scenes.map((scene) => (
              <article key={scene.title} className="route-card">
                <h3>{scene.title}</h3>
                <p>{scene.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section cta-panel">
          <h2>Made for guided daily interactions</h2>
          <p>
            Explore should feel like opening a storybook that talks back. Each
            visit can include teaching, emotional check-ins, and a safe way to
            build confidence over time.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/">
              Back Home
            </Link>
            <a
              className="btn btn-secondary"
              href="/accounts/profiles/preferences"
            >
              Set Preferences
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>jeeja • Interactive early childhood development platform</p>
      </footer>
    </div>
  );
}

export default App;
