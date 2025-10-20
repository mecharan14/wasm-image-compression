import React from 'react';

const ResultsTable = ({ inputFiles, conversionMetadata, totalJobMetadata, jobDone }) => {
    if (inputFiles.length === 0) {
        return null;
    }

    return (
        <div className="table-container">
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
                                {conversionMetadata[file.name]?.originalSize || "-"} KB
                            </td>
                            <td>
                                {conversionMetadata[file.name]?.wasmCompressedSize || "-"} KB
                            </td>
                            <td>
                                {conversionMetadata[file.name]?.wasmTime || "-"}
                            </td>
                            <td>
                                {conversionMetadata[file.name]?.jsCompressedSize || "-"} KB
                            </td>
                            <td>
                                {conversionMetadata[file.name]?.jsTime || "-"}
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
                                    {totalJobMetadata.totalOriginalSize ?? 0} KB
                                </b>
                            </td>
                            <td>
                                <b>
                                    {totalJobMetadata.totalWasmCompressedSize ?? 0} KB
                                </b>
                            </td>
                            <td>
                                <b>
                                    {totalJobMetadata.totalWasmTime ?? 0} ms
                                </b>
                            </td>
                            <td>
                                <b>
                                    {totalJobMetadata.totalJsCompressedSize ?? 0} KB <br /> (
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
                                    {totalJobMetadata.totalJsTime ?? 0} ms <br /> (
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
        </div>
    );
};

export default ResultsTable;
