import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="notfound-container">
    <div className="notfound-content">
      <img
        src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
        alt="not-found-pic"
        className="notfound-image"
      />
      <h1 className="notfound-title">PAGE NOT FOUND</h1>
      <p className="notfound-description">
        we are sorry, the page you requested could not be found
      </p>
      <Link to="/">
        <button type="button" className="notfound-button">
          Home
        </button>
      </Link>
    </div>
  </div>
)

export default NotFound
