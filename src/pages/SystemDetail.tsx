import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { systems } from "@/content/systems";

const SystemDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const work = systems.find((item) => item.slug === slug);
  return (
    <Layout>
      <article className="mx-auto max-w-4xl space-y-8 pb-8">
        <Link to="/projects" className="text-sm text-muted-foreground hover:underline">Back to work</Link>
        {!work ? <h1>Work not found.</h1> : <>
          <header className="space-y-4">
            <p className="section-label">{work.category}</p>
            <h1 className="text-4xl font-semibold tracking-tight">{work.title}</h1>
            <p className="text-lg leading-8">{work.hook}</p>
            <p className="text-muted-foreground leading-7">{work.detail.overview}</p>
            <p className="text-sm text-muted-foreground">{work.stack.join(" · ")}</p>
            <a href={work.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-block text-sm underline">Public repository</a>
          </header>
          {work.detail.sections.map((section) => <section key={section.title} className="space-y-4 border-t border-border/70 pt-6">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-8 text-muted-foreground">{paragraph}</p>)}
          </section>)}
          {work.detail.artifacts.length > 0 && <section className="space-y-4 border-t border-border/70 pt-6">
            <h2 className="text-xl font-semibold">Public artifacts</h2>
            <ul className="space-y-3">{work.detail.artifacts.map((artifact) => <li key={artifact.url}>
              <a href={artifact.url} target="_blank" rel="noopener noreferrer" className="break-words text-sm underline">{artifact.label}</a>
            </li>)}</ul>
          </section>}
          <p className="text-xs text-muted-foreground">Based on evidence recorded August 12-13, 2026. Prototype, deployment and investigation status refer to that snapshot.</p>
        </>}
      </article>
    </Layout>
  );
};
export default SystemDetail;
