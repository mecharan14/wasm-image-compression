import React from 'react';

const ThemeToggle = ({ theme, setTheme }) => {
    const onToggle = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="theme-switch-wrapper">
            <span>☀️</span>
            <label className="theme-switch" htmlFor="checkbox">
                <input type="checkbox" id="checkbox" onChange={onToggle} checked={theme === 'dark'} />
                <div className="slider round"></div>
            </label>
            <span>🌙</span>
        </div>
    );
};

export default ThemeToggle;
