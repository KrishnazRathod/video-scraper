module.exports = {
    default: {
        videoSelector: 'video',
        sourceAttr: 'src',
        waitForSelector: null,
        waitFor: parseInt(process.env.PAGE_WAIT_MS ?? '0', 10) || 0,
    },

    'www.pexels.com': {
        videoSelector: 'a.DownloadButton_downloadButton__0aNOo[href*="/download/video/"]',
        sourceAttr: 'href',
        waitForSelector: 'a.DownloadButton_downloadButton__0aNOo[href*="/download/video/"]',
        waitFor: 2500,
    },

    'pexels.com': {
        videoSelector: 'a.DownloadButton_downloadButton__0aNOo[href*="/download/video/"]',
        sourceAttr: 'href',
        waitForSelector: 'a.DownloadButton_downloadButton__0aNOo[href*="/download/video/"]',
        waitFor: 2500,
    },

};

