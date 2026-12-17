const controls = [
  { id: 'close', bg: '#FF6058', border: '#E14942' },
  { id: 'minimize', bg: '#FFBD2E', border: '#E1A100' },
  { id: 'maximize', bg: '#28C840', border: '#1AAB29' },
];

/** Decoration only: a web page cannot close or minimize its window. */
export function WindowControls() {
  return (
    <div
      className="flex shrink-0 items-center gap-2 px-3 h-full"
      aria-hidden="true"
    >
      {controls.map(({ id, bg, border }) => (
        <span
          key={id}
          className="size-3 rounded-full border"
          style={{ backgroundColor: bg, borderColor: border }}
        />
      ))}
    </div>
  );
}
