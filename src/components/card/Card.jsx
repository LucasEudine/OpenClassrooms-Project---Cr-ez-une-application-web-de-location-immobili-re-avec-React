import '../../styles/Card.scss'

const Card = ({logement}) => {
    return (
        <article className="card_article">
            <img src= {logement.cover} alt={logement.title} className="card_article_img"/>
            <h2 className="card_article_h2">{logement.title}</h2>
        </article>
    )
}

export default Card