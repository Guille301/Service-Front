import './App.css'
import Navbar from './layout/header/header';
import Footer from './layout/footer/footer';
import Main from './layout/main/main';
import Registro from './pages/registro/registro';
import Login from './pages/login/login';
import Mensajes from './pages/mensajes/mensajes';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Buscador from './pages/buscador/buscadorServicios/buscadorServicios';
import Contratados from './pages/serviciosContratados/contratados';
import PerfilPro from './pages/perfiles/perfilPro/perfilPro';
import Servicio from './pages/servicio/servicio';
import Contratacion from './pages/contratarServicio/contratacion';
import Notificacion from './pages/notificacion/notificacion';
import Perfil from './pages/perfiles/perfilCliente/perfilCliente';
import BuscadorAmigos from './pages/buscador/buscadorAmigos/buscadorAmigos';
import Social from './pages/social/social';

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
          <Route path='/buscador' element={<Buscador />} />
          <Route path='/contratados' element={<Contratados />} />
          <Route path='/perfilpro' element={<PerfilPro />} />
          <Route path='/servicio' element={<Servicio />} />
          <Route path='/contratacion' element={<Contratacion />} />
          <Route path='/notificacion' element={<Notificacion />} />
          <Route path='/perfil' element={<Perfil />} />
          <Route path='/social' element={<Social />} />
          <Route path='/resultados' element={<Buscador />} />
          <Route path='/social/resultados' element={<BuscadorAmigos />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
