import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import StateDetails from './components/StateDetails'
import About from './components/About'
import NotFound from './components/NotFound'
import './App.css'

const App = () => (
  <Router>
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route exact path="/state/:stateCode" component={StateDetails} />
          <Route exact path="/about" component={About} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  </Router>
)

export default App
