const defaults = {
    mode: 'test',
    debugLevel: 'error',
    logFolder: 'root'
};

const userSetting = {
    mode: 'production',
    debugLevel: 'trace'
};

const result1 = { ...defaults, ...userSetting };
console.log("Spread:", result1);

const result2 = Object.assign({}, defaults, userSetting);
console.log("Object.assign:", result2);

function mergeObjects(a, b) {
    const result = {};

    for (let key in a) {
        result[key] = a[key];
    }

    for (let key in b) {
        result[key] = b[key];
    }

    return result;
}

const result3 = mergeObjects(defaults, userSetting);
console.log("Manual merge:", result3);

module.exports = { defaults, userSetting };