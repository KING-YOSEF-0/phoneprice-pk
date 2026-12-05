const fs = require('fs');
const phones = JSON.parse(fs.readFileSync('data/phones.json', 'utf8'));

for (const p of phones) {
  p.imageUrl = '/images/phone-placeholder.svg';
}

fs.writeFileSync('data/phones.json', JSON.stringify(phones, null, 2));
console.log('Replaced all image URLs with local placeholder for', phones.length, 'phones');