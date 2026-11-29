/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 1. Create a PDF
const pdfContent = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 230 >>
stream
BT
/F1 22 Tf
50 720 Td
(Mohamed Marzouk - Junior Frontend Engineer) Tj
/F1 12 Tf
0 -36 Td
(React | Next.js | TypeScript | WebSockets | Tailwind CSS) Tj
0 -24 Td
(Email: mmarzouk12378@gmail.com | GitHub: github.com/MMarzoo) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000010 00000 n 
0000000060 00000 n 
0000000117 00000 n 
0000000234 00000 n 
0000000515 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
586
%%EOF`;

fs.writeFileSync(path.join(publicDir, "Mohamed_Marzouk_CV.pdf"), pdfContent);
console.log("Created Mohamed_Marzouk_CV.pdf");

// 2. Create a clean 400x400 PNG for profile.png
// Generates a valid uncompressed / deflate PNG buffer
function createAvatarPng(width, height) {
  // RGBA buffer with a stylish gradient avatar
  const rowSize = width * 4 + 1; // +1 filter byte per row
  const rawData = Buffer.alloc(rowSize * height);

  const cx = width / 2;
  const cy = height / 2;
  const radius = width * 0.45;

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // Filter type 0 (None)

    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * 4;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist <= radius) {
        // Gradient from cyan (#0284c7) to indigo (#4f46e5) with a subtle inner glow
        const t = (x + y) / (width + height);
        const r = Math.round(14 + (79 - 14) * t);
        const g = Math.round(132 + (70 - 132) * t);
        const b = Math.round(199 + (229 - 199) * t);

        // Face outline & shoulder stylized silhouette
        const headDy = y - (cy - 30);
        const headDist = Math.sqrt(dx * dx + headDy * headDy);
        const isHead = headDist < 58;

        const shoulderDy = y - (cy + 75);
        const isShoulder =
          (dx * dx) / (115 * 115) + (shoulderDy * shoulderDy) / (65 * 65) <=
            1 && y > cy + 20;

        if (isHead || isShoulder) {
          // Off-white avatar silhouette
          rawData[pxOffset] = 248; // R
          rawData[pxOffset + 1] = 250; // G
          rawData[pxOffset + 2] = 252; // B
          rawData[pxOffset + 3] = 255; // A
        } else {
          rawData[pxOffset] = r;
          rawData[pxOffset + 1] = g;
          rawData[pxOffset + 2] = b;
          rawData[pxOffset + 3] = 255;
        }
      } else {
        // Transparent outside circular badge
        rawData[pxOffset] = 0;
        rawData[pxOffset + 1] = 0;
        rawData[pxOffset + 2] = 0;
        rawData[pxOffset + 3] = 0;
      }
    }
  }

  const compressed = zlib.deflateSync(rawData);

  function crc32(buf) {
    let crc = 0 ^ -1;
    for (let i = 0; i < buf.length; i++) {
      crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xff];
    }
    return (crc ^ -1) >>> 0;
  }

  const crcTable = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    crcTable[n] = c;
  }

  function makeChunk(type, data) {
    const len = data.length;
    const buf = Buffer.alloc(8 + len + 4);
    buf.writeUInt32BE(len, 0);
    buf.write(type, 4);
    data.copy(buf, 8);
    const typeAndData = buf.subarray(4, 8 + len);
    const crc = crc32(typeAndData);
    buf.writeUInt32BE(crc, 8 + len);
    return buf;
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace
  const ihdrChunk = makeChunk("IHDR", ihdr);

  // IDAT
  const idatChunk = makeChunk("IDAT", compressed);

  // IEND
  const iendChunk = makeChunk("IEND", Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

const pngBuffer = createAvatarPng(400, 400);
fs.writeFileSync(path.join(publicDir, "profile.png"), pngBuffer);
console.log("Created profile.png (400x400 valid PNG)");
