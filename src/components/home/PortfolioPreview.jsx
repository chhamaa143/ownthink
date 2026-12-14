import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import PortfolioCard from "../PortfolioCard";
import { projects } from "../../data/projects";

export default function PortfolioPreview() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading
          label="Portfolio"
          title="Sample Work &"
          highlight="Creative Concepts"
          description="These are fictional concept and demo projects that show our style. They are not real client work."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <PortfolioCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/portfolio" className="btn-outline">
            View Full Portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}