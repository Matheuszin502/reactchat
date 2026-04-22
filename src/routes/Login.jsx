import './Login.css';

import { Link } from 'react-router-dom';

import { useContext, useState } from 'react';
import { LoginContext } from '../context/LoginContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // ... continuar
    }

    return <div className="login-container">
        <div className='form-navbar'>
            <Link to={`/`}><button className='back-button'>&#129128;</button></Link>
        </div>
        <h2>Entre em sua Conta</h2>
        <form className='login-form' onSubmit={handleLogin}>
            <div className='form-input'>
                <h3>E-mail</h3>
                <input type='text' name='email' id='email' 
                placeholder='Digite o e-mail'
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className='form-input'>
                <h3>Senha</h3>
                <input type='password' name='password' id='password' 
                placeholder='Digite a senha'
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className='form-confirm'>
                <button className='confirm-button'>Entrar</button>
            </div>
        </form>
    </div>
}

export default Login;