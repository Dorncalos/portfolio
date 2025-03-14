import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap"
import Blog from './Components/Blog'
import Contact from './Components/Contact'
import Character from './Components/Home'
import Portfolio from './Components/Portfolio'
import Navigation from './Components/Navigation'
import { useGlobalContext } from './context'
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom'

function App(){
  return(
    <Router>
      <div className="App">
        <Navigation />
      </div>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Report" element={<Contact/>} />
        <Route path="Admin/" element={<Blog/>} />
        <Route path="Gallery/" element={<Portfolio/>} />
      </Routes>

    
    </Router>
  )
}


const Home = () => {

 
  
    return (
      <div className="App">
        
        <Character />
        
        {/*<Report />*/}
        {/*<Admin />*/}
        {/*<Gallery />*/}
      
      </div>
    );
  }

export default App;
