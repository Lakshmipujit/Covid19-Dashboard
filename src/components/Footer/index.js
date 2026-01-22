import {VscGithubAlt} from 'react-icons/vsc'
import {FiInstagram} from 'react-icons/fi'
import {FaTwitter} from 'react-icons/fa'
import './index.css'

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <h3 className="footer-title" testid="footerTitle">
        COVID19INDIA
      </h3>
      <p className="footer-description">
        we stand with everyone fighting on the front lines
      </p>
      <div className="footer-icons">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon-link"
          aria-label="GitHub"
        >
          <VscGithubAlt
            className="footer-icon"
            testid="footerGithubIcon"
            data-testid="footerGithubIcon"
          />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon-link"
          aria-label="Instagram"
        >
          <FiInstagram
            className="footer-icon"
            testid="footerInstagramIcon"
            data-testid="footerInstagramIcon"
          />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon-link"
          aria-label="Twitter"
        >
          <FaTwitter
            className="footer-icon"
            testid="footerTwitterIcon"
            data-testid="footerTwitterIcon"
          />
        </a>
      </div>
    </div>
  </footer>
)

export default Footer
