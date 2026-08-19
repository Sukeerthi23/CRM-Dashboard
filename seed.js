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
      { date: "2026-08-19", space: "Finance Workflows", type: "Post", title: "Created thread on optimizing working capital cycles" }
    ]
  },
  {
    memberId: 5,
    name: "Sarah Jenkins",
    role: "Head of Treasury",
    company: "Apex Logistics",
    email: "sarah.j@apexlogistics.com",
    joinedDate: "2026-08-01",
    lastActiveDate: "2026-08-16",
    totalActivities: 3,
    state: "Active",
    primarySpace: "Ask Finance Peers",
    assignedOwner: "Community Manager (Kash)",
    nextAction: "Share liquidity forecasting template",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-16", space: "Ask Finance Peers", type: "Q&A Contribution", title: "Shared insights on FX hedging for middle-market firms" }
    ]
  },
  {
    memberId: 6,
    name: "David Chen",
    role: "Finance Controller",
    company: "Innovate Health",
    email: "d.chen@innovatehealth.org",
    joinedDate: "2026-07-05",
    lastActiveDate: "2026-08-02",
    totalActivities: 2,
    state: "At risk",
    primarySpace: "Tools & Systems",
    assignedOwner: "Community Manager",
    nextAction: "Reach out via DM to check engagement",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-02", space: "Tools & Systems", type: "Comment", title: "Asked about NetSuite automation scripts" }
    ]
  },
  {
    memberId: 7,
    name: "Priya Sharma",
    role: "Group CFO",
    company: "Omni Group India",
    email: "priya.sharma@omni.in",
    joinedDate: "2026-06-15",
    lastActiveDate: "2026-08-19",
    totalActivities: 11,
    state: "Highly active",
    primarySpace: "Ask Finance Peers",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Schedule enterprise partnership call",
    commercialSignal: true,
    commercialNotes: "Inquired about enterprise cohort pricing & custom workflow advisory",
    activities: [
      { date: "2026-08-19", space: "Ask Finance Peers", type: "Discussion", title: "Initiated discussion on CFO compensation structures for 2026" }
    ]
  },
  {
    memberId: 8,
    name: "Marcus Vance",
    role: "Senior Director Finance",
    company: "Vance Global",
    email: "m.vance@vanceglobal.com",
    joinedDate: "2026-05-10",
    lastActiveDate: "2026-07-01",
    totalActivities: 1,
    state: "Dormant",
    primarySpace: "Career & Compensation",
    assignedOwner: "Community Manager",
    nextAction: "Send monthly digest newsletter spotlighting executive compensation",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-07-01", space: "Career & Compensation", type: "Member Introduction", title: "Joined community and introduced background" }
    ]
  },
  {
    memberId: 9,
    name: "Anita Roy",
    role: "FP&A Manager",
    company: "FinTech Pulse",
    email: "anita.roy@fintechpulse.io",
    joinedDate: "2026-08-12",
    lastActiveDate: "2026-08-18",
    totalActivities: 4,
    state: "Newly joined",
    primarySpace: "Finance Workflows",
    assignedOwner: "Community Manager (Kash)",
    nextAction: "Invite to next FP&A virtual round table",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-18", space: "Finance Workflows", type: "Post", title: "Posted question on zero-based budgeting templates" }
    ]
  },
  {
    memberId: 10,
    name: "Rohan Gupta",
    role: "VP Finance & Operations",
    company: "Zeno Mobility",
    email: "rohan.g@zenomobility.com",
    joinedDate: "2026-07-20",
    lastActiveDate: "2026-08-15",
    totalActivities: 5,
    state: "Active",
    primarySpace: "Tools & Systems",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Share ERP comparison guide",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-15", space: "Tools & Systems", type: "Comment", title: "Reviewed ERP migration checklist" }
    ]
  },
  {
    memberId: 11,
    name: "Vikram Malhotra",
    role: "CFO",
    company: "Starlight Media",
    email: "vikram.m@starlightmedia.com",
    joinedDate: "2026-06-01",
    lastActiveDate: "2026-08-17",
    totalActivities: 8,
    state: "Highly active",
    primarySpace: "Ask Finance Peers",
    assignedOwner: "Growth Squad Lead",
    nextAction: "Explore speaker role for FoF Summit",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-17", space: "Ask Finance Peers", type: "Q&A Contribution", title: "Answered query on revenue recognition under ASC 606" }
    ]
  },
  {
    memberId: 12,
    name: "Deepak Verma",
    role: "Head of Financial Operations",
    company: "NextGen Software",
    email: "deepak.v@nextgen.io",
    joinedDate: "2026-08-14",
    lastActiveDate: "2026-08-18",
    totalActivities: 2,
    state: "Newly joined",
    primarySpace: "Say Hello",
    assignedOwner: "Community Manager (Kash)",
    nextAction: "Send welcome kit & community handbook link",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-18", space: "Say Hello", type: "Member Introduction", title: "Introduced team and billing stack setup" }
    ]
  },
  {
    memberId: 13,
    name: "Tanya Kapoor",
    role: "Director of Strategic Finance",
    company: "CloudScale Inc",
    email: "tanya.k@cloudscale.com",
    joinedDate: "2026-07-01",
    lastActiveDate: "2026-08-03",
    totalActivities: 3,
    state: "At risk",
    primarySpace: "Finance Workflows",
    assignedOwner: "Community Manager",
    nextAction: "Tag in recent SaaS metrics benchmark discussion",
    commercialSignal: false,
    commercialNotes: "",
    activities: [
      { date: "2026-08-03", space: "Finance Workflows", type: "Discussion", title: "Participated in rule-of-40 benchmarking thread" }
    ]
  },
  {
    memberId: 14,
    name: "Sneha Kulkarni",
    role: "Finance Manager",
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

async function seedDatabase() {
  try {
    console.log(`Connecting to database at ${MONGODB_URI}...`);
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`[MongoDB] Connected successfully.`);

    // Clear & re-seed
    await Member.deleteMany({});
    console.log(`[MongoDB] Cleared existing member collection.`);

    await Member.insertMany(initialMembers);
    console.log(`====================================================`);
    console.log(` [SUCCESS] Seeded ${initialMembers.length} member records into database.`);
    console.log(`====================================================`);

    mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error(`[Error seeding database]: ${err.message}`);
    process.exit(1);
  }
}

seedDatabase();
