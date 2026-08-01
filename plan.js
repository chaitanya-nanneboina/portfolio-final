const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const regex = /<div class="project-card reveal" data-section="project-detail">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g;

// This regex might be tricky. Let's do string replacement directly for safety.
// I will write a script to replace each block accurately.
