import { Link } from 'react-router-dom'
import '../../styles/Header.css'
import logo from '../../assets/logo.png'

const Header = () => {
    return (
        <div>
            <img src={logo} alt="Logo Kasa" className='kasa-logo' />
            <nav className='nav'>
                <Link to="/" className='nav-link'>Accueil</Link>
                <Link to="/a-propos" className='nav-link'>À Propos</Link>
            </nav>
        </div>
    )
}

export default Header