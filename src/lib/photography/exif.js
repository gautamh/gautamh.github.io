import fs from 'fs';

const EXIF_HEADER = Buffer.from('Exif\0\0', 'ascii');
const MAX_HEADER_BYTES = 131072; // 128 KB covers APP1 EXIF headers in JPEGs

/**
 * Escape HTML special characters for safe embedding in Fancybox data-caption.
 * @param {string} str
 */
function escapeHtml(str) {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

/**
 * Read selected EXIF tags from a JPEG file on disk (no external dependencies).
 * @param {string} filePath
 */
export function readExifFromFile(filePath) {
	try {
		const fd = fs.openSync(filePath, 'r');
		const buf = Buffer.alloc(MAX_HEADER_BYTES);
		const bytesRead = fs.readSync(fd, buf, 0, MAX_HEADER_BYTES, 0);
		fs.closeSync(fd);
		return parseExifBuffer(buf.subarray(0, bytesRead));
	} catch {
		return null;
	}
}

/**
 * Parse camera, lens, focal length, shutter speed, aperture, and ISO from a JPEG buffer.
 * @param {Buffer} data
 */
export function parseExifBuffer(data) {
	const idx = data.indexOf(EXIF_HEADER);
	if (idx === -1) return null;

	const tiff = data.subarray(idx + 6);
	if (tiff.length < 8) return null;

	const byteOrder = tiff.toString('ascii', 0, 2);
	const isLE = byteOrder === 'II';
	if (!isLE && byteOrder !== 'MM') return null;

	const readU16 = (off) => (isLE ? tiff.readUInt16LE(off) : tiff.readUInt16BE(off));
	const readU32 = (off) => (isLE ? tiff.readUInt32LE(off) : tiff.readUInt32BE(off));

	/** @param {number} off */
	const readIfd = (off) => {
		/** @type {Record<number, any>} */
		const out = {};
		if (off + 2 > tiff.length) return out;
		const count = readU16(off);
		for (let i = 0; i < count; i++) {
			const entry = off + 2 + i * 12;
			if (entry + 12 > tiff.length) break;
			const tag = readU16(entry);
			const type = readU16(entry + 2);
			const num = readU32(entry + 4);
			const valOff = readU32(entry + 8);

			if (type === 2) {
				// ASCII string
				const raw =
					num <= 4
						? tiff.subarray(entry + 8, entry + 8 + num)
						: valOff + num <= tiff.length
							? tiff.subarray(valOff, valOff + num)
							: Buffer.alloc(0);
				out[tag] = raw.toString('utf8').replace(/\0+$/, '').trim();
			} else if (type === 3) {
				// SHORT (uint16)
				out[tag] = readU16(entry + 8);
			} else if (type === 4) {
				// LONG (uint32)
				out[tag] = valOff;
			} else if (type === 5) {
				// RATIONAL (two uint32s)
				if (valOff + 8 <= tiff.length) {
					out[tag] = [readU32(valOff), readU32(valOff + 4)];
				}
			}
		}
		return out;
	};

	const ifd0Off = readU32(4);
	const ifd0 = readIfd(ifd0Off);
	const exifIfd = ifd0[0x8769] ? readIfd(ifd0[0x8769]) : {};

	return {
		make: ifd0[0x010f] || null,
		model: ifd0[0x0110] || null,
		lens: exifIfd[0xa434] || null,
		focalLength: exifIfd[0x920a] || null,
		exposureTime: exifIfd[0x829a] || null,
		fNumber: exifIfd[0x829d] || null,
		iso: exifIfd[0x8827] ?? null
	};
}

/**
 * Format camera name without duplicating make (e.g. "Canon EOS R6" vs "Panasonic DMC-ZS3").
 * @param {string | null} make
 * @param {string | null} model
 */
export function formatCamera(make, model) {
	if (!model && !make) return '';
	if (!model) return make || '';
	if (!make) return model;
	if (model.toLowerCase().startsWith(make.toLowerCase())) {
		return model;
	}
	return `${make} ${model}`;
}

/**
 * Format shutter speed rational [num, den] into human-readable string.
 * @param {[number, number] | null} exp
 */
export function formatShutterSpeed(exp) {
	if (!exp || !exp[0] || !exp[1]) return '';
	const [num, den] = exp;
	const seconds = num / den;
	if (seconds >= 0.4) {
		return `${Number(seconds.toFixed(1))}s`;
	}
	return `1/${Math.round(den / num)}s`;
}

/**
 * Format EXIF data (and optional photo title) as a clean two-line HTML caption for Fancybox.
 * @param {ReturnType<typeof parseExifBuffer>} exif
 * @param {string} [title]
 */
export function formatExifCaption(exif, title = '') {
	const parts = [];

	if (title) {
		parts.push(`<div class="exif-title">${escapeHtml(title)}</div>`);
	}

	if (exif) {
		const camera = formatCamera(exif.make, exif.model);
		const gearParts = [camera, exif.lens].filter(Boolean);
		if (gearParts.length > 0) {
			parts.push(`<div class="exif-gear">${escapeHtml(gearParts.join(' — '))}</div>`);
		}

		const settingParts = [];
		if (exif.focalLength && exif.focalLength[1]) {
			const fl = Number((exif.focalLength[0] / exif.focalLength[1]).toFixed(1));
			settingParts.push(`${fl}mm`);
		}
		if (exif.fNumber && exif.fNumber[1]) {
			const fn = Number((exif.fNumber[0] / exif.fNumber[1]).toFixed(1));
			settingParts.push(`f/${fn}`);
		}
		const shutter = formatShutterSpeed(exif.exposureTime);
		if (shutter) {
			settingParts.push(shutter);
		}
		if (exif.iso) {
			settingParts.push(`ISO ${exif.iso}`);
		}
		if (settingParts.length > 0) {
			parts.push(`<div class="exif-settings">${escapeHtml(settingParts.join(' · '))}</div>`);
		}
	}

	if (parts.length === 0) return '';
	return `<div class="exif-caption">${parts.join('')}</div>`;
}
