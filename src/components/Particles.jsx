export function Particles({ active = false }) {
  return (
    <div className={active ? "particles active" : "particles"} aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span key={index} style={{ "--i": index }} />
      ))}
    </div>
  );
}
