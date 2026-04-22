import { Outlet } from 'react-router-dom';

import Header from './components/Header.jsx';

import './App.css';

function App() {
  return (
    <div className='container'>
      <Header />
      <div className='view-container'>
        <Outlet />
      </div>
    </div>
  );
}

export default App;