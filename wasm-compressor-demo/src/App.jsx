import React from 'react';
import './App.css';
import { useTheme } from './hooks/useTheme';
import { useWasm } from './hooks/useWasm';
import { useImageCompression } from './hooks/useImageCompression';
import Header from './components/Header';
import About from './components/About';
import DragAndDropArea from './components/DragAndDropArea';
import ActionButtons from './components/ActionButtons';
import ResultsTable from './components/ResultsTable';

function App() {
    const [theme, setTheme] = useTheme();
    const isWasmLoaded = useWasm();
    const {
        inputFiles,
        isConverting,
        conversionMetadata,
        totalJobMetadata,
        jobDone,
        setInputFiles,
        handleCompress,
        downloadAllFilesAsZip,
    } = useImageCompression(isWasmLoaded);

    return (
        <div data-theme={theme} className="app">
            <Header theme={theme} setTheme={setTheme} />
            <main className="main-content">
                <div className="container">
                    <About />
                    <DragAndDropArea onFilesSelected={setInputFiles} inputFiles={inputFiles} />
                    <ActionButtons
                        onCompress={handleCompress}
                        onDownload={downloadAllFilesAsZip}
                        inputFiles={inputFiles}
                        isConverting={isConverting}
                        jobDone={jobDone}
                    />
                    <ResultsTable
                        inputFiles={inputFiles}
                        conversionMetadata={conversionMetadata}
                        totalJobMetadata={totalJobMetadata}
                        jobDone={jobDone}
                    />
                    {isConverting && <p className="loader">Compressing...</p>}
                </div>
            </main>
        </div>
    );
}

export default App;