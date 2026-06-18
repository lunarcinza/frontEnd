import { useState } from 'react'
import SenhaPagina from '../pages/pageSenha/SenhaPagina';
import Index from "../pages/IndexPage/index"
import CadastroPage from "../pages/cadastroPage/CadastroPage"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from '../pages/dashboard/Dashboard';
import RecuperarSenhas from '../pages/recuperar/Recupera';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index/>}/>
        <Route path='/dash' element={<Dashboard/>}></Route>
        <Route path="/cadastro" element={<CadastroPage/>}/>
        <Route path ="/recuperarSenha" element={<SenhaPagina/>}></Route>
        <Route path='/novasenha' element={<RecuperarSenhas/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;