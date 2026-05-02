import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatarData = (dataStr) => {
    const [mes, dia, ano] = dataStr.split('/');
    return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${ano}`;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://tarefa-8-api.onrender.com');
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar dados');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // Atualizar a cada 1 segundo
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <div className="container">
        <h1 className="title">Data e Hora</h1>
        
        {loading && !data && <div className="loading">Carregando...</div>}
        {error && <div className="error">{error}</div>}
        
        {data && (
          <div className="info-box">
            <div className="date-section">
              <span className="label">Data</span>
              <span className="value date-value">{formatarData(data.data)}</span>
            </div>
            
            <div className="divider"></div>
            
            <div className="time-section">
              <span className="label">Hora</span>
              <span className="value time-value">{data.hora}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
