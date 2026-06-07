const fs = require('fs');
const indexHtml = fs.readFileSync('index.html', 'utf8');

// Find switchPage function
const switchPageFunc = indexHtml.match(/function switchPage[\s\S]*?<\/script>/);
console.log("--- switchPage full body ---");
if (switchPageFunc) {
    console.log(switchPageFunc[0].slice(0, 1000));
} else {
    console.log("Not found");
}

// Find navbar links
console.log("\n--- Navbar links ---");
const navMatches = indexHtml.match(/<a[^>]*class="[^"]*nav-link[^"]*"[\s\S]*?<\/a>/gi);
if (navMatches) {
    navMatches.forEach(m => console.log(m.trim()));
} else {
    console.log("No nav-links found");
}
