import { useState, useEffect } from 'react';
import init from '../wasm/wasm_image_compressor';

export const useWasm = () => {
    const [isWasmLoaded, setIsWasmLoaded] = useState(false);

    useEffect(() => {
        const loadWasm = async () => {
            try {
                await init();
                setIsWasmLoaded(true);
                console.log("WASM loaded");
            } catch (error) {
                console.error("Failed to load WASM module", error);
            }
        };
        loadWasm();
    }, []);

    return isWasmLoaded;
};
