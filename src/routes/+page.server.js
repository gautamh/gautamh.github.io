import path from 'path';
import { formatExifCaption, readExifFromFile } from '../lib/photography/exif.js';

const FEATURED_PHOTOS = [
	{
		img_src: '/photos/site_photos-44.jpg',
		img_src_thumb: '/thumbs/site_photos_t-44.jpg',
		title: 'Leaning into Manhattanhenge'
	},
	{
		img_src: '/photos/site_photos-48.jpg',
		img_src_thumb: '/thumbs/site_photos_t-48.jpg',
		title: 'The Little Red Lighthouse'
	},
	{
		img_src: '/photos/site_photos-1.jpg',
		img_src_thumb: '/thumbs/site_photos_t-1.jpg',
		title: 'Sunset over Goat Rocks'
	},
	{
		img_src: '/photos/site_photos-2.jpg',
		img_src_thumb: '/thumbs/site_photos_t-2.jpg',
		title: 'Into the lens'
	},
	{
		img_src: '/photos/site_photos-3.jpg',
		img_src_thumb: '/thumbs/site_photos_t-3.jpg',
		title: 'Looking into the sunset'
	},
	{
		img_src: '/photos/site_photos-4.jpg',
		img_src_thumb: '/thumbs/site_photos_t-4.jpg',
		title: 'San Francisco City Hall'
	},
	{
		img_src: '/photos/site_photos-5.jpg',
		img_src_thumb: '/thumbs/site_photos_t-5.jpg',
		title: 'A tree in snow'
	},
	{
		img_src: '/photos/site_photos-6.jpg',
		img_src_thumb: '/thumbs/site_photos_t-6.jpg',
		title: 'Sihlpromenade, Zürich'
	},
	{
		img_src: '/photos/site_photos-51.jpg',
		img_src_thumb: '/thumbs/site_photos_t-51.jpg',
		title: 'Corona'
	},
	{
		img_src: '/photos/site_photos-8.jpg',
		img_src_thumb: '/thumbs/site_photos_t-8.jpg',
		title: 'Shadows on the wall'
	},
	{
		img_src: '/photos/site_photos-9.jpg',
		img_src_thumb: '/thumbs/site_photos_t-9.jpg',
		title: 'A swan'
	},
	{
		img_src: '/photos/site_photos-43.jpg',
		img_src_thumb: '/thumbs/site_photos_t-43.jpg',
		title: 'Grey mist'
	},
	{
		img_src: '/photos/site_photos-52.jpg',
		img_src_thumb: '/thumbs/site_photos_t-52.jpg',
		title: 'Eclipse at Lac Fraser'
	},
	{
		img_src: '/photos/site_photos-49.jpg',
		img_src_thumb: '/thumbs/site_photos_t-49.jpg',
		title: 'Tree Trio'
	},
	{
		img_src: '/photos/site_photos-14.jpg',
		img_src_thumb: '/thumbs/site_photos_t-14.jpg',
		title: 'Stars over Wadi Rum'
	},
	{
		img_src: '/photos/site_photos-16.jpg',
		img_src_thumb: '/thumbs/site_photos_t-16.jpg',
		title: 'Whirling Dervishes'
	},
	{
		img_src: '/photos/site_photos-34.jpg',
		img_src_thumb: '/thumbs/site_photos_t-34.jpg',
		title: 'Snowfall'
	},
	{
		img_src: '/photos/site_photos-47.jpg',
		img_src_thumb: '/thumbs/site_photos_t-47.jpg',
		title: 'Fall Spectra'
	},
	{
		img_src: '/photos/site_photos-20.jpg',
		img_src_thumb: '/thumbs/site_photos_t-20.jpg',
		title: 'Market Street'
	},
	{
		img_src: '/photos/site_photos-53.jpg',
		img_src_thumb: '/thumbs/site_photos_t-53.jpg',
		title: 'Cherry Blossoms'
	},
	{
		img_src: '/photos/site_photos-45.jpg',
		img_src_thumb: '/thumbs/site_photos_t-45.jpg',
		title: 'Manhattanhenge at Madame Tussauds'
	}
];

export function load() {
	const photos = FEATURED_PHOTOS.map((photo) => {
		const diskPath = path.resolve('static', photo.img_src.replace(/^\//, ''));
		const exif = readExifFromFile(diskPath);
		return {
			img_src: photo.img_src,
			img_src_thumb: photo.img_src_thumb,
			caption: formatExifCaption(exif, photo.title)
		};
	});

	return { photos };
}
