/** Section heading with an optional line of context, set on one shared grid. */
export default function Head({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-line pt-6 lg:grid-cols-12 lg:items-end">
      <h2 className="h2 lg:col-span-6">{title}</h2>
      {children && <p className="max-w-md text-mist lg:col-span-5 lg:col-start-8">{children}</p>}
    </div>
  );
}
