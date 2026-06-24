import { useState } from 'react'
import Perfil from '../pages/pessoal/Perfil';
import SenhaPagina from '../pages/pageSenha/SenhaPagina';
import Index from "../pages/IndexPage/index"
import TutorIA from '../pages/tutorIa/tutorIa';
import CadastroPage from "../pages/cadastroPage/CadastroPage"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from '../pages/dashboard/Dashboard';
import RecuperarSenhas from '../pages/recuperar/Recupera';
import Materias from '../pages/materia/Materias';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/materia' element={<Materias/>}></Route>
        <Route path="/pessoal" element={<Perfil/>}></Route>
        <Route path="/" element={<Index/>}/>
        <Route path='/dash' element={<Dashboard/>}></Route>
        <Route path='/ia' element={<TutorIA/>}></Route>
        <Route path="/cadastro" element={<CadastroPage/>}/>
        <Route path ="/recuperarSenha" element={<SenhaPagina/>}></Route>
        <Route path='/novasenha' element={<RecuperarSenhas/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;