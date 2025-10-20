import React from 'react';

const ActionButtons = ({ onCompress, onDownload, inputFiles, isConverting, jobDone }) => {
    return (
        <div className="button-container">
            <button
                onClick={onCompress}
                disabled={!inputFiles.length || isConverting}
            >
                Compress
            </button>

            {jobDone && (
                <button
                    onClick={onDownload}
                    disabled={isConverting}
                >
                    Download All Compressed Files as ZIP
                </button>
            )}
        </div>
    );
};

export default ActionButtons;
