const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

const scriptStart = content.lastIndexOf('<script>');
const scriptEnd = content.lastIndexOf('</script>');

if (scriptStart !== -1 && scriptEnd !== -1) {
    // Extract the JS content
    const jsContent = content.substring(scriptStart + 8, scriptEnd).trim();
    fs.writeFileSync('script.js', jsContent);
    console.log('Successfully wrote script.js');

    // Replace the inline script block with an external link
    content = content.substring(0, scriptStart) + '<script defer src="script.js"></script>\n' + content.substring(scriptEnd + 9);
} else {
    console.log('Could not find script tags');
}

// Fix the typo at the end of the file
content = content.replace('</html>6', '</html>');

fs.writeFileSync('index.html', content);
console.log('Successfully updated index.html');
