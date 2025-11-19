import React from 'react';
import '../styles/GlassCard.css';

const GlassCard = ({ orientation = 'vertical', image, children, imageButton }) => {
    return (
        <div className={`glass-card ${orientation}`}>
            {/* Image Section (optional) */}
            {image && (
                <div className="glass-card-image-wrapper">
                    <div className="glass-card-image">
                        <img src={image} alt="Card" />
                    </div>
                    {/* Button under image (for horizontal layout) */}
                    {imageButton && orientation === 'horizontal' && (
                        <div className="image-button-container">
                            {imageButton}
                        </div>
                    )}
                </div>
            )}

            {/* Content Section - YOU put whatever you want here! */}
            <div className="glass-card-content">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;
