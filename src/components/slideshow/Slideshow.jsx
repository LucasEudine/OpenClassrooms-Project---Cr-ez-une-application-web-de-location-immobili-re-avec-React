import '../../styles/Slideshow.scss'
import { useState } from 'react';
import collapse from '../../assets/collapse.png' 

const Slideshow = ({pictures}) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    return (
        <div className='slideshow_div'>
            <img key={currentIndex} src={pictures[currentIndex]} alt="" className='image_carrousel'/>
            {pictures.length > 1 && 
                (<p className='numero_image'>{currentIndex + 1}/{pictures.length}</p>)}

            {pictures.length > 1 && 
                <button 
                    type='button' 
                    className='precedent'
                    onClick={() =>
                        setCurrentIndex((index) =>
                            index === 0 ? pictures.length - 1 : index - 1
                        )
                    }
                >
                    <img src={collapse} alt="" />
                </button>}

            {pictures.length > 1 && 
                <button 
                    type='button' 
                    className='suivant'
                    onClick={() =>
                        setCurrentIndex((index) =>
                            index === pictures.length - 1 ? 0 : index + 1
                        )
                    }
                >
                    <img src={collapse} alt="" />
                </button>}
        </div>
    )
}

export default Slideshow