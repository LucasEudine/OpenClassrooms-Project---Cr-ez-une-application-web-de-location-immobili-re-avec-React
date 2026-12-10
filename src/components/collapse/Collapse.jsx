import '../../styles/Collapse.scss'
import { useState } from 'react';
import collapse_close from '../../assets/collapse_close.png'


const Collapse = ({button_text, content}) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
    <div className="collapse">
      <button
        type="button"
        className="collapse_button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
      >
        <span>{button_text}</span>
        <img
            className={`collapse_arrow ${isOpen ? 'is-open' : ''}`}
            src={collapse_close}
            alt=""
        />
      </button>

      <div className={`collapse_content ${isOpen ? 'is-open' : ''}`}>
        {content}
      </div>
    </div>
  )
}

export default Collapse