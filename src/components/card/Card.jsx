import '../../styles/Card.scss'
import { Link } from 'react-router-dom'

const Card = ({logement}) => {
    return (
        <Link to={`/logement/${logement.id}`} className=''>
            <article className="card_article">
                <img src= {logement.cover} alt={logement.title} className="card_article_img"/>
                <h2 className="card_article_h2">{logement.title}</h2>
            </article>
        </Link>
    )
}

export default Card