import { useState, useEffect } from 'react';

import './ChatBox.css';

import { useFetch } from '../hooks/useFetch';

import { Link, useParams } from 'react-router-dom';

const ChatBox = () => {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState([]);

    const { id, title } = useParams();

    const url = "http://localhost:3000/database/" + id;

    const { data: chat } = useFetch(url);

    useEffect(() => {
        const fetchMessages = () => {
            if (chat && chat.messages) setMessages(chat.messages);
        }

        fetchMessages();
    }, [chat]);

    async function addMessage(event) {
        event.preventDefault();

        const newMessage = {
            messages: [...messages, {
                id: messages.length + 1,
                text: text
            }]
        }
        await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newMessage)
        });

        const res = await fetch(url);
        const data = await res.json();

        setMessages(data.messages);
        setText("");
    }

    return <div className="chatbox-container">
        <div className='chatbox-navbar'>
            <Link to={`/`}><button>&#129128;</button></Link>
            <button>&#128931;</button>
        </div>
        <div className='chatbox-content'>
            <h2>{title}</h2>
            <form className="chat-form" onSubmit={(e) => addMessage(e)}>
                <div className='form-content'>
                    <div className='msgbox'>
                        <ul className='msgbox-list'>
                            {messages.map((item) => (
                                <li key={item.id} className='msgbox-list-item'>
                                    {item.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className='send-msg-container'>
                        <input type="text" value={text} name="send-msg"
                            id="send-msg" placeholder="Digite Algo"
                            onChange={(e) => setText(e.target.value)} />
                    </div>
                </div>
            </form>
        </div>
    </div>;
}

export default ChatBox;