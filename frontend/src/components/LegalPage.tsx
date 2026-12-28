/** Imprint and privacy: a title and the text, set for reading. */
export function LegalPage({ title, body }: { title: string; body: string }) {
  return (
    <main className="wrap pb-16 pt-12 sm:pt-20">
      <h1 className="h-section">{title}</h1>
      <div className="mt-8 max-w-[68ch] whitespace-pre-wrap [overflow-wrap:anywhere]">{body}</div>
    </main>
  );
}
