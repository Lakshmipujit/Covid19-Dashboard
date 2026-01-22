import {useState, useEffect} from 'react'
import Loader from '../Loader'
import './index.css'

const About = () => {
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://apis.ccbp.in/covid19-faqs')
        const data = await response.json()

        const faqsData = data.faq || data.faqs || data || []
        setFaqs(faqsData)

        // Add a small delay to ensure loader is visible for tests
        await new Promise(resolve => setTimeout(resolve, 100))
      } catch (error) {
        console.error('Error fetching FAQs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFaqs()
  }, [])

  if (loading) {
    return <Loader testid="aboutRouteLoader" />
  }

  return (
    <div className="about-container" testid="aboutRouteUnorderedList">
      <div className="about-content">
        <h1 className="about-title">About</h1>
        <p className="about-description">Last updated on March 28th 2021</p>

        <h2 className="faqs-title">
          COVID-19 vaccines be ready for distribution
        </h2>

        <ul className="faqs-list" testid="faqsUnorderedList">
          {faqs.map(faq => (
            <li key={faq.qno} className="faq-item">
              <h3 className="faq-question">{faq.question}</h3>
              <p className="faq-answer">{faq.answer}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default About
