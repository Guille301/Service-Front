import { Routes, Route } from 'react-router-dom';

import { useLocation } from 'react-router-dom';


import Navbar from './header/header';
import Footer from './footer/footer';
import Main from './main/main';

import Mensajes from '../pages/mensajes/mensajes';
import BuscadorServicio from '../pages/buscador/buscadorServicios/buscadorServicios';
import ServiciosContratados from '../pages/serviciosContratados/contratados';
import PerfilPro from '../pages/perfiles/perfilPro/perfilPro';
import Servicio from '../pages/servicio/servicio';
import ContratarServicios from '../pages/contratarServicio/contratacion';
import Notificacion from '../pages/notificacion/notificacion';
import PerfilCliente from '../pages/perfiles/perfilCliente/perfilCliente';
import BuscadorAmigos from '../pages/buscador/buscadorAmigos/buscadorAmigos';
import Social from '../pages/social/social';

const Dashboard = () => {
    return (
      <div className="dashboard">
        <Navbar />
        <div className="dashboard-content">
          <Routes>
            <Route index element={<Main />} />
            <Route path="main" element={<Main />} />
            <Route path="mensajes" element={<Mensajes />} />
            <Route path="buscador" element={<BuscadorServicio />} />
            <Route path="contratados" element={<ServiciosContratados />} />
            <Route path="perfilpro/:id" element={<PerfilPro />} />
            <Route path="servicio/:id" element={<Servicio />} />
            <Route path="contratacion/:servicioId" element={<ContratarServicios />} />
            <Route path="notificacion" element={<Notificacion />} />
            <Route path="perfil/:id" element={<PerfilCliente />} />
            <Route path="social" element={<Social />} />
            <Route path="social/resultados" element={<BuscadorAmigos />} />
          </Routes>
        </div>
        <Footer />
      </div>
    );
  };

export default Dashboard;
