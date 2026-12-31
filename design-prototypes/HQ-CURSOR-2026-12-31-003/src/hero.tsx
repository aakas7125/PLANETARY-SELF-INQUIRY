import { useHousehold } from "@/store/household";

const DEFAULT_NAMES = ["You", "The one beside you", "A child", "A parent"] as const;
const FIELD_LABELS = ["1 · You", "2 · Beside you", "3 · A child", "4 · A parent"] as const;

export function HomeDestinations({ labelledBy }: { labelledBy: string }) {
  return (
    <nav className="home-destinations" aria-labelledby={labelledBy}>
      <p id={labelledBy} className="home-destinations-kicker">
        Choose where to continue:
      </p>
      <p className="home-destinations-hint">
        Click a card, keep scrolling for the ledger, or scroll right for the climate story.
        <span className="home-destinations-hint-touch"> On a phone, you can also swipe.</span>
      </p>
      <div className="home-destinations-grid">
        <a className="home-dest-card home-dest-card-pine" href="#ledger" data-dir="down">
          <span className="home-dest-arrow" aria-hidden>
            ↓
          </span>
          <span className="home-dest-copy">
            <span className="home-dest-label">Household Ledger</span>
            <span className="home-dest-subtitle">Explore your household’s footprint</span>
          </span>
        </a>
        <a className="home-dest-card home-dest-card-clay" href="#story" data-dir="right">
          <span className="home-dest-arrow" aria-hidden>
            →
          </span>
          <span className="home-dest-copy">
            <span className="home-dest-label">Climate Change & Injustice</span>
            <span className="home-dest-subtitle">See how warming affects lives unequally</span>
          </span>
        </a>
      </div>
    </nav>
  );
}

export function PreviewHero() {
  const names = useHousehold((s) => s.names);
  const setName = useHousehold((s) => s.setName);

  return (
    <section id="top" className="home-editorial">
      <p className="home-kicker">A living ledger</p>
      <h1 id="home-title" tabIndex={-1} className="home-title">
        If you want to protect just four people, you have to protect the whole planet.
      </h1>
      <p className="home-intro">
        There is no private climate. This page investigates whether the people you call
        “mine” can in fact be protected independently of the ecological and human systems
        you call “other.” Science traces the dependencies.{" "}
        <a
          className="home-intro-link"
          href="https://acharyaprashant.org/en/ap-framework"
          target="_blank"
          rel="noreferrer"
        >
          Acharya Prashant’s AP Framework
        </a>{" "}
        is a lens for self-inquiry — not a verdict on your motives, and not a theorem
        already proved.
      </p>

      <div className="home-name-card">
        <p className="home-name-kicker">Name the four you would save</p>
        <div className="home-name-grid">
          {names.map((name, i) => {
            const illustrative = name === DEFAULT_NAMES[i];
            return (
              <label key={i} className="home-name-field">
                <span className="home-name-label">{FIELD_LABELS[i]}</span>
                <input
                  value={name}
                  onChange={(e) => setName(i as 0 | 1 | 2 | 3, e.target.value)}
                  className={illustrative ? "home-name-input is-illustrative" : "home-name-input is-typed"}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
            );
          })}
        </div>
        <p className="home-name-help">
          Name them. Then follow how far the systems that keep them alive actually reach.
        </p>
      </div>

      <HomeDestinations labelledBy="home-continue-after-names" />
    </section>
  );
}
