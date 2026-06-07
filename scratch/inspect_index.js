const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const appPy = fs.readFileSync('app.py', 'utf8');

console.log("INDEX.HTML SIZE:", indexHtml.length);
console.log("APP.PY SIZE:", appPy.length);

// Check if HRM default elective is set
console.log("\n--- default elective / select in index.html ---");
const selectMatches = indexHtml.match(/<select[^>]*elective[^>]*>[\s\S]*?<\/select>/gi);
if (selectMatches) {
    selectMatches.forEach(m => console.log(m));
} else {
    console.log("No elective select matches found");
}

// Let's search for "HRM" in index.html to see where default is handled in script
const scriptMatches = indexHtml.match(/elective[\s\S]{0,100}=\s*['"][^'"]*HRM[^'"]*['"]/gi);
console.log("HRM script assignments in index.html:", scriptMatches);

// Check views
const views = ['dailyCheckView', 'keyPointsView', 'formulasView', 'mockEngineView', 'pyq', 'syllabus', 'studyHub'];
console.log("\n--- View checks in index.html ---");
views.forEach(v => {
    console.log(`Contains id="${v}":`, indexHtml.includes(`id="${v}"`) || indexHtml.includes(`id='${v}'`));
});

// Check if EduTap and Adda247 are referenced
console.log("\n--- Reference checks ---");
console.log("Contains edutap.in/complete-course:", indexHtml.includes("edutap.in/complete-course"));
console.log("Contains adda247.com/caiib-exam-kit:", indexHtml.includes("adda247.com/caiib-exam-kit"));

// Check page count / names in app.py
console.log("\n--- app.py Menu / Radio checks ---");
const radioMatch = appPy.match(/st\.sidebar\.radio\([\s\S]*?\)/g);
if (radioMatch) {
    console.log(radioMatch[0]);
} else {
    console.log("No st.sidebar.radio found");
}

console.log("\n--- studyHubData keys in index.html ---");
const startMarker = 'const studyHubData = {';
const startIndex = indexHtml.indexOf(startMarker);
if (startIndex !== -1) {
    const nextClose = indexHtml.indexOf('let studyHubSelections = {};', startIndex);
    if (nextClose !== -1) {
        const slice = indexHtml.slice(startIndex, nextClose);
        const keys = [...slice.matchAll(/"([A-Z_]+)"\s*:/g)].map(m => m[1]);
        console.log("Keys in studyHubData:", Array.from(new Set(keys)));
    }
}
