const TOKEN = /(\/\/.*$|#.*$)|("[^"]*"|'[^']*')|\b(function|const|return|while|true|def|int|char|void|std::string)\b/g;

/** Tiny highlighter for the generated source: comments, strings and keywords. */
export function Code({ children }: { children: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of children.matchAll(TOKEN)) {
    parts.push(children.slice(last, m.index));
    const [text, comment, string] = m;
    parts.push(
      comment ? (
        <span key={m.index} className="text-(--c-comment)">{text}</span>
      ) : string ? (
        <span key={m.index} className="text-(--c-string)">{text}</span>
      ) : (
        <b key={m.index}>{text}</b>
      )
    );
    last = m.index + text.length;
  }
  parts.push(children.slice(last));
  return <>{parts}</>;
}
