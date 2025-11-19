import React from 'react';
import '../styles/Home.css';
import { useNavigate } from 'react-router-dom';
import logoHome from '../assets/Group 1.png';
const Home = () => {
    const navigate = useNavigate();
    return (
        <div className='Home_container'>
            <div className='logo_Home'>
                <img src={logoHome} alt="logo" />
            </div>

            <div className="body_Home">
                <div className='text_Home'>
                    <h1 className='hero-text'>
                        SMART<br />
                        PERSONALIZED<br />
                        HOTEL<br />
                        ROOM EXPERIENCE
                    </h1>
                </div>

                <div className="btn">   
                    <button className="room-button" onClick={() => navigate('/choose-room')}>
                        CHOOSE YOUR ROOM
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home