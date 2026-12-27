export function Icon({ src, className }: { src: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`${src}#icon`} />
    </svg>
  );
}
