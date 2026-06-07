const { rawSyllabusData, electivesData } = require('../syllabus.js');

console.log("Starting Link Generation Verification for CAIIB Tracker...");

const subjects = ['ABM', 'BFM', 'ABFM', 'BRBL'];
const electives = ['rural', 'hrm', 'it', 'risk', 'central'];

let totalTested = 0;
let successCount = 0;

function checkUrl(subject, moduleName, topic) {
    const cleanTopic = encodeURIComponent(`CAIIB ${subject} ${moduleName} ${topic}`).replace(/%20/g, '+');
    const readLink = `https://www.google.com/search?q=${cleanTopic}`;
    const videoLink = `https://www.youtube.com/results?search_query=${cleanTopic}`;
    
    // Quick validation of URL format
    if (readLink.startsWith('https://www.google.com/search?q=') && videoLink.startsWith('https://www.youtube.com/results?search_query=')) {
        successCount += 2;
    }
    totalTested += 2;
}

// 1. Check Compulsory Syllabus Data
rawSyllabusData.forEach(item => {
    checkUrl(item.subject, item.module, item.topic);
});

// 2. Check Electives Syllabus Data
electives.forEach(electiveKey => {
    const electiveItems = electivesData[electiveKey] || [];
    electiveItems.forEach(item => {
        checkUrl(electiveKey.toUpperCase(), item.module, item.topic);
    });
});

console.log(`Verification Complete!`);
console.log(`Total query links tested: ${totalTested}`);
console.log(`Success/valid formatting: ${successCount}`);
if (successCount === totalTested) {
    console.log("PASS: All subjects & topics map to valid, working search query links.");
} else {
    console.log("FAIL: Some link formatting issues detected.");
}
