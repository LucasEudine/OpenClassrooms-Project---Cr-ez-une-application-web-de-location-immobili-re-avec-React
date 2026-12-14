import '../../styles/Banner.scss'


const Banner = ({ image, title }) => {
    return (
      <div className="banner_div">
        <img src={image} alt="" className='banner_img'/>
        {title && <h1 className="banner_text">{title}</h1>}
      </div>
    )
}

export default Banner