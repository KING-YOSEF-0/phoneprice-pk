const fs = require('fs');
const phones = JSON.parse(fs.readFileSync('data/phones.json', 'utf8'));

// Replace placehold.co URLs with working placeholder service
for (const p of phones) {
  p.imageUrl = `https://via.placeholder.com/400x500/1e293b/ffffff?text=${encodeURIComponent(p.name)}`;
}

fs.writeFileSync('data/phones.json', JSON.stringify(phones, null, 2));
console.log('Fixed image URLs for', phones.length, 'phones');