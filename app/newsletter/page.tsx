import type { Metadata } from "next";
import Link from "next/link";
import NewsletterIssue from "@/components/NewsletterIssue";
import { getDictionary, localeTag } from "@/lib/i18n";
import { getIssues, weekLabel } from "@/lib/newsletter";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.meta.newsletterTitle, description: t.meta.newsletterDescription };
}

/* The latest issue in full. Older ones are listed at /newsletter/past-issues. */
export default async function NewsletterPage() {
  const { locale, t } = await getDictionary();
  const n = t.newsletter;
  const [latest, ...past] = getIssues();

  return (
    <main className="page nl-page">
      <section className="nl-top">
        {/* Nov 13 meeting: the masthead is the big title, the week a medium line under it. */}
        <h1>{n.eyebrow}</h1>
        {latest ? <p className="nl-date">{`${n.weekOf} ${weekLabel(latest.week, locale)}`}</p> : null}
        <p className="lede">{n.lede}</p>
        {n.englishOnly ? (
          <p className="note" lang={localeTag(locale)}>
            {n.englishOnly}
          </p>
        ) : null}
        {past.length ? (
          <p className="nl-past-link">
            <Link href="/newsletter/past-issues">{n.archiveTitle}</Link>
          </p>
        ) : null}
      </section>

      {latest ? <NewsletterIssue issue={latest} /> : <p className="nl-empty">{n.empty}</p>}

      {past.length ? (
        <nav className="nl-more">
          <Link href="/newsletter/past-issues">{n.archiveTitle}</Link>
        </nav>
      ) : null}
    </main>
  );
}
