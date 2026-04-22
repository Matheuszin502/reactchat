import './Signin.css';

import { useState } from 'react';

import { Link } from 'react-router-dom';

const Signin = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmation, setConfirmation] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        if (password !== confirmation) return;

        const newUser = {
            username: username,
            email: email,
            password: password
        }

        // continuar ...
    }

    return <div className="signin-container">
        <div className='form-navbar'>
            <Link to={`/`}><button className='back-button'>&#129128;</button></Link>
        </div>
        <h2>Crie sua Conta</h2>
        <form className='signin-form' onSubmit={handleLogin}>
            <div className='form-input'>
                <h3>Nome de usuário</h3>
                <input type='text' name='username' id='username' 
                placeholder='Digite o nome de usuário'
                value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className='form-input'>
                <h3>E-mail</h3>
                <input type='email' name='email' id='email' 
                placeholder='Digite o e-mail'
                minLength={10} maxLength={40}
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className='form-input'>
                <h3>Senha</h3>
                <input type='password' name='password' id='password' 
                placeholder='Digite a senha'
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className='form-input'>
                <h3>Confirmar a Senha</h3>
                <input type='password' name='confirmation' id='confirmation' 
                placeholder='Confirme a senha'
                value={confirmation} onChange={(e) => setConfirmation(e.target.value)} />
            </div>
            <div className='form-confirm'>
                <button className='confirm-button'>Criar Conta</button>
            </div>
        </form>
    </div>
}

export default Signin;