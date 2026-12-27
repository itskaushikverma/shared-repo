export function Icon({ src }: { src: string }) {
  return (
    <svg aria-hidden="true">
      <use href={`${src}#icon`} />
    </svg>
  );
}
