import './Header.css';
import Logo from "../img/logo.png"

import { Link } from 'react-router-dom';

import { useContext } from 'react';
import { LoginContext } from '../context/LoginContext';

const Header = () => {
    return <div className='header-container'>
        <div className='applogo'>
            <img src={Logo} alt="App logo" />
        </div>
        <div className='buttons'>
            <Link to={`/login`}>Entrar</Link>
            <Link to={`/signin`}>Cadastrar-se</Link>
        </div>
    </div>
}

export default Header;