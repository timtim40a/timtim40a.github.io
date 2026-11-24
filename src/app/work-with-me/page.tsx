import projects from "../../../public/projects/projects.json";
import artworks from "../../../public/artworks/artworks.json";
import packages from "../../../public/work-with-me/packages.json";
import quotes from "../../../public/work-with-me/example-quotes.json";
import Tile from "../_components/tile/Tile";
import ContactForm from "./ContactForm";
import styles from "./workWithMe.module.css";

// Rendered per request, so the random tile changes on every page load.
export const dynamic = "force-dynamic";

const tiles = [...projects, ...artworks];

export default function WorkWithMe() {
    // eslint-disable-next-line react-hooks/purity -- server component, rendered once per request
    const tile = tiles[Math.floor(Math.random() * tiles.length)];

    return (
        <main className={styles.page}>
            <h1>Work with me</h1>
            <p>
                I build websites for artists, performers, collectives and small
                creative organisations: sites that show your work properly, are
                easy for you to update, and don&apos;t need a developer every
                time you add a new piece.
            </p>

            <div className={styles.row}>
                <ol className={styles.box} aria-label="How it works">
                    <li>
                        <strong>Chat.</strong> You tell me what you need, what
                        you have already (a design, a Squarespace, just an
                        Instagram) and your rough budget.
                    </li>
                    <li>
                        <strong>Quote.</strong>
                        {" "}I send a one-page fixed-price quote listing exactly
                        what&apos;s included.
                    </li>
                    <li>
                        <strong>Build.</strong> 50% upfront, then I design
                        and/or build, with set review rounds along the way.
                    </li>
                    <li>
                        <strong>Launch.</strong> I put the site live, show you
                        how to edit it, and you pay the remaining 50%.
                    </li>
                </ol>
                <div className={styles.box}>
                    <Tile {...tile} />
                </div>
            </div>

            <h2>
                Packages
                <span aria-hidden="true">
                    <br />
                    Packages
                </span>
            </h2>
            <div className={styles.packages}>
                {packages.map((p) => (
                    <details key={p.name} className={styles.box}>
                        <summary>
                            <strong>
                                {p.name} · {p.price}
                            </strong>
                        </summary>
                        <p>{p.description}</p>
                        <p>Review rounds: {p.reviewRounds}</p>
                    </details>
                ))}
            </div>
            <p className={styles.hint}>Tap a package for details</p>

            <div className={`${styles.row} ${styles.includes}`}>
                <div>
                    <h3>All packages include:</h3>
                    <ul className={styles.dashed}>
                        <li>Mobile and tablet layouts</li>
                        <li>A contact form</li>
                        <li>Basic SEO so people can find you on Google</li>
                        <li>
                            An editing system so you can update content
                            yourself
                        </li>
                        <li>Help connecting your domain and hosting</li>
                    </ul>
                </div>
                <p className={styles.dots} aria-hidden="true">
                    ....
                </p>
                <div>
                    <h3>…and don&apos;t:</h3>
                    <ul className={styles.dashed}>
                        <li>Online shop or payments</li>
                        <li>Writing your text (copywriting)</li>
                        <li>Photography of your work</li>
                        <li>Logo or branding</li>
                        <li>
                            Domain and hosting fees (paid directly to the
                            provider, usually £5–£20/month)
                        </li>
                        <li>Ongoing maintenance after launch</li>
                    </ul>
                </div>
            </div>

            <div className={styles.row}>
                <div>
                    <h2>Good to know</h2>
                    <ol>
                        <li>
                            If you have a website or two you like, send them
                            over as well — that way I&apos;ll understand your
                            taste better.
                        </li>
                        <li>
                            I don&apos;t do templates. Everything you get is
                            handcrafted and planned by a human.
                        </li>
                        <li>
                            If anything would change the price, I&apos;ll tell
                            you first and we&apos;ll discuss it. You&apos;ll
                            never be surprised by an unexpected number.
                        </li>
                        <li>{"{{DISCOUNT_LINE}}"}</li>
                    </ol>
                </div>
                <div className={styles.rounds}>
                    <h3>How review rounds work</h3>
                    <p>
                        A review round is one combined list of feedback, which
                        I then implement. Each package includes a set number of
                        rounds, so projects stay on time and on budget. Extra
                        rounds are £100–£150 each, and I&apos;ll always tell you
                        before one starts.
                    </p>
                </div>
            </div>

            <hr className={styles.divider} />
            <details>
                <summary>
                    <h2>
                        Example quotes{" "}
                        <span className={styles.chevron} aria-hidden="true">
                            v
                        </span>
                    </h2>
                </summary>
                <p>
                    <em>
                        These are illustrations — your quote depends on your
                        project.
                    </em>
                </p>
                <ul className={styles.dashed}>
                    {quotes.map((q) => (
                        <li key={q.title}>
                            <strong>{q.title}</strong> {q.details}
                        </li>
                    ))}
                </ul>
            </details>

            <hr className={styles.divider} />
            <h2>
                Contact me <span aria-hidden="true">&gt;</span>
            </h2>
            <p>
                Tell me a bit about your work and what you need. I&apos;ll reply
                within two working days.
            </p>
            <ContactForm />
        </main>
    );
}
