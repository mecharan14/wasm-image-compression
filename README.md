
# 🦀 Rust + WebAssembly Image Compressor 🚀

This project is a web-based image compression tool that demonstrates the power of using Rust and WebAssembly for performance-intensive tasks in the browser. It provides a simple interface to upload images and compress them using a Rust-based WebAssembly module and a popular JavaScript library, and then compares the results.

## ✨ Features

-   **Image Compression:** Compresses images in the browser.
-   **WASM vs. JS Comparison:** Compares the performance of a Rust-based WebAssembly module with a JavaScript library for image compression.
-   **Side-by-Side Results:** Displays a detailed comparison of compressed image sizes and compression times.
-   **Batch Processing:** Supports uploading and compressing multiple images at once.
-   **Downloadable Results:** Allows you to download the compressed images as a zip file.
-   **Drag and Drop:** Supports dragging and dropping images for easy upload.

## 🚀 Live Demo

You can check out the live demo of the application here: [Link to Live Demo]

**(Note: You will need to replace `[Link to Live Demo]` with the actual link to your deployed application.)**

## 🛠️ Technologies Used

-   **Rust:** The core image compression logic is written in Rust.
-   **WebAssembly (WASM):** The Rust code is compiled to WebAssembly to run in the browser.
-   **React:** The user interface is built with React.
-   **Vite:** The project uses Vite for a fast development experience.
-   **`image` crate:** A popular Rust library for image processing.
-   **`wasm-bindgen`:** A tool to facilitate high-level interactions between wasm modules and JavaScript.
-   **`browser-image-compression`:** A popular JavaScript library for image compression.
-   **`jszip`:** A library for creating, reading and editing .zip files, with a lovely and simple API.

## ⚙️ How to Build and Run from Source

To build and run this project from source, you will need to have the following installed:

-   [Node.js and npm](https://nodejs.org/en/)
-   [Rust and Cargo](https://www.rust-lang.org/tools/install)
-   [wasm-pack](https://rustwasm.github.io/wasm-pack/installer/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/wasm_image_compressor.git
cd wasm_image_compressor
```

### 2. Build the WebAssembly Module

Navigate to the `wasm_image_compressor` directory and build the wasm module using `wasm-pack`:

```bash
cd wasm_image_compressor
wasm-pack build --target web --out-dir ../wasm-compressor-demo/src/wasm
```

### 3. Install Dependencies and Run the Web Application

Navigate to the `wasm-compressor-demo` directory, install the npm dependencies, and run the development server:

```bash
cd ../wasm-compressor-demo
npm install
npm run dev
```

The application should now be running on `http://localhost:5173`.

## 🤝 Contributing

Contributions are welcome! If you find any issues or have suggestions for improvements, please open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
