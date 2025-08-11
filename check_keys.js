const fs = require('fs');

try {
  const data = JSON.parse(fs.readFileSync('src/data/traducciones.json', 'utf8'));
  console.log('Key counts:');
  Object.keys(data).forEach(lang => {
    console.log(`${lang}: ${Object.keys(data[lang]).length} keys`);
  });
} catch (error) {
  console.error('Error reading file:', error.message);
}
