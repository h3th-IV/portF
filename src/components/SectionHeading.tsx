type Props = {
  id: string;
  index: string;
  command: string;
  title: string;
  lede?: string;
};

/** Section header styled as a numbered shell prompt: `02 ~/experience $ git log`. */
export function SectionHeading({ id, index, command, title, lede }: Props) {
  return (
    <header className="mb-10 md:mb-12">
      <p className="font-mono text-xs text-faint">
        <span className="text-signal-dim">{index}</span>
        <span className="mx-2 text-line-strong">/</span>
        <span className="text-slate">~/{id}</span>
        <span className="mx-1.5 text-faint">$</span>
        <span className="text-muted">{command}</span>
      </p>
      <h2 id={`${id}-title`} className="mt-3 text-2xl font-semibold tracking-tight text-fg md:text-3xl">
        {title}
      </h2>
      {lede ? <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{lede}</p> : null}
    </header>
  );
}
