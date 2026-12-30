/** True when an HTML string contains visible text, not just empty tags. */
export function hasText(html: string): boolean {
	return html.replace(/<[^>]*>|&nbsp;/g, '').trim() !== '';
}
