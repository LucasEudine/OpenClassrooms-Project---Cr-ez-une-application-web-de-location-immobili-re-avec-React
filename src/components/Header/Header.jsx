import { Link } from 'react-router-dom'
import '../../styles/Header.scss'
import logo from '../../assets/logo_header.png'

const Header = () => {
    return (
        <div className='Header'>
            <img src={logo} alt="Logo Kasa" className='kasa-logo-header' />
            <nav className='nav'>
                <Link to="/" className='nav-link'>Accueil</Link>
                <Link to="/a-propos" className='nav-link'>À Propos</Link>
            </nav>
        </div>
    )
}

export default Header