import { useState, useEffect } from 'react';

import './ChatMenu.css';

import { Link } from 'react-router-dom';

const ChatMenu = () => {
    const [creatingNewChat, setCreatingNewChat] = useState(false);
    const [chats, setChats] = useState([]);

    const url = "http://localhost:3000/database";

    useEffect(() => {
        async function fetchChats() {
            const res = await fetch(url);
            const parsedRes = await res.json();
            setChats(parsedRes);
        }
        fetchChats();
    }, []);

    async function addChat(event, title) {
        if (event.key !== 'Enter' || title === "") return;

        const newChat = {
            id: "",
            title: title,
            messages: []
        }
        await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newChat)
        });

        const res = await fetch(url);
        const data = await res.json();
        
        setChats(data);
        setCreatingNewChat(false);
        event.target.value = "";
    }

    return <div className='chatmenu-container'>
        <h2>Lista de Chats</h2>
        <p>Conversas Disponíveis</p>
        <button onClick={() => {setCreatingNewChat(true)}}>&#128931; Criar nova conversa</button>
        <input type="text" id='newchat' name='newchat' placeholder='Digite aqui o nome da nova conversa' 
        style={creatingNewChat === true ? {display: 'inline'} : {display: 'none'}}
        onKeyDown={(e) => addChat(e, e.target.value)}/>
        {chats.map((item) => (
            <Link to={`/chat/${item.id}/${item.title}`} key={item.id}><button>{item.title}</button></Link>
        ))}
    </div>
}

export default ChatMenu;