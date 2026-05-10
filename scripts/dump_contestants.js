// Dump contestants from MongoDB to a local contestants.json file
const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config();

const mongoUri = process.env.MONGO_URI;
const dbName = process.env.MONGO_DB_NAME || 'sasnaka_aurudu_2026';

if (!mongoUri) {
  console.error('MONGO_URI is not set in .env');
  process.exit(1);
}

async function run() {
  try {
    await mongoose.connect(mongoUri, { dbName });
    console.log('Connected to MongoDB');
    const contestantSchema = new mongoose.Schema({}, { strict: false });
    const Contestant = mongoose.model('ContestantDump', contestantSchema, 'contestants');
    const docs = await Contestant.find().sort({ createdAt: 1 }).lean();
    const out = docs.map(d => ({
      _id: d._id,
      category: d.category,
      name: d.name,
      district: d.district,
      age: d.age,
      photoDataUrl: d.photoDataUrl,
      starred: !!d.starred,
      scores: d.scores || {},
      total: typeof d.total === 'number' ? d.total : 0,
      createdAt: d.createdAt,
      updatedAt: d.updatedAt
    }));
    fs.writeFileSync('contestants.json', JSON.stringify(out, null, 2), 'utf8');
    console.log(`Wrote ${out.length} contestants to contestants.json`);
    process.exit(0);
  } catch (err) {
    console.error('Failed to dump contestants:', err);
    process.exit(1);
  }
}

run();
