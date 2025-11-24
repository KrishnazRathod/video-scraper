const puppeteer = require('puppeteer');

async function scrapeVideos(url, options = {}) {
    const {
        videoSelector = 'video',
        sourceAttr = 'src',
        waitForSelector = null,
        waitFor = 0,
        headless = process.env.HEADLESS !== 'false',
        executablePath = process.env.PUPPETEER_EXEC_PATH,
    } = options;

    if (!videoSelector) {
        throw new Error('A video selector is required to scrape video elements.');
    }

    const launchOptions = { headless };
    if (executablePath) {
        launchOptions.executablePath = executablePath;
    }

    const browser = await puppeteer.launch(launchOptions);
    const page = await browser.newPage();
    const results = [];

    try {
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

        if (waitForSelector) {
            await page.waitForSelector(waitForSelector, { timeout: 20000 });
        }

        if (waitFor > 0) {
            await new Promise((resolve) => setTimeout(resolve, waitFor));
        }

        const urls = await page.$$eval(
            videoSelector,
            (elements, attr) => {
                const collected = [];

                for (const element of elements) {
                    const directSrc = element.getAttribute(attr);
                    if (directSrc) {
                        collected.push(directSrc);
                    }

                    const sources = Array.from(element.querySelectorAll('source'));
                    for (const source of sources) {
                        const sourceSrc = source.getAttribute(attr);
                        if (sourceSrc) {
                            collected.push(sourceSrc);
                        }
                    }
                }

                return collected;
            },
            sourceAttr
        );

        results.push(
            ...urls
                .map((value) => value?.trim())
                .filter((value) => Boolean(value))
        );
    } finally {
        await browser.close();
    }

    return Array.from(new Set(results));
}

module.exports = {
    scrapeVideos,
};

