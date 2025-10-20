import { useState, useEffect } from "react";
import init, { compress_image } from "./wasm/wasm_image_compressor";
import "./App.css";
import imageCompression from "browser-image-compression";
import JSZip from "jszip";

function App() {
    const [inputFiles, _setInputFiles] = useState([]);
    const [compressed, setCompressed] = useState(null);
    const [originalSize, setOriginalSize] = useState(0);
    const [compressedSize, setCompressedSize] = useState(0);
    const [jsTime, setJsTime] = useState(0);
    const [wasmTime, setWasmTime] = useState(0);
    const [isConverting, setIsConverting] = useState(false);
    const [conversionMetadata, setConversionMetadata] = useState({});
    const [totalJobMetadata, setTotalJobMetadata] = useState({});
    const [jobDone, setJobDone] = useState(false);
    const [jsCompressedFiles, setJsCompressedFiles] = useState({});
    const [wasmCompressedFiles, setWasmCompressedFiles] = useState({});

    useEffect(() => {
        async function loadWasm() {
            await init(); // initializes the WASM module
            console.log("WASM loaded");
        }
        loadWasm();
    }, []);

    const handleCompress = async (inputFile) => {
        console.log("Starting compression...");

        if (!inputFile) return;

        const buffer = await inputFile.arrayBuffer();
        const start = performance.now();
        const compressedBytes = compress_image(new Uint8Array(buffer), 60);
        const end = performance.now();

        const blob = new Blob([compressedBytes], { type: "image/jpeg" });

        setWasmCompressedFiles((prev) => ({
            ...prev,
            [inputFile.name]: blob,
        }));

        // update conversion metadata
        setConversionMetadata((prevMetadata) => ({
            ...prevMetadata,
            [inputFile.name]: {
                ...prevMetadata[inputFile.name],
                wasmCompressedSize: (blob.size / 1024).toFixed(1), // in KB
                wasmTime: (end - start).toFixed(2), // in ms
            },
        }));

        // update total job metadata
        setTotalJobMetadata((prevTotal) => ({
            ...prevTotal,
            totalWasmCompressedSize: (
                (parseFloat(prevTotal.totalWasmCompressedSize) || 0) +
                blob.size / 1024
            ).toFixed(1),
            totalWasmTime: (
                (parseFloat(prevTotal.totalWasmTime) || 0) +
                (end - start)
            ).toFixed(2),
        }));
    };

    const handleJsCompress = async (inputFile) => {
        console.log("Starting JS compression...");
        if (!inputFile) return;
        setJsTime(0);
        setWasmTime(0);
        const start = performance.now();
        const compressedBlob = await imageCompression(inputFile, {
            maxSizeMB: 1,
            quality: 0.6,
        });
        const end = performance.now();

        setJsCompressedFiles((prev) => ({
            ...prev,
            [inputFile.name]: compressedBlob,
        }));
        // update conversion metadata
        setConversionMetadata((prevMetadata) => ({
            ...prevMetadata,
            [inputFile.name]: {
                ...prevMetadata[inputFile.name],
                jsCompressedSize: (compressedBlob.size / 1024).toFixed(1), // in KB
                jsTime: (end - start).toFixed(2), // in ms
            },
        }));

        // update total job metadata
        setTotalJobMetadata((prevTotal) => ({
            ...prevTotal,
            totalJsCompressedSize: (
                (parseFloat(prevTotal.totalJsCompressedSize) || 0) +
                compressedBlob.size / 1024
            ).toFixed(1),
            totalJsTime: (
                (parseFloat(prevTotal.totalJsTime) || 0) +
                (end - start)
            ).toFixed(2),
        }));
    };

    const setInputFiles = (files) => {
        let fileArray = [];
        let tempMetadata = {};
        let totalOriginalSize = 0;
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            fileArray.push(file);
            totalOriginalSize += file.size;
            tempMetadata[file.name] = {
                originalSize: (file.size / 1024).toFixed(1), // in KB
                jsCompressedSize: 0, // in KB
                wasmCompressedSize: 0, // in KB
                jsTime: "-", // in ms
                wasmTime: "-", // in ms
            };
        }
        _setInputFiles(fileArray);
        setConversionMetadata(tempMetadata);
        // update total job metadata
        setTotalJobMetadata({
            totalOriginalSize: (totalOriginalSize / 1024).toFixed(1), // in KB
            totalWasmCompressedSize: 0, // in KB
            totalWasmTime: 0, // in ms
            totalJsCompressedSize: 0, // in KB
            totalJsTime: 0, // in ms
        });
        setJobDone(false);
    };

    const downloadAllFilesAsZip = () => {
        const zip = new JSZip();
        const wasmFolder = zip.folder("wasm_compressed");
        const jsFolder = zip.folder("js_compressed");

        inputFiles.forEach((file) => {
            const wasmCompressedUrl = wasmCompressedFiles[file.name];
            const jsCompressedUrl = jsCompressedFiles[file.name];
            if (wasmCompressedUrl) {
                wasmFolder.file(file.name, wasmCompressedUrl);
            }
            if (jsCompressedUrl) {
                jsFolder.file(file.name, jsCompressedUrl);
            }
        });
        zip.generateAsync({ type: "blob" }).then((content) => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(content);
            link.download = "compressed_images.zip";
            link.click();
        });
    };

    return (
        <div style={{ padding: 30 }}>
            <h1>Rust + WebAssembly Image Compressor</h1>

            {/* Drag and drop image */}
            <div
                className="drag-drop-area"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.files) {
                        setInputFiles(e.dataTransfer.files);
                    } else {
                        setInputFiles([]);
                    }
                    setCompressed(null);
                }}
            >
                <input
                    type="file"
                    accept="image/*"
                    multiple={true}
                    onChange={(e) => {
                        if (e.target.files) {
                            setInputFiles(e.target.files);
                        } else {
                            setInputFiles([]);
                        }
                        setCompressed(null);
                    }}
                />
                <p>
                    {inputFiles.length
                        ? `${inputFiles.length} file(s) selected`
                        : "Click to upload or drag and drop an image here"}
                </p>
            </div>
            <br />
            <button
                onClick={async () => {
                    setIsConverting(true);
                    setJobDone(false);
                    for (let file of inputFiles) {
                        await handleCompress(file);
                    }

                    for (let file of inputFiles) {
                        await handleJsCompress(file);
                    }
                    setJobDone(true);
                    setIsConverting(false);
                }}
                disabled={!inputFiles.length || isConverting}
                style={{ marginLeft: 10 }}
            >
                Compress
            </button>

            {jobDone && (
                <button
                    onClick={downloadAllFilesAsZip}
                    disabled={isConverting}
                    style={{ marginLeft: 10 }}
                >
                    Download All Compressed Files as ZIP
                </button>
            )}

            {inputFiles.length > 0 && (
                <table className="table">
                    <thead>
                        <tr>
                            <th colSpan="2">Conversion Metadata</th>
                            <th colSpan="2">Using WASM</th>
                            <th colSpan="2">Using JS</th>
                        </tr>
                        <tr>
                            <th>File Name</th>
                            <th>Original Size</th>
                            <th>Compressed Size</th>
                            <th>Time (ms)</th>
                            <th>Compressed Size</th>
                            <th>Time (ms)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {inputFiles.map((file, index) => (
                            <tr key={index}>
                                <td>{file.name}</td>
                                <td>
                                    {conversionMetadata[file.name]
                                        ?.originalSize || "-"}{" "}
                                    KB
                                </td>
                                <td>
                                    {conversionMetadata[file.name]
                                        ?.wasmCompressedSize || "-"}{" "}
                                    KB
                                </td>
                                <td>
                                    {conversionMetadata[file.name]?.wasmTime ||
                                        "-"}
                                </td>
                                <td>
                                    {conversionMetadata[file.name]
                                        ?.jsCompressedSize || "-"}{" "}
                                    KB
                                </td>
                                <td>
                                    {conversionMetadata[file.name]?.jsTime ||
                                        "-"}
                                </td>
                            </tr>
                        ))}
                        {jobDone && (
                            <tr>
                                <td>
                                    <b>Total</b>
                                </td>
                                <td>
                                    <b>
                                        {totalJobMetadata.totalOriginalSize ??
                                            0}{" "}
                                        KB
                                    </b>
                                </td>
                                <td>
                                    <b>
                                        {totalJobMetadata.totalWasmCompressedSize ??
                                            0}{" "}
                                        KB
                                    </b>
                                </td>
                                <td>
                                    <b>
                                        {totalJobMetadata.totalWasmTime ?? 0} ms
                                    </b>
                                </td>
                                <td>
                                    <b>
                                        {totalJobMetadata.totalJsCompressedSize ??
                                            0}{" "}
                                        KB <br /> (
                                        {totalJobMetadata.totalWasmCompressedSize
                                            ? (
                                                  totalJobMetadata.totalJsCompressedSize /
                                                  totalJobMetadata.totalWasmCompressedSize
                                              ).toFixed(1) + "x of WASM"
                                            : ""}
                                        )
                                    </b>
                                </td>
                                <td>
                                    <b>
                                        {totalJobMetadata.totalJsTime ?? 0} ms{" "}
                                        <br /> (
                                        {totalJobMetadata.totalWasmTime
                                            ? (
                                                  totalJobMetadata.totalJsTime /
                                                  totalJobMetadata.totalWasmTime
                                              ).toFixed(1) + "x of WASM"
                                            : ""}
                                        )
                                    </b>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
            {isConverting && <p>Compressing...</p>}
        </div>
    );
}

export default App;
