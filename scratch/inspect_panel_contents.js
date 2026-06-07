const fs = require('fs');
const indexHtml = fs.readFileSync('index.html', 'utf8');

const panelIds = ['page-planner', 'page-syllabus', 'page-daily', 'page-bullet', 'page-formulas', 'page-pyq', 'page-study', 'page-quiz'];

panelIds.forEach(id => {
    const startIndex = indexHtml.indexOf(`id="${id}"`);
    if (startIndex === -1) {
        console.log(`Panel ${id} NOT FOUND`);
        return;
    }
    
    // Find the end of this div (approximate or just grab next 500 chars)
    const preview = indexHtml.slice(startIndex, startIndex + 600);
    console.log(`\n=================== PANEL: ${id} ===================`);
    console.log(preview);
});
