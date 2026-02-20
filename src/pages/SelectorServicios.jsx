function SelectorServicios({ servicios, alSeleccionar, activo }) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      {servicios.map((servicio) => (
        <button 
          key={servicio} 
          onClick={() => alSeleccionar(servicio)}
          style={{
            backgroundColor: activo === servicio ? '#007bff' : '#eee',
            color: activo === servicio ? 'white' : 'black',
            padding: '10px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {servicio}
        </button>
      ))}
    </div>
  );
}
export default SelectorServicios;