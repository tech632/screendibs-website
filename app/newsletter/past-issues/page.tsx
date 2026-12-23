import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, localeTag } from "@/lib/i18n";
import { getIssues, weekLabel } from "@/lib/newsletter";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    title: `${t.meta.newsletterTitle}: ${t.newsletter.archiveTitle}`,
    description: t.meta.newsletterDescription,
  };
}

/* Every issue but the latest, newest on top, each by its week and headlines. */
export default async function PastIssuesPage() {
  const { locale, t } = await getDictionary();
  const n = t.newsletter;
  const past = getIssues().slice(1);

  return (
    <main className="page nl-page">
      <section className="nl-top">
        <p className="eyebrow">
          <Link href="/newsletter">{n.eyebrow}</Link>
        </p>
        <h1>{n.archiveTitle}</h1>
        {n.englishOnly ? (
          <p className="note" lang={localeTag(locale)}>
            {n.englishOnly}
          </p>
        ) : null}
      </section>

      <section className="nl-archive">
        <ol className="nl-archive-list">
          {past.map((issue) => (
            <li key={issue.week}>
              <Link href={`/newsletter/${issue.week}`}>
                <span className="nl-archive-week">
                  {n.weekOf} {weekLabel(issue.week, locale)}
                </span>
                <span className="nl-archive-titles" lang="en">
                  {issue.posts.map((p) => (
                    <span key={p.title}>{p.title}</span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <nav className="nl-more">
        <Link href="/newsletter">{n.latest}</Link>
      </nav>
    </main>
  );
}
