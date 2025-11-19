import React from 'react';
import '../styles/ChooseRoom.css';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../componants/GlassCard';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import logo from '../assets/logo.png';
import bedImage from '../assets/bed.jpg';


const ChooseRoom = () => {
    const [adultsCount, setAdultsCount] = useState(0);
    const [childrenCount, setChildrenCount] = useState(0);
    const [currentStep, setCurrentStep] = useState(1);
    const [linenColor, setLinenColor] = useState(127); // 0=black, 255=white, 127=gray (middle)
    const [brightness, setBrightness] = useState(50); // 0-100 brightness level
    const [temperature, setTemperature] = useState(22); // 16-30°C
    const [fragrance, setFragrance] = useState('lavender'); // Room fragrance
    const navigate = useNavigate();
    const handleNext = () => {
        setCurrentStep(currentStep + 1);
    }
   
    const handlePrevious = () => {
        setCurrentStep(currentStep - 1);
    }
    const handleadultsincrement = () => {
        setAdultsCount(adultsCount + 1);
    }
    const handleadultsdecrement = () => {
        setAdultsCount(adultsCount - 1);
    }
    const handlechildrenincrement = () => {
        setChildrenCount(childrenCount + 1);
    }
    const handlechildrendecrement = () => {
        setChildrenCount(childrenCount - 1);
    }
    return (
        <div>
            <div className="room_container">
                <div className="header">
                    <div className="header_content">
                        <h1>Choose your Room</h1>
                    </div>
                    <div className="logo_icon">
                        <img src={logo} alt="logo" />
                    </div>

                </div>

                {currentStep === 1 && (
                    <GlassCard orientation="vertical" image={bedImage}>
                        {/* Adults Counter */}
                        <div className="counter-row">
                            <div className="counter-label">
                                <span>👤</span>
                                <span>Adults</span>
                            </div>
                            <div className="counter-controls">
                                <button className="counter-btn" onClick={handleadultsdecrement}>−</button>
                                <span className="counter-value">{adultsCount}</span>
                                <button className="counter-btn" onClick={handleadultsincrement}>+</button>
                            </div>
                        </div>

                        {/* Children Counter */}
                        <div className="counter-row">
                            <div className="counter-label">
                                <span>👶</span>
                                <span>Children</span>
                            </div>
                            <div className="counter-controls">
                                <button className="counter-btn" onClick={handlechildrendecrement}>−</button>
                                <span className="counter-value">{childrenCount}</span>
                                <button className="counter-btn" onClick={handlechildrenincrement}>+</button>
                            </div>
                        </div>

                        {/* Next Button */}
                        <button className="next-button" onClick={handleNext}>Next</button>
                    </GlassCard>
                )}

                {currentStep === 2 && (
                    <GlassCard
                        orientation="horizontal"
                        image={bedImage}
                        imageButton={
                            <button className="next-button" onClick={() => navigate('/')}>
                                confirm
                            </button>
                        }
                    >
                        <div className="counter-row">
                            <div className='settings_container'>
                                <div className='row1'>
                                    <div className='bed_settings'>
                                        <div className='lienen_colors'>
                                            <h3>Linen Colors</h3>

                                            {/* Color Preview */}
                                            <div
                                                className="color-preview"
                                                style={{
                                                    backgroundColor: `rgb(${linenColor}, ${linenColor}, ${linenColor})`,
                                                    width: '200px',
                                                    height: '60px',
                                                    borderRadius: '10px',
                                                    border: '2px solid rgba(255,255,255,0.3)',
                                                    margin: '10px 0'
                                                }}
                                            />

                                            {/* Black to White Slider */}
                                            <input
                                                type="range"
                                                min="0"
                                                max="255"
                                                value={linenColor}
                                                onChange={(e) => setLinenColor(e.target.value)}
                                                className="color-slider"
                                                style={{
                                                    width: '200px',
                                                    height: '8px',
                                                    borderRadius: '5px',
                                                    background: 'linear-gradient(to right, #000000, #ffffff)',
                                                    outline: 'none',
                                                    cursor: 'pointer'
                                                }}
                                            />

                                            <p style={{ fontSize: '0.9rem', marginTop: '10px', opacity: 0.8 }}>
                                                {linenColor < 85 ? 'Black' : linenColor < 170 ? 'Gray' : 'White'}
                                            </p>
                                        </div>
                                        <div className='brighness_settings'>
                                            <h3>Light Brightness</h3>

                                            <Box sx={{ width: 250, marginTop: 0 }}>
                                                <Slider
                                                    aria-label="Brightness"
                                                    value={brightness}
                                                    onChange={(e, newValue) => setBrightness(newValue)}
                                                    step={1}
                                                    marks={[
                                                        { value: 0, label: '0%' },
                                                        { value: 50, label: '50%' },
                                                        { value: 100, label: '100%' }
                                                    ]}
                                                    min={0}
                                                    max={100}
                                                    valueLabelDisplay="auto"
                                                    valueLabelFormat={(value) => `${value}%`}
                                                    sx={{
                                                        color: 'white',
                                                        '& .MuiSlider-thumb': {
                                                            backgroundColor: 'white',
                                                        },
                                                        '& .MuiSlider-track': {
                                                            backgroundColor: 'white',
                                                        },
                                                        '& .MuiSlider-rail': {
                                                            backgroundColor: 'rgba(255,255,255,0.3)',
                                                        },
                                                        '& .MuiSlider-mark': {
                                                            backgroundColor: 'white',
                                                        },
                                                        '& .MuiSlider-markLabel': {
                                                            color: 'rgba(255,255,255,0.7)',
                                                        }
                                                    }}
                                                />
                                            </Box>
                                        </div>
                                    </div>
                                    <div className='temperature_settings'>
                                        <h3 style={{ fontSize: '1.5rem' }}>Temperature</h3>

                                        {/* Temperature Display */}
                                        <div className="temp-display" style={{
                                            fontSize: '3rem',
                                            fontWeight: 'bold',
                                            textAlign: 'center',
                                            margin: '1px 0',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text'
                                        }}>
                                            {temperature}°C
                                        </div>

                                        {/* Temperature Slider */}
                                        <div style={{
                                            width: '250px',
                                            margin: '0 auto',
                                            padding: '20px',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            backdropFilter: 'blur(10px)',
                                            borderRadius: '20px',
                                            border: '1px solid rgba(255, 255, 255, 0.1)'
                                        }}>
                                            <input
                                                type="range"
                                                min="16"
                                                max="30"
                                                value={temperature}
                                                onChange={(e) => setTemperature(e.target.value)}
                                                className="temp-slider"
                                                style={{
                                                    width: '100%',
                                                    height: '10px',
                                                    borderRadius: '5px',
                                                    background: `linear-gradient(to right, 
                                                    #3b82f6 0%, 
                                                    #10b981 ${((temperature - 16) / 14) * 50}%, 
                                                    #f59e0b ${((temperature - 16) / 14) * 75}%, 
                                                    #ef4444 100%)`,
                                                    outline: 'none',
                                                    cursor: 'pointer',
                                                    WebkitAppearance: 'none',
                                                    appearance: 'none'
                                                }}
                                            />

                                            {/* Temperature Labels */}
                                            <div style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                marginTop: '10px',
                                                fontSize: '0.85rem',
                                                opacity: 0.7
                                            }}>
                                                <span>❄️ 16°C</span>
                                                <span>🔥 30°C</span>
                                            </div>

                                            {/* Status Text */}
                                            <p style={{
                                                textAlign: 'center',
                                                marginTop: '15px',
                                                fontSize: '0.9rem',
                                                fontWeight: '500',
                                                color: temperature < 20 ? '#3b82f6' : temperature > 25 ? '#ef4444' : '#10b981'
                                            }}>
                                                {temperature < 20 ? '❄️ Cool' : temperature > 25 ? '🔥 Warm' : '✨ Comfortable'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className='row2'>
                                    <div className='fregrance'>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Fragrance</h3>

                                        <div className="fragrance-options">
                                            {/* Lavender */}
                                            <label className={`fragrance-card ${fragrance === 'lavender' ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="fragrance"
                                                    value="lavender"
                                                    checked={fragrance === 'lavender'}
                                                    onChange={(e) => setFragrance(e.target.value)}
                                                    style={{ display: 'none' }}
                                                />
                                                <div className="fragrance-icon">🪻</div>
                                                <div className="fragrance-name">Lavender</div>
                                                <div className="fragrance-desc">Calming & Relaxing</div>
                                            </label>

                                            {/* Vanilla */}
                                            <label className={`fragrance-card ${fragrance === 'vanilla' ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="fragrance"
                                                    value="vanilla"
                                                    checked={fragrance === 'vanilla'}
                                                    onChange={(e) => setFragrance(e.target.value)}
                                                    style={{ display: 'none' }}
                                                />
                                                <div className="fragrance-icon">🍦</div>
                                                <div className="fragrance-name">Vanilla</div>
                                                <div className="fragrance-desc">Sweet & Cozy</div>
                                            </label>

                                            {/* Citrus */}
                                            <label className={`fragrance-card ${fragrance === 'citrus' ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="fragrance"
                                                    value="citrus"
                                                    checked={fragrance === 'citrus'}
                                                    onChange={(e) => setFragrance(e.target.value)}
                                                    style={{ display: 'none' }}
                                                />
                                                <div className="fragrance-icon">🍋</div>
                                                <div className="fragrance-name">Citrus</div>
                                                <div className="fragrance-desc">Fresh & Energizing</div>
                                            </label>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </GlassCard>
                )}

               

                <div className="Footer">
                    <div className="cancel_btn">
                        <button className="room-button" onClick={() => navigate('/')}>
                            cancel
                        </button>
                    </div>

                </div>

            </div>
        </div>);
};
export default ChooseRoom;