import type { Dictionary } from "@/lib/dictionaries";
import { PageTitle } from "./ui";

export function LegalPage({ content }: { content: Dictionary["legal"]["privacy"] }) {
  return (
    <div className="page-container pb-16">
      <PageTitle title={content.title} />
      <div className="mt-8 grid max-w-3xl gap-8">
        {content.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-h3">{section.title}</h2>
            <p className="mt-2 leading-normal text-body">{section.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
