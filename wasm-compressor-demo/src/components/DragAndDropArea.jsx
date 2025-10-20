import React from 'react';

const DragAndDropArea = ({ onFilesSelected, inputFiles }) => {
    const handleDragOver = (e) => e.preventDefault();

    const handleDrop = (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files) {
            onFilesSelected(files);
        } else {
            onFilesSelected([]);
        }
    };

    const handleFileChange = (e) => {
        const files = e.target.files;
        if (files) {
            onFilesSelected(files);
        } else {
            onFilesSelected([]);
        }
    };

    return (
        <div
            className="drag-drop-area"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <input
                type="file"
                accept="image/*"
                multiple={true}
                onChange={handleFileChange}
            />
            <p>
                {inputFiles.length
                    ? `${inputFiles.length} file(s) selected`
                    : "Click to upload or drag and drop an image here"}
            </p>
        </div>
    );
};

export default DragAndDropArea;
