const test = require('node:test');
const assert = require('node:assert/strict');
const { parseUrlList } = require('../src/utils');

test('parseUrlList trims and removes empty entries', () => {
    const result = parseUrlList(' https://a.com , ,https://b.com ');
    assert.deepEqual(result, ['https://a.com', 'https://b.com']);
});

test('parseUrlList handles falsy input', () => {
    assert.deepEqual(parseUrlList(''), []);
    assert.deepEqual(parseUrlList(null), []);
});

