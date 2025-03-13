import './App.css'
import Navbar from './components/navbar/navbar';
import Footer from './components/footer/footer';
import Main from './components/main/main';
import Registro from './components/registro/registro';
import Login from './components/login/login';
import Mensajes from './components/mensajes/mensajes';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Resultados from './components/resultados/resultados';
import Contratados from './components/contratados/contratados';
import PerfilPro from './components/perfiles/perfilpro';
import Servicio from './components/servicio/servicio';
import Contratacion from './components/contratacion/contratacion';
import Notificacion from './components/notificacion/notificacion';
import Perfil from './components/perfiles/perfil';
import Social from './components/resultados/social';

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
          <Route path='/resultados' element={<Resultados />} />
          <Route path='/contratados' element={<Contratados />} />
          <Route path='/perfilpro' element={<PerfilPro />} />
          <Route path='/servicio' element={<Servicio />} />
          <Route path='/contratacion' element={<Contratacion />} />
          <Route path='/notificacion' element={<Notificacion />} />
          <Route path='/perfil' element={<Perfil />} />
          <Route path='/social/resultados' element={<Social />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
