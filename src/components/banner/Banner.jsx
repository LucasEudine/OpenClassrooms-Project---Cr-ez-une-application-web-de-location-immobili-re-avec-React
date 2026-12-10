import '../../styles/Banner.scss'


const Banner = ({image}) => {
    return (
      <div className="banner_div">
        <img src={image} alt="" className='banner_img'/>
        <h1 className="banner_text">Chez vous, partout et ailleurs</h1>
      </div>
    )
}

export default Banner