try {
  if (typeof process.loadEnvFile === 'function') process.loadEnvFile();
} catch (e) {}

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fof_crm';

app.use(express.json());
app.use(express.static(__dirname));

// MongoDB Member Schema
const activitySchema = new mongoose.Schema({
  date: String,
  space: String,
  type: { type: String },
  title: String
});

const memberSchema = new mongoose.Schema({
  memberId: { type: Number, required: true, unique: true },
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

let isMongoConnected = false;

// Initial 16 Fictional Members Dataset
const initialMembers = [
  {
    memberId: 1,
    name: "Harshit Dusad",
    role: "VP Finance & Accounting",
    company: "EduCorp India",
    email: "harshit.dusad@educorp.in",
    joinedDate: "2026-08-15",
    lastActiveDate: "2026-08-17",
    totalActivities: 1,
    state: "Newly joined",
    primarySpace: "Say Hello",
    assignedOwner: "Community Manager (Kash)",
    nextAction: "Send welcome message & suggest Tools & Systems space",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-17", space: "Say Hello", type: "Member Introduction", title: "Introduced background in controllership & reporting" }
    ]
  },
  {
    memberId: 2,
    name: "Emily Carter",
    role: "Chief Financial Officer",
    company: "Global Retail Inc",
    email: "emily.carter@globalretail.com",
    joinedDate: "2026-06-10",
    lastActiveDate: "2026-08-19",
    totalActivities: 9,
    state: "Highly active",
    primarySpace: "Ask Finance Peers",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Invite for 'Faces of Finance' interview series",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-19", space: "Ask Finance Peers", type: "Q&A Contribution", title: "Responded to Monday morning treasury routine discussion" },
      { date: "2026-08-15", space: "Finance Workflows", type: "Post", title: "Shared 3-way matching invoice approval checklist" },
      { date: "2026-08-10", space: "Interviews & Stories", type: "Interview Feature", title: "Participated in Faces of Finance spotlight" }
    ]
  },
  {
    memberId: 3,
    name: "Mathew Reynolds",
    role: "Director of FP&A",
    company: "TechScale Solutions",
    email: "mathew.r@techscale.io",
    joinedDate: "2026-05-20",
    lastActiveDate: "2026-08-18",
    totalActivities: 7,
    state: "Highly active",
    primarySpace: "Tools & Systems",
    assignedOwner: "Community Manager (Kash)",
    nextAction: "Pin recent thread on BI dashboard automation",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-18", space: "Tools & Systems", type: "Post", title: "Shared teardown of CRM stage probability validation" },
      { date: "2026-08-12", space: "Finance Workflows", type: "Discussion", title: "Commented on collaborative FP&A forecasting models" }
    ]
  },
  {
    memberId: 4,
    name: "Kash G",
    role: "VP Finance",
    company: "Enterprise Systems",
    email: "kash.g@enterprisesys.com",
    joinedDate: "2026-04-01",
    lastActiveDate: "2026-08-19",
    totalActivities: 14,
    state: "Highly active",
    primarySpace: "Finance Workflows",
    assignedOwner: "Self (Admin)",
    nextAction: "Moderate upcoming Q&A thread",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-19", space: "Ask Finance Peers", type: "Admin Post", title: "Pinned guidance on nominal account discrepancy resolution" }
    ]
  },
  {
    memberId: 5,
    name: "Muthu SE",
    role: "VP Finance",
    company: "Karadi Path Education Company",
    email: "muthu.se@karadipath.com",
    joinedDate: "2026-08-14",
    lastActiveDate: "2026-08-16",
    totalActivities: 2,
    state: "Newly joined",
    primarySpace: "Tools & Systems",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Introduce to Mathew Reynolds (FP&A & AI tools)",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-16", space: "Tools & Systems", type: "Comment", title: "Shared insight on AI tools for MIS variance reporting" },
      { date: "2026-08-14", space: "Say Hello", type: "Introduction", title: "Joined community and introduced 20+ yrs finance journey" }
    ]
  },
  {
    memberId: 6,
    name: "Raghuram Krishnan",
    role: "CFO & Senior Director Finance",
    company: "Adobe Global FP&A COE",
    email: "raghuram.k@adobe.com",
    joinedDate: "2026-07-01",
    lastActiveDate: "2026-08-15",
    totalActivities: 4,
    state: "Active",
    primarySpace: "Finance Workflows",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Suggest posting case study on FP&A scaling",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-15", space: "Finance Workflows", type: "Post", title: "Discussed upskilling finance teams for POC tool adoption" }
    ]
  },
  {
    memberId: 7,
    name: "Priya Sharma",
    role: "Head of Accounting",
    company: "Logistics Hub India",
    email: "priya.s@logisticshub.in",
    joinedDate: "2026-08-12",
    lastActiveDate: "2026-08-14",
    totalActivities: 1,
    state: "Newly joined",
    primarySpace: "Say Hello",
    assignedOwner: "Community Manager",
    nextAction: "Send welcome guide to Accounts Payable topics",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-14", space: "Say Hello", type: "Introduction", title: "Introduced background in logistics controllership" }
    ]
  },
  {
    memberId: 8,
    name: "Ananya Roy",
    role: "Financial Controller",
    company: "Apex Media",
    email: "ananya.roy@apexmedia.com",
    joinedDate: "2026-07-15",
    lastActiveDate: "2026-08-13",
    totalActivities: 3,
    state: "Active",
    primarySpace: "Finance Workflows",
    assignedOwner: "Community Manager",
    nextAction: "Tag in upcoming Month-End Close peer discussion",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-13", space: "Finance Workflows", type: "Comment", title: "Shared PO-after-invoice workflow challenge" }
    ]
  },
  {
    memberId: 9,
    name: "Vikram Malhotra",
    role: "Director of Treasury",
    company: "Sun Energy Group",
    email: "vikram.m@sunenergy.com",
    joinedDate: "2026-07-10",
    lastActiveDate: "2026-08-11",
    totalActivities: 4,
    state: "Active",
    primarySpace: "Ask Finance Peers",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Follow up on cash management benchmark query",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-11", space: "Ask Finance Peers", type: "Question", title: "Asked about foreign exchange hedging best practices" }
    ]
  },
  {
    memberId: 10,
    name: "Rajesh Kumar",
    role: "Finance Manager",
    company: "BioHealth India",
    email: "rajesh.k@biohealth.in",
    joinedDate: "2026-06-01",
    lastActiveDate: "2026-07-28",
    totalActivities: 2,
    state: "At risk",
    primarySpace: "Tools & Systems",
    assignedOwner: "Community Manager",
    nextAction: "Send targeted activation message regarding expense automation",
    commercialSignal: true,
    commercialNotes: "Asked in private note if Volopay supports corporate card auto-reconciliation. (FLAGGED FOR HUMAN REVIEW - SEPARATE FROM COMMUNITY SCORE)",
    activities: [
      { date: "2026-07-28", space: "Tools & Systems", type: "Comment", title: "Asked peer opinion on expense management software options" }
    ]
  },
  {
    memberId: 11,
    name: "Meera Nair",
    role: "Senior FP&A Manager",
    company: "FinCloud Global",
    email: "meera.nair@fincloud.io",
    joinedDate: "2026-06-15",
    lastActiveDate: "2026-07-24",
    totalActivities: 3,
    state: "At risk",
    primarySpace: "Finance Workflows",
    assignedOwner: "Community Manager",
    nextAction: "Share recent collaborative forecasting thread link",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-07-24", space: "Finance Workflows", type: "Comment", title: "Participated in rolling forecast discussion" }
    ]
  },
  {
    memberId: 12,
    name: "Kapil Ahuja",
    role: "Chief Financial Officer",
    company: "OmniActive Health Technologies",
    email: "kapil.ahuja@omniactives.com",
    joinedDate: "2026-06-20",
    lastActiveDate: "2026-07-20",
    totalActivities: 2,
    state: "At risk",
    primarySpace: "Tools & Systems",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Re-engage with IT transformation resource guide",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-07-20", space: "Tools & Systems", type: "Comment", title: "Discussed shared services ERP integration" }
    ]
  },
  {
    memberId: 13,
    name: "Amit Shah",
    role: "VP Finance",
    company: "Summit Group",
    email: "amit.shah@summitgroup.com",
    joinedDate: "2026-05-10",
    lastActiveDate: "2026-07-02",
    totalActivities: 1,
    state: "Dormant",
    primarySpace: "Say Hello",
    assignedOwner: "Community Manager",
    nextAction: "Send quarterly community digest & top discussions",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-07-02", space: "Say Hello", type: "Introduction", title: "Joined community" }
    ]
  },
  {
    memberId: 14,
    name: "Sneha Kapoor",
    role: "Head of Tax & Compliance",
    company: "Zenith Retail",
    email: "sneha.k@zenithretail.in",
    joinedDate: "2026-05-05",
    lastActiveDate: "2026-06-25",
    totalActivities: 2,
    state: "Dormant",
    primarySpace: "Ask Finance Peers",
    assignedOwner: "Community Manager",
    nextAction: "Send re-activation message with recent GST audit thread",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-06-25", space: "Ask Finance Peers", type: "Comment", title: "Answered query on tax audit preparation" }
    ]
  },
  {
    memberId: 15,
    name: "Vinit Jindal",
    role: "Cluster CFO South Asia",
    company: "Bayer CropScience",
    email: "vinit.jindal@bayer.com",
    joinedDate: "2026-07-12",
    lastActiveDate: "2026-08-14",
    totalActivities: 4,
    state: "Active",
    primarySpace: "Finance Workflows",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Invite to contribute multinational cost control article",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-14", space: "Finance Workflows", type: "Post", title: "Shared cross-country governance framework" }
    ]
  },
  {
    memberId: 16,
    name: "Aakarshan Mookim",
    role: "India Finance Director",
    company: "Macmillan Education India",
    email: "a.mookim@macmillaneducation.com",
    joinedDate: "2026-07-18",
    lastActiveDate: "2026-08-12",
    totalActivities: 3,
    state: "Active",
    primarySpace: "Career & Compensation",
    assignedOwner: "Community Manager",
    nextAction: "Tag in career progression discussion",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-12", space: "Career & Compensation", type: "Comment", title: "Commented on framing process improvements on CV" }
    ]
  }
];

let inMemoryMembers = JSON.parse(JSON.stringify(initialMembers));

// Connect to MongoDB
mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 })
  .then(async () => {
    isMongoConnected = true;
    console.log(`[MongoDB] Connected successfully to ${MONGODB_URI}`);
    const count = await Member.countDocuments();
    if (count === 0) {
      await Member.insertMany(initialMembers);
      console.log(`[MongoDB] Seeded ${initialMembers.length} initial members into database collection.`);
    }
  })
  .catch((err) => {
    isMongoConnected = false;
    console.log(`[MongoDB] Connection notice: Operating with REST API and in-memory fallback (${err.message})`);
  });

// REST API Endpoints
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    database: isMongoConnected ? 'MongoDB Connected' : 'In-Memory / Local Storage Fallback',
    mongoUri: MONGODB_URI
  });
});

app.get('/api/members', async (req, res) => {
  if (isMongoConnected) {
    try {
      const docs = await Member.find({}).sort({ memberId: 1 });
      return res.json(docs);
    } catch (e) {
      return res.json(inMemoryMembers);
    }
  }
  res.json(inMemoryMembers);
});

app.post('/api/members', async (req, res) => {
  const newMemberData = req.body;
  if (!newMemberData.memberId) {
    newMemberData.memberId = (isMongoConnected ? await Member.countDocuments() + 1 : inMemoryMembers.length + 1);
  }

  if (isMongoConnected) {
    try {
      const created = await Member.create(newMemberData);
      return res.status(201).json(created);
    } catch (e) {
      inMemoryMembers.unshift(newMemberData);
      return res.status(201).json(newMemberData);
    }
  }

  inMemoryMembers.unshift(newMemberData);
  res.status(201).json(newMemberData);
});

app.put('/api/members/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const updatedData = req.body;

  if (isMongoConnected) {
    try {
      const updatedDoc = await Member.findOneAndUpdate({ memberId: id }, updatedData, { new: true });
      return res.json(updatedDoc);
    } catch (e) {
      // fallback
    }
  }

  const idx = inMemoryMembers.findIndex(m => m.memberId === id || m.id === id);
  if (idx !== -1) {
    inMemoryMembers[idx] = { ...inMemoryMembers[idx], ...updatedData };
    return res.json(inMemoryMembers[idx]);
  }
  res.status(404).json({ error: 'Member not found' });
});

app.post('/api/members/:id/activity', async (req, res) => {
  const id = parseInt(req.params.id);
  const { space, type, title } = req.body;
  const today = new Date().toISOString().split('T')[0];

  const newActivity = { date: today, space, type, title };

  if (isMongoConnected) {
    try {
      const doc = await Member.findOne({ memberId: id });
      if (doc) {
        doc.activities.unshift(newActivity);
        doc.lastActiveDate = today;
        doc.totalActivities += 1;

        // Recalculate State
        const daysDiff = (new Date() - new Date(doc.lastActiveDate)) / (1000 * 60 * 60 * 24);
        if (doc.totalActivities >= 5 || (daysDiff <= 7 && doc.totalActivities >= 3)) {
          doc.state = "Highly active";
        } else if (daysDiff <= 14 && doc.totalActivities >= 2) {
          doc.state = "Active";
        } else if (daysDiff > 30) {
          doc.state = "Dormant";
        } else if (daysDiff > 14) {
          doc.state = "At risk";
        }

        await doc.save();
        return res.json(doc);
      }
    } catch (e) {
      // fallback
    }
  }

  const m = inMemoryMembers.find(x => x.memberId === id || x.id === id);
  if (m) {
    m.activities.unshift(newActivity);
    m.lastActiveDate = today;
    m.totalActivities += 1;
    return res.json(m);
  }

  res.status(404).json({ error: 'Member not found' });
});

// Fallback index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` Friends of Finance CRM Dashboard (MongoDB Backend)`);
  console.log(` Access URL: http://localhost:${PORT}`);
  console.log(` MongoDB URI: ${MONGODB_URI}`);
  console.log(`====================================================`);
});
