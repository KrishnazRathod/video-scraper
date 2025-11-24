const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream/promises');
const axios = require('axios');
const { ensureDir, inferFileNameFromUrl, resolveOutputPath } = require('./utils');

async function downloadVideo(videoUrl, outputDir, explicitName) {
    if (!videoUrl) {
        throw new Error('downloadVideo requires a video URL.');
    }

    const inferred = explicitName || inferFileNameFromUrl(videoUrl) || `video-${Date.now()}.mp4`;
    await ensureDir(outputDir);

    const destinationPath = resolveOutputPath(outputDir, inferred);

    const response = await axios({
        method: 'GET',
        url: videoUrl,
        responseType: 'stream',
        timeout: 120000,
        headers: {
            'User-Agent':
                process.env.SCRAPER_UA ||
                'Mozilla/5.0 (compatible; VideoScraper/1.0; +https://example.com/bot)',
        },
        maxRedirects: 5,
        validateStatus: (status) => status >= 200 && status < 400,
    });

    await pipeline(response.data, fs.createWriteStream(destinationPath));

    return destinationPath;
}

async function downloadAll(videoUrls, outputDir) {
    const successes = [];
    const failures = [];

    for (const url of videoUrls) {
        try {
            const filePath = await downloadVideo(url, outputDir);
            successes.push({ url, filePath });
        } catch (error) {
            failures.push({ url, error });
        }
    }

    return { successes, failures };
}

module.exports = {
    downloadVideo,
    downloadAll,
};

