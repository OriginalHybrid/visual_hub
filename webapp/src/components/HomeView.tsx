import { Icon, type IconName } from "./Icon";
import { sdHash, type SdRoute } from "../lib/sd-url";

interface ModeCard {
  href: string;
  icon: IconName;
  label: string;
  title: string;
  text: string;
  stats: string[];
  cta: string;
}

const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "layers",
    title: "Switch clouds",
    text: "Relabel every component for AWS, Google Cloud, Azure or open source in one click.",
  },
  {
    icon: "play",
    title: "Play walkthroughs",
    text: "Follow a request hop by hop — upload a video, book a seat, pay a merchant.",
  },
  {
    icon: "grid",
    title: "Inspect components",
    text: "Every building block with its options per provider, pitfalls and where it is used.",
  },
  {
    icon: "bulb",
    title: "Learn the patterns",
    text: "Caching, sharding, fan-out, sagas, idempotency — explained and linked to real designs.",
  },
];

/** Landing page: what each of the three modes offers, plus the System Design feature set. */
export function HomeView({ learnNum, sdRoute }: { learnNum: number; sdRoute: SdRoute | null }) {
  const modes: ModeCard[] = [
    {
      href: `#/q/${learnNum}`,
      icon: "book",
      label: "Coding",
      title: "Algorithms, step by step",
      text: "Every problem from the catalogue with a Python solution, plus hand-authored walkthroughs that trace the algorithm through a concrete example.",
      stats: ["1,821 problems", "1,812 solutions", "Visual lessons"],
      cta: "Open Coding",
    },
    {
      href: "#/sql",
      icon: "database",
      label: "SQL",
      title: "SQL, visualized",
      text: "Every query from the classic SQL tutorial traced clause by clause against sample rows: watch the pipeline run and see what each clause keeps or drops.",
      stats: ["11 sections", "116 queries", "Clause traces"],
      cta: "Open SQL",
    },
    {
      href: sdHash(sdRoute ?? { kind: "sd", view: "hub" }),
      icon: "layers",
      label: "System Design",
      title: "How large systems are built",
      text: "Interactive architectures for YouTube, Uber, Amazon and more: switch cloud providers, play request walkthroughs, inspect every component and learn the patterns.",
      stats: ["64 designs", "36 components", "27 concepts", "10 LLD"],
      cta: "Open System Design",
    },
  ];

  return (
    <main className="home">
      <header className="home__hero">
        <p className="home__eyebrow">VISUALHUB · THREE WAYS TO LEARN</p>
        <h1>See it run. Then understand it.</h1>
        <p className="home__intro">
          Three visual explainers in one app: algorithms, SQL and the architecture behind large systems. Pick a mode
          to start, or jump back into where you left off.
        </p>
      </header>

      <ul className="home__modes">
        {modes.map((mode) => (
          <li key={mode.label}>
            <a className="home-card" href={mode.href}>
              <span className="home-card__icon" aria-hidden>
                <Icon name={mode.icon} />
              </span>
              <span className="home-card__label">{mode.label}</span>
              <span className="home-card__title">{mode.title}</span>
              <span className="home-card__text">{mode.text}</span>
              <span className="home-card__stats">
                {mode.stats.map((stat) => (
                  <span key={stat}>{stat}</span>
                ))}
              </span>
              <span className="home-card__cta">
                {mode.cta}
                <Icon name="chevron" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <section className="home__sd" aria-labelledby="home-sd-title">
        <div className="home__sd-head">
          <h2 id="home-sd-title">Inside System Design</h2>
          <p>What the tab gives you beyond the write-ups.</p>
        </div>
        <ul className="home__features">
          {features.map((feature) => (
            <li key={feature.title} className="home-feature">
              <span className="home-feature__icon" aria-hidden>
                <Icon name={feature.icon} />
              </span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
