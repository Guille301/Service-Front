import './App.css';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/login/login';
import Registro from './pages/registro/registro';
import Dashboard from './layout/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registrar" element={<Registro />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );

  //En dashboard, debo agregar luego un privateRoute para que sea mas seguro, pero lo hago cuando este toda la logica del login 
}

export default App;