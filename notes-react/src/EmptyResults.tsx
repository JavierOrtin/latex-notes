export function EmptyResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty">
      <h2>No encontramos apuntes</h2>
      <p>Prueba con otro nombre o cambia los filtros.</p>
      <button onClick={onReset}>Limpiar búsqueda y filtros</button>
    </div>
  );
}
