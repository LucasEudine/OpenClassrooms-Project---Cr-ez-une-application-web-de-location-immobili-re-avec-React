import '../styles/Logement.scss'
import Slideshow from '../components/slideshow/Slideshow.jsx'
import { Navigate, useParams } from 'react-router-dom'
import logements from '../data/logements.json'
import Collapse from '../components/collapse/Collapse.jsx'

const Logement = ()  => {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)

  if (!logement) {
    return <Navigate to="/404" replace />
  }

  return (
    <div className='logement_maindiv'>
      <Slideshow pictures={logement.pictures} />

      <div className='logement_divcontent'>

        <div className='logement_div_left'>
          <h1>{logement.title}</h1>
          <p className='location'>{logement.location}</p>
          <div className="tags">
            {logement.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className='logement_div_right'>
          <div className='name_img'>
            <p>{logement.host.name}</p>
            <img src={logement.host.picture} alt="" />
          </div>
          <div className='rating'>
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={index}
                className={index < Number(logement.rating) ? 'star active' : 'star'}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className='logement_div_button'>
          <Collapse
            key={logement.id}
            button_text='Description'
            content={<p className="logement_content">{logement.description}</p>}
          />

          <Collapse
            key={logement.id}
            button_text='Équipements'
            content={
              <ul className="logement_content">
                {logement.equipments.map((equipement) => (
                  <li key={equipement}>{equipement}</li>
                ))}
              </ul>
            }
          />
      </div>

    </div>
  )
}

export default Logement