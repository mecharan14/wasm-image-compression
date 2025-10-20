use wasm_bindgen::prelude::*;
use image::codecs::jpeg::JpegEncoder;
use image::io::Reader as ImageReader;
use std::io::Cursor;

#[wasm_bindgen]
pub fn compress_image(input: &[u8], quality: u8) -> Vec<u8> {
    let img = ImageReader::new(Cursor::new(input))
        .with_guessed_format()
        .expect("Cannot read image")
        .decode()
        .expect("Failed to decode");

    let mut output = Vec::new();
    let mut encoder = JpegEncoder::new_with_quality(&mut output, quality);
    encoder.encode_image(&img).expect("Failed to encode");

    output
}
