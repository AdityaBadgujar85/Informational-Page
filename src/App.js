import logo from './logo.svg';
import './App.css';
import { Route, Routes, useNavigate } from 'react-router-dom';
import NavBar from './components/NavBar/NavBar';
import Home from './components/Home/Home';
import { NavLink } from 'react-router-dom';
import About from './components/About/About';
import User from './components/User/User';
import 'bootstrap/dist/css/bootstrap.min.css' 
import UserNotFound from './components/UserNotFound/UserNotFound';
function App() {
  return (
    <div className="App">
    <NavBar/>
    <div className='Main-container'>
    <Routes> 
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/user/:id' element={<User/>}/>
      <Route path='*' element={<UserNotFound/>}/>
    </Routes>
    </div>
    </div>
  );
}

export default App;
