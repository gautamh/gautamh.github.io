import path from 'path';
import { describe, expect, it } from 'vitest';
import {
	formatCamera,
	formatExifCaption,
	formatShutterSpeed,
	parseExifBuffer,
	readExifFromFile
} from './exif.js';

describe('EXIF reader and formatter', () => {
	it('reads EXIF metadata from a real album photo', () => {
		const exif = readExifFromFile(path.resolve('static/photos/fall-26/fall_26-1.jpg'));
		expect(exif).not.toBeNull();
		expect(exif?.model).toBe('Canon EOS R50');
		expect(exif?.lens).toBe('RF28mm F2.8 STM');
		expect(exif?.focalLength).toEqual([28, 1]);
		expect(exif?.exposureTime).toEqual([1, 60]);
		expect(exif?.fNumber).toEqual([28, 10]);
		expect(exif?.iso).toBe(250);

		const caption = formatExifCaption(exif);
		expect(caption).toBe(
			'<div class="exif-caption">' +
				'<div class="exif-gear">Canon EOS R50 — RF28mm F2.8 STM</div>' +
				'<div class="exif-settings">28mm · f/2.8 · 1/60s · ISO 250</div>' +
				'</div>'
		);
	});

	it('formats non-Canon camera make/model and optional title cleanly', () => {
		expect(formatCamera('Canon', 'Canon EOS R6')).toBe('Canon EOS R6');
		expect(formatCamera('Panasonic', 'DMC-ZS3')).toBe('Panasonic DMC-ZS3');

		const caption = formatExifCaption(
			{
				make: 'Panasonic',
				model: 'DMC-ZS3',
				lens: null,
				focalLength: [492, 10],
				exposureTime: [1, 160],
				fNumber: [49, 10],
				iso: 80
			},
			'Sunset over Goat Rocks'
		);
		expect(caption).toBe(
			'<div class="exif-caption">' +
				'<div class="exif-title">Sunset over Goat Rocks</div>' +
				'<div class="exif-gear">Panasonic DMC-ZS3</div>' +
				'<div class="exif-settings">49.2mm · f/4.9 · 1/160s · ISO 80</div>' +
				'</div>'
		);
	});

	it('formats fast and long shutter speeds properly', () => {
		expect(formatShutterSpeed([1, 1250])).toBe('1/1250s');
		expect(formatShutterSpeed([6, 10])).toBe('0.6s');
		expect(formatShutterSpeed([36, 1])).toBe('36s');
		expect(formatShutterSpeed(null)).toBe('');
	});

	it('handles missing EXIF data gracefully', () => {
		expect(readExifFromFile('/nonexistent/photo.jpg')).toBeNull();
		expect(parseExifBuffer(Buffer.from('not a jpeg with exif'))).toBeNull();
		expect(formatExifCaption(null)).toBe('');
		expect(formatExifCaption(null, 'Untitled Photo')).toBe(
			'<div class="exif-caption"><div class="exif-title">Untitled Photo</div></div>'
		);
	});

	it('handles partially available EXIF data gracefully', () => {
		const onlyCameraAndIso = formatExifCaption({
			make: 'Canon',
			model: 'Canon EOS R6',
			lens: null,
			focalLength: null,
			exposureTime: null,
			fNumber: null,
			iso: 800
		});
		expect(onlyCameraAndIso).toBe(
			'<div class="exif-caption">' +
				'<div class="exif-gear">Canon EOS R6</div>' +
				'<div class="exif-settings">ISO 800</div>' +
				'</div>'
		);

		const onlyExposureSettings = formatExifCaption({
			make: null,
			model: null,
			lens: null,
			focalLength: [50, 1],
			exposureTime: [1, 250],
			fNumber: [0, 0],
			iso: null
		});
		expect(onlyExposureSettings).toBe(
			'<div class="exif-caption">' +
				'<div class="exif-settings">50mm · 1/250s</div>' +
				'</div>'
		);

		const allEmptyFields = formatExifCaption({
			make: null,
			model: null,
			lens: null,
			focalLength: null,
			exposureTime: null,
			fNumber: null,
			iso: null
		});
		expect(allEmptyFields).toBe('');
	});
});
