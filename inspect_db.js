try {
  if (typeof process.loadEnvFile === 'function') process.loadEnvFile();
} catch (e) {}

const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fof_crm';

const activitySchema = new mongoose.Schema({
  date: String,
  space: String,
  type: { type: String },
  title: String
});

const memberSchema = new mongoose.Schema({
  memberId: Number,
  name: String,
  role: String,
  company: String,
  email: String,
  joinedDate: String,
  lastActiveDate: String,
  totalActivities: Number,
  state: String,
  primarySpace: String,
  assignedOwner: String,
  nextAction: String,
  commercialSignal: Boolean,
  commercialNotes: String,
  activities: [activitySchema]
});

const Member = mongoose.model('Member', memberSchema);

async function inspectDatabase() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
    console.log(`\n====================================================`);
    console.log(` Connected to MongoDB: ${MONGODB_URI}`);
    console.log(` Database Name: fof_crm | Collection: members`);
    console.log(`====================================================\n`);

    const members = await Member.find({}).sort({ memberId: 1 });
    console.log(`Total Stored Member Documents: ${members.length}\n`);

    members.forEach((m, idx) => {
      console.log(`[${idx + 1}] ID: ${m.memberId} | Name: ${m.name} | State: ${m.state}`);
      console.log(`    Role & Company: ${m.role} (${m.company})`);
      console.log(`    Primary Space: ${m.primarySpace} | Owner: ${m.assignedOwner}`);
      console.log(`    Next Action: ${m.nextAction || 'None'}`);
      console.log(`    Total Activities: ${m.activities ? m.activities.length : 0}`);
      console.log(`    Commercial Signal Flagged: ${m.commercialSignal ? 'YES' : 'NO'}`);
      console.log(`----------------------------------------------------`);
    });

    mongoose.disconnect();
  } catch (err) {
    console.log(`[Database Notice]: Could not connect to local MongoDB daemon (${err.message}).`);
    console.log(`Tip: Make sure MongoDB service is started, or check API endpoint http://localhost:3000/api/members`);
    process.exit(0);
  }
}

inspectDatabase();
