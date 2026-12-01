export function githubRepoFromRawUrl(url) {
    const match = String(url).match(/^https?:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//i);
    if (!match) return null;
    return `https://github.com/${match[1]}/${match[2]}`;
}

export function convertTitleToSlug(title) {
    return title
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-')
        .replace(/^-+|-+$/g, '');
}