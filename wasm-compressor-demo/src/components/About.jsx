import React from 'react';

const About = () => {
    return (
        <>
            <h2>About</h2>
            <p className="app-description">
                This application demonstrates the use of Rust compiled to WebAssembly for fast image compression in the browser. It compares the performance of the WASM module with a traditional JavaScript library, showing the compressed size and time taken by both.
            </p>
            <div className="divider"></div>
        </>
    );
};

export default About;
