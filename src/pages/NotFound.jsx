import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page">
      <h2>404 - Страница не найдена</h2>
      <p>К сожалению, запрашиваемая страница не существует.</p>
      <Link to="/" className="button">
        Вернуться на главную
      </Link>
    </div>
  );
}

export default NotFound;

