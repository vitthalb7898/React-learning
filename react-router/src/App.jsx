
import {BrowserRouter , Route , Routes , NavLink} from 'react-router-dom'
import Home from './components/Home';
import Contect from './components/Contect';
import AboutUs from './components/AboutUs';
import Challenges from './components/Challenges';
import Default from './components/Default';

const Navbar = () =>{
  <ul>
    <li>
      <NavLink to='/challenges'>Challenges</NavLink>
    </li>
  </ul>
}
const App =() =>{

  return (
    <BrowserRouter>
    
      <Navbar/>
    <Routes>
      <Route path='/*' Component={Default}></Route>
    <Route path='/home' Component={Home}></Route>
    <Route path='/about-us' Component={AboutUs}></Route>
    <Route path='/contect' Component={Contect}></Route>
    <Route path='/challenges' Component={Challenges}></Route>

    </Routes>
    </BrowserRouter>

  )
}

export default App;