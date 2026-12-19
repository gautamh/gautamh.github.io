import archieml from 'archieml';
import { google as googleApisInstance } from 'googleapis';

function readParagraphElement(element) {
	const textRun = element.textRun;

	if (textRun) {
		const content = textRun.content || '';

		if (!textRun.textStyle) return content;
		if (!textRun.textStyle.link) return content;
		if (!textRun.textStyle.link.url) return content;

		const url = textRun.textStyle.link.url;
		if (url) {
			return `<a href="${url}">${content}</a>`;
		}
		return content;
	}

	return '';
}

export function readElements(document) {
	let text = '';

	if (!document.body) return text;
	if (!document.body.content) return text;

	document.body.content.forEach((element) => {
		if (element.paragraph) {
			const paragraph = element.paragraph;
			const needsBullet = paragraph.bullet != null;

			if (paragraph.elements) {
				paragraph.elements.forEach((value, idx) => {
					const isFirstValue = idx === 0;
					const prefix = needsBullet && isFirstValue ? '* ' : '';
					text += `${prefix}${readParagraphElement(value)}`;
				});
			}
		}
	});

	return text;
}

export async function docToArchieML({ auth, client, documentId, google = googleApisInstance }) {
	if (!client) {
		client = google.docs({
			version: 'v1',
			auth
		});
	}

	const { data } = await client.documents.get({
		documentId
	});

	const text = readElements(data);

	return archieml.load(text);
}
