import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useTheme } from '../../context/ThemeContext';

const CustomSlider = ({
    value,
    min = 0,
    max = 100,
    onChange,
    orientation = 'horizontal', // 'horizontal' | 'vertical'
    className = '',
}) => {
    const { theme } = useTheme();
    const trackRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    // Helper to clamp value between min and max
    const clamp = (val, minVal, maxVal) => Math.min(Math.max(val, minVal), maxVal);

    // Helper to calculate percentage from value
    const getPercentage = useCallback((val) => {
        return ((val - min) / (max - min)) * 100;
    }, [min, max]);

    // Handle interaction (click or drag)
    const handleUpdate = useCallback((clientX, clientY) => {
        const track = trackRef.current;
        if (!track) return;

        const rect = track.getBoundingClientRect();
        let percentage;

        if (orientation === 'horizontal') {
            const clickX = clientX - rect.left;
            percentage = clamp(clickX / rect.width, 0, 1);
        } else {
            // Vertical: Bottom is 0%, Top is 100%
            // clientY increases downwards.
            // relativeY from bottom = rect.bottom - clientY
            const relativeY = rect.bottom - clientY;
            percentage = clamp(relativeY / rect.height, 0, 1);
        }

        const newValue = min + percentage * (max - min);

        // Round to avoid excessive decimals if needed, but smooth is better for UI
        onChange(newValue);
    }, [orientation, min, max, onChange]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        handleUpdate(e.clientX, e.clientY);
    };

    const handleTouchStart = (e) => {
        setIsDragging(true);
        const touch = e.touches[0];
        handleUpdate(touch.clientX, touch.clientY);
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging) {
                handleUpdate(e.clientX, e.clientY);
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        const handleTouchMove = (e) => {
            if (isDragging) {
                const touch = e.touches[0];
                handleUpdate(touch.clientX, touch.clientY);
            }
        };

        const handleTouchEnd = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            window.addEventListener('touchmove', handleTouchMove);
            window.addEventListener('touchend', handleTouchEnd);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
        };
    }, [isDragging, handleUpdate]);

    const percentage = getPercentage(value);

    // Styles for the thumb and track based on theme and premium feel
    const trackColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.05)';
    const activeTrackColor = 'transparent'; // Use transparent or subtle fill if desired for this minimalist style
    const thumbColor = theme === 'dark' ? 'black' : 'white';
    const thumbBorderColor = theme === 'dark' ? 'white' : 'black';

    return (
        <div
            ref={trackRef}
            className={`relative cursor-pointer select-none touch-none flex items-center justify-center ${className}`}
            style={{
                width: orientation === 'horizontal' ? '100%' : '30px',
                height: orientation === 'horizontal' ? '30px' : '100%',
            }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        >
            {/* Track Background */}
            <div
                className="absolute rounded-full pointer-events-none"
                style={{
                    backgroundColor: trackColor,
                    width: orientation === 'horizontal' ? '100%' : '4px',
                    height: orientation === 'horizontal' ? '4px' : '100%',
                }}
            />

            {/* Thumb */}
            <div
                className="absolute rounded-full shadow-sm z-10 flex items-center justify-center pointer-events-none"
                style={{
                    backgroundColor: thumbColor,
                    border: `2px solid ${thumbBorderColor}`,
                    width: '18px',
                    height: '18px',
                    left: orientation === 'horizontal' ? `${percentage}%` : '50%',
                    bottom: orientation === 'vertical' ? `${percentage}%` : '50%',
                    transform: `translate(${orientation === 'horizontal' ? '-50%' : '-50%'}, ${orientation === 'vertical' ? '50%' : '50%'})`,
                }}
            />
        </div>
    );
};

export default CustomSlider;