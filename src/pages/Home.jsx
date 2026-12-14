import '../styles/Home.scss'
import Banner from '../components/banner/Banner.jsx'
import logements from '../data/logements.json'
import Card from '../components/card/Card.jsx'
import home_illustration from '../assets/home_illustration.png'

const Home = () => {
  return (
    <div className="home_div">
      <Banner image={home_illustration} title="Chez vous, partout et ailleurs" />
      <section className="home_section">
        <div className="home_section_div">
          {logements.map((logement) => (
            <Card key={logement.id} logement={logement} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home