import { useParams } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function GenePage() {
  const { id = "" } = useParams();
  usePageTitle(id ? `Entity: ${id}` : "Entity");

  return (
    <div className="space-y-6">
      <div>
        <p className="bio-seq text-xs uppercase tracking-widest text-accent-cyan">Entity Record</p>
        <h1 className="bio-seq mt-1 text-3xl font-bold text-fg-primary focus:outline-none">
          {id || "Unknown"}
        </h1>
      </div>
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <p className="text-sm text-fg-secondary">
          Entity module tabs will appear here in Feature 4.
        </p>
      </section>
    </div>
  );
}
