require('dotenv').config();

const path = require('path');
const { scrapeVideos } = require('./scraper');
const { downloadAll } = require('./downloader');
const {
    parseUrlList,
    ensureDir,
    getSelectorConfigForUrl,
} = require('./utils');
const selectorsConfig = require('../config/selectors');

async function main() {
    const targetUrls = parseUrlList(process.env.TARGET_URLS);

    if (targetUrls.length === 0) {
        throw new Error('TARGET_URLS is empty. Provide at least one URL to scrape.');
    }

    const outputDir = process.env.OUTPUT_DIR
        ? path.resolve(process.cwd(), process.env.OUTPUT_DIR)
        : path.resolve(__dirname, '..', 'downloads');

    await ensureDir(outputDir);

    for (const url of targetUrls) {
        console.log(`\n🔍 Processing ${url}`);

        try {
            const selectorOptions = getSelectorConfigForUrl(url, selectorsConfig);
            const videoUrls = await scrapeVideos(url, selectorOptions);

            if (videoUrls.length === 0) {
                console.warn(`No videos found at ${url}`);
                continue;
            }

            console.log(`Found ${videoUrls.length} video(s). Starting downloads...`);
            const { successes, failures } = await downloadAll(videoUrls, outputDir);

            successes.forEach(({ url: videoUrl, filePath }) =>
                console.log(`✅ Downloaded ${videoUrl} -> ${filePath}`)
            );

            failures.forEach(({ url: failedUrl, error }) =>
                console.error(`❌ Failed ${failedUrl}: ${error.message}`)
            );
        } catch (error) {
            console.error(`Failed to process ${url}: ${error.message}`);
            console.error(error);
        }
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});

