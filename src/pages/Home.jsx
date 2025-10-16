import { useState } from 'react';

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <h2>Главная страница</h2>
      <p>Добро пожаловать в React SPA приложение!</p>
      
      <div className="counter">
        <h3>Счетчик: {count}</h3>
        <div className="button-group">
          <button onClick={() => setCount(count + 1)}>
            Увеличить
          </button>
          <button onClick={() => setCount(count - 1)}>
            Уменьшить
          </button>
          <button onClick={() => setCount(0)}>
            Сбросить
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;

