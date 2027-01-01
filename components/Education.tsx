import { education as e } from "@/lib/content";
import Head from "./Head";

export default function Education() {
  const facts = [["Field", e.degree], ["Status", e.status], ["Institution", e.institution], ["Years", e.years]].filter(([, v]) => v);
  return (
    <section id="education" className="shell relative py-12 lg:py-16">
      <Head title="Education">The academic base under the engineering work.</Head>
      <div className="mt-6 grid items-center gap-4 lg:grid-cols-12">
        <div data-stage="education" className="h-64 w-full sm:h-80 lg:order-2 lg:col-span-5" />
        <div className="lg:col-span-7">
          <dl className="glass grid overflow-hidden rounded-2xl sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="p-6 sm:p-8">
                <dt className="text-sm text-mist">{k}</dt>
                <dd className="mt-1 font-display text-3xl font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {e.details && <p className="mt-4 max-w-2xl text-mist">{e.details}</p>}
        </div>
      </div>
    </section>
  );
}
