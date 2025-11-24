const fs = require('fs');
const path = require('path');

function parseUrlList(value) {
    if (!value) {
        return [];
    }

    return value
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0);
}

async function ensureDir(dirPath) {
    await fs.promises.mkdir(dirPath, { recursive: true });
}

function sanitizeFilename(name) {
    if (!name) {
        return `video-${Date.now()}`;
    }

    return name.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_');
}

function inferFileNameFromUrl(urlString) {
    try {
        const url = new URL(urlString);
        const base = path.basename(url.pathname);
        return base && base !== '/' ? base : null;
    } catch (error) {
        return null;
    }
}

function resolveOutputPath(baseDir, filename) {
    const finalName = sanitizeFilename(filename);
    return path.resolve(baseDir, finalName);
}

function getSelectorConfigForUrl(urlString, selectorsConfig = {}) {
    try {
        const { hostname } = new URL(urlString);
        return selectorsConfig[hostname] || selectorsConfig.default || {};
    } catch (error) {
        return selectorsConfig.default || {};
    }
}

module.exports = {
    parseUrlList,
    ensureDir,
    sanitizeFilename,
    inferFileNameFromUrl,
    resolveOutputPath,
    getSelectorConfigForUrl,
};

