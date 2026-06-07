const fs = require('fs');
const indexHtml = fs.readFileSync('index.html', 'utf8');

// Find all elements with class "page" or id ending with "view" or similar
const idMatches = indexHtml.match(/id="[^"]+"/gi);
console.log("IDs in index.html:", idMatches ? idMatches.filter(m => m.toLowerCase().includes('page') || m.toLowerCase().includes('view') || m.toLowerCase().includes('tab') || m.toLowerCase().includes('section')) : []);

// Look for switchPage function or equivalent function
const switchPageFunc = indexHtml.match(/function switchPage[\s\S]*?}/g);
console.log("\n--- switchPage definition ---");
console.log(switchPageFunc ? switchPageFunc[0] : "Not found");

// Check the sidebar or navigation links in index.html
console.log("\n--- Sidebar / Navigation markup ---");
const navMatch = indexHtml.match(/<nav[\s\S]*?<\/nav>/gi) || indexHtml.match(/<div class="[^"]*sidebar[^"]*"[\s\S]*?<\/div>/gi);
if (navMatch) {
    console.log(navMatch[0].slice(0, 1000));
} else {
    // Just find any lists of pages
    const matches = indexHtml.match(/<a[^>]*onclick="switchPage[^>]*>[\s\S]*?<\/a>/gi);
    console.log("switchPage link matches:", matches ? matches.slice(0, 10) : "None");
}
