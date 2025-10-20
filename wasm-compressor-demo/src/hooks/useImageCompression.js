import { useState } from 'react';
import { compress_image } from '../wasm/wasm_image_compressor';
import imageCompression from 'browser-image-compression';
import JSZip from 'jszip';

export const useImageCompression = (isWasmLoaded) => {
    const [inputFiles, _setInputFiles] = useState([]);
    const [isConverting, setIsConverting] = useState(false);
    const [conversionMetadata, setConversionMetadata] = useState({});
    const [totalJobMetadata, setTotalJobMetadata] = useState({});
    const [jobDone, setJobDone] = useState(false);
    const [jsCompressedFiles, setJsCompressedFiles] = useState({});
    const [wasmCompressedFiles, setWasmCompressedFiles] = useState({});

    const setInputFiles = (files) => {
        let fileArray = [];
        let tempMetadata = {};
        let totalOriginalSize = 0;
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            fileArray.push(file);
            totalOriginalSize += file.size;
            tempMetadata[file.name] = {
                originalSize: (file.size / 1024).toFixed(1),
                jsCompressedSize: 0,
                wasmCompressedSize: 0,
                jsTime: "-",
                wasmTime: "-",
            };
        }
        _setInputFiles(fileArray);
        setConversionMetadata(tempMetadata);
        setTotalJobMetadata({
            totalOriginalSize: (totalOriginalSize / 1024).toFixed(1),
            totalWasmCompressedSize: 0,
            totalWasmTime: 0,
            totalJsCompressedSize: 0,
            totalJsTime: 0,
        });
        setJobDone(false);
    };

    const handleWasmCompress = async (inputFile) => {
        if (!isWasmLoaded) {
            console.error("WASM module not loaded yet.");
            return;
        }
        console.log("Starting WASM compression...");

        const buffer = await inputFile.arrayBuffer();
        const start = performance.now();
        const compressedBytes = compress_image(new Uint8Array(buffer), 60);
        const end = performance.now();

        const blob = new Blob([compressedBytes], { type: "image/jpeg" });

        setWasmCompressedFiles((prev) => ({ ...prev, [inputFile.name]: blob }));

        setConversionMetadata((prev) => ({
            ...prev,
            [inputFile.name]: {
                ...prev[inputFile.name],
                wasmCompressedSize: (blob.size / 1024).toFixed(1),
                wasmTime: (end - start).toFixed(2),
            },
        }));

        setTotalJobMetadata((prev) => ({
            ...prev,
            totalWasmCompressedSize: ((parseFloat(prev.totalWasmCompressedSize) || 0) + blob.size / 1024).toFixed(1),
            totalWasmTime: ((parseFloat(prev.totalWasmTime) || 0) + (end - start)).toFixed(2),
        }));
    };

    const handleJsCompress = async (inputFile) => {
        console.log("Starting JS compression...");
        const start = performance.now();
        const compressedBlob = await imageCompression(inputFile, {
            maxSizeMB: 1,
            quality: 0.6,
        });
        const end = performance.now();

        setJsCompressedFiles((prev) => ({ ...prev, [inputFile.name]: compressedBlob }));

        setConversionMetadata((prev) => ({
            ...prev,
            [inputFile.name]: {
                ...prev[inputFile.name],
                jsCompressedSize: (compressedBlob.size / 1024).toFixed(1),
                jsTime: (end - start).toFixed(2),
            },
        }));

        setTotalJobMetadata((prev) => ({
            ...prev,
            totalJsCompressedSize: ((parseFloat(prev.totalJsCompressedSize) || 0) + compressedBlob.size / 1024).toFixed(1),
            totalJsTime: ((parseFloat(prev.totalJsTime) || 0) + (end - start)).toFixed(2),
        }));
    };

    const handleCompress = async () => {
        setIsConverting(true);
        setJobDone(false);

        for (let file of inputFiles) {
            await handleWasmCompress(file);
        }

        for (let file of inputFiles) {
            await handleJsCompress(file);
        }

        setJobDone(true);
        setIsConverting(false);
    };

    const downloadAllFilesAsZip = () => {
        const zip = new JSZip();
        const wasmFolder = zip.folder("wasm_compressed");
        const jsFolder = zip.folder("js_compressed");

        inputFiles.forEach((file) => {
            if (wasmCompressedFiles[file.name]) {
                wasmFolder.file(file.name, wasmCompressedFiles[file.name]);
            }
            if (jsCompressedFiles[file.name]) {
                jsFolder.file(file.name, jsCompressedFiles[file.name]);
            }
        });

        zip.generateAsync({ type: "blob" }).then((content) => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(content);
            link.download = "compressed_images.zip";
            link.click();
        });
    };

    return {
        inputFiles,
        isConverting,
        conversionMetadata,
        totalJobMetadata,
        jobDone,
        setInputFiles,
        handleCompress,
        downloadAllFilesAsZip,
    };
};
