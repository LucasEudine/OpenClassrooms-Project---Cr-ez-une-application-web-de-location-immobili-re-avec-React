import Slideshow from '../components/slideshow/Slideshow.jsx'
import { useParams } from 'react-router-dom'
import logements from '../data/logements.json'


const Logement = ()  => {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)
  return (
    <Slideshow pictures={logement.pictures} />
  )
}

export default Logement

/*

    <div>
      
      <div>
        
        <div>
          <h1></h1>
          <p></p>
          <p></p>
        </div>  

        <div>
          <p></p>
          <img src="" alt="" />
        </div>

      </div>

      <div>
        <button>

        </button>
        <button>

        </button>
      </div>

    </div>

    */