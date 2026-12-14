import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import PortfolioCard from "../components/PortfolioCard";
import CTASection from "../components/CTASection";
import { projects } from "../data/projects";

export default function Portfolio() {
  return (
    <>
      <SEO
        title="Portfolio"
        path="/portfolio"
        description="Sample marketing, social media, website and AI video concepts from OwnThink."
      />

      <PageHeader
        label="Portfolio"
        title="Sample Work &"
        highlight="Creative Concepts"
        description="These are fictional concept and demo projects that show our style. They are not real client work."
      />

      <section className="section-y">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <PortfolioCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      <CTASection title="Want Something Like This for Your Business?" />
    </>
  );
}