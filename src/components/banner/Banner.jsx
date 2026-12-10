import '../../styles/Banner.scss'
import home_illustration from '../../assets/home_illustration.png'

const Banner = () => {
    return (
      <div className="banner_div">
        <img src={home_illustration} alt="" className='banner_img'/>
        <h1 className="banner_text">Chez vous, partout et ailleurs</h1>
      </div>
    )
}

export default Banner