import { Link } from 'react-router-dom'
import '../styles/NotFound.scss'

const NotFound = () => {
  return (
    <div>
      <h1 className="error_404">404</h1>
      <p className='error_text'>Oups! La page que vous demandez n'existe pas.</p>
      <Link to="/" className='error_link'>Retournez sur la page d'accueil</Link>
    </div>
  )
}

export default NotFound