import './App.css'
import Navbar from './components/navbar/navbar';
import Footer from './components/footer/footer';
import Main from './components/main/main';
import Registro from './components/registro/registro';
import Login from './components/login/login';
import Mensajes from './components/mensajes/mensajes';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/registrar' element={<Registro />} />
          <Route path='/login' element={<Login />} />
          <Route path='/mensajes' element={<Mensajes />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
