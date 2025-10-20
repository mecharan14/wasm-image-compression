import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header = ({ theme, setTheme }) => {
    return (
        <header className="header">
            <h1>WASM Image Compressor</h1>
            <ThemeToggle theme={theme} setTheme={setTheme} />
        </header>
    );
};

export default Header;
