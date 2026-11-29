import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { portfolioProjects } from "@/lib/site-data";
import { ContactBand, PageIntro, ProjectPhoto } from "./shared";

export function PortfolioPage() {
  const [category, setCategory] = useState("All projects");
  const [selected, setSelected] = useState<(typeof portfolioProjects)[number] | null>(null);
  return (
    <>
      <PageIntro label="Portfolio" title="Print with purpose. Work with pride.">
        A closer look at real print, packaging, signage and branding. Original photographs of work
        brought to life.
      </PageIntro>
      <section className="section">
        <div className="container">
          <div className="category-tabs mb-7" aria-label="Project categories">
            {["All projects", "Printing", "Packaging", "Branding", "Signage", "Merchandise"].map(
              (item) => (
                <Button
                  key={item}
                  variant={item === category ? "default" : "secondary"}
                  aria-pressed={item === category}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </Button>
              ),
            )}
          </div>
          <div className="portfolio-grid">
            {portfolioProjects
              .filter((project) => category === "All projects" || project.category === category)
              .map((project, index) => (
                <Button
                  key={project.name}
                  variant="ghost"
                  className={`portfolio-item ${project.height > project.width ? "is-tall" : index % 3 === 0 ? "is-wide" : ""}`}
                  onClick={() => setSelected(project)}
                  aria-label={`Preview ${project.name}`}
                >
                  <ProjectPhoto project={project} />
                  <div className="portfolio-caption">
                    <div>
                      <small>{project.category}</small>
                      <h3>{project.name}</h3>
                    </div>
                    <ArrowUpRight className="size-5" />
                  </div>
                </Button>
              ))}
          </div>
        </div>
      </section>
      <ContactBand />
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="project-dialog">
          {selected && (
            <>
              <ProjectPhoto project={selected} />
              <div className="project-info">
                <span className="eyebrow">
                  {selected.category} · {selected.format}
                </span>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
                <p>Original customer-supplied project photograph.</p>
                <Button asChild>
                  <Link to="/quote" search={{ product: selected.format }}>
                    Start a similar project
                    <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
