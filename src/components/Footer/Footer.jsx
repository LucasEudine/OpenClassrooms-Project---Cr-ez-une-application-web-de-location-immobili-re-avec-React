import '../../styles/Footer.scss'
import logo from '../../assets/logo_footer.png'

const Footer = () => {
    return (
        <div className='Footer'>
            <img src={logo} alt="Logo Kasa" className='kasa-logo-footer'/>
            <p className='footer-text'>© 2020 Kasa. All rights reserved</p>
        </div>
    )
}

export default Footer