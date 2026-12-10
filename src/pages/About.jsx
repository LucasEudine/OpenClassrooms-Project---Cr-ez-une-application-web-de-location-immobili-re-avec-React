import '../styles/About.scss'
import Banner from '../components/banner/Banner.jsx'
import about_illustration from '../assets/about_illustration.png'
import Collapse from '../components/collapse/Collapse.jsx'
import about from '../data/about.json'

const About = () => {
  return (
    <div className='about_div'>
      <div>
        <Banner image={about_illustration} />
      </div>
      <div className='about_collapse'>
        {about.map((item) => (
          <Collapse
            key={item.title}
            button_text={item.title}
            content={<p className="collapse_text">{item.description}</p>}
          />
        ))}
      </div>
    </div>
  )
}

export default About