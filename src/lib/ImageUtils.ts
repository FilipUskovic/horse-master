import { get } from 'svelte/store';
import { t } from 'svelte-i18n';

export async function compressImage(
	file: File,
	maxDimension = 1920,
	quality = 0.85
): Promise<Blob> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onerror = () => {
			reject(new Error(get(t)('errors.file_read_error')));
		};

		reader.onload = (event) => {
			const result = event.target?.result;
			if (typeof result !== 'string') {
				reject(new Error(get(t)('errors.file_read_error')));
				return;
			}

			const img = new Image();

			img.onerror = () => {
				reject(new Error(get(t)('errors.file_read_error')));
			};

			img.onload = () => {
				let { width, height } = img;

				if (width > maxDimension || height > maxDimension) {
					const ratio = Math.min(maxDimension / width, maxDimension / height);
					width = Math.round(width * ratio);
					height = Math.round(height * ratio);
				}

				const canvas = document.createElement('canvas');
				canvas.width = width;
				canvas.height = height;

				const ctx = canvas.getContext('2d');
				if (!ctx) {
					reject(new Error(get(t)('errors.compression_failed')));
					return;
				}

				ctx.drawImage(img, 0, 0, width, height);

				canvas.toBlob(
					(blob) => {
						if (blob) {
							resolve(blob);
						} else {
							reject(new Error(get(t)('errors.compression_failed')));
						}
					},
					'image/jpeg',
					quality
				);
			};

			img.src = result;
		};

		reader.readAsDataURL(file);
	});
}
