const fs = require('fs');
let html = fs.readFileSync('c:/Working_Projects/Active-Projects/Gaddzy/gad/index.html', 'utf8');
html = html.replace(/<button class="back-btn" onclick="goBack\(\)">?<\/button>/g, '<button class="back-btn" onclick="goBack()"><i class="fa-solid fa-arrow-left"></i></button>');
html = html.replace(/<button class="back-btn" onclick="goTo\('screen-home'\)">?<\/button>/g, '<button class="back-btn" onclick="goTo(\'screen-home\')"><i class="fa-solid fa-xmark"></i></button>');
fs.writeFileSync('c:/Working_Projects/Active-Projects/Gaddzy/gad/index.html', html);
