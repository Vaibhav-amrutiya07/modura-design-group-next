// Server-only usage: sanitize CMS HTML before passing it into the client view.
import sanitizeHtml from 'sanitize-html';

export function cleanContentHtml(html?: string | null): string {
    return sanitizeHtml(html || '', {
        allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'figure', 'figcaption'],
        allowedAttributes: {
            a: ['href', 'title'],
            img: ['src', 'alt', 'title', 'width', 'height'],
            td: ['colspan', 'rowspan'],
            th: ['colspan', 'rowspan', 'scope'],
        },
        allowedSchemes: ['http', 'https', 'mailto', 'tel'],
        allowProtocolRelative: false,
    });
}
