import { Link } from "react-router-dom";
import { useState } from "react";
import InputFild from "../../components/inputFild";
import Bane from "../../components/Bane";
import CadasForm from "../../components/CadasForm";
import "../../assets/css/global.css"
export default function CadastroPage() {
    const [name, setName] = useState('');
    const [telephone, setTelephone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (

         <div className="container">
            <Bane/>
            <CadasForm/> 
          </div>     
        
    );
}