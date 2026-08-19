// Initial Members dataset (Synchronized with MongoDB Backend REST API)
let members = [];
let currentFilter = 'all';
let selectedMemberId = null;

// Initialize & Fetch Members from MongoDB REST API
document.addEventListener('DOMContentLoaded', () => {
  fetchBackendStatus();
  fetchMembers();
  setupEventListeners();
});

// Check MongoDB Connection Status
async function fetchBackendStatus() {
  const badge = document.getElementById('db-status-badge');
  try {
    const res = await fetch('/api/status');
    const data = await res.json();
    console.log('[Backend Database Status]:', data.database);
    if (badge) {
      if (data.database && data.database.includes('MongoDB Connected')) {
        badge.innerText = '🟢 MongoDB Active';
        badge.style.background = 'rgba(16, 185, 129, 0.15)';
        badge.style.borderColor = 'rgba(16, 185, 129, 0.35)';
        badge.style.color = '#34d399';
      } else {
        badge.innerText = '🟡 Local Mode';
        badge.style.background = 'rgba(245, 158, 11, 0.15)';
        badge.style.borderColor = 'rgba(245, 158, 11, 0.35)';
        badge.style.color = '#fbbf24';
      }
    }
  } catch (err) {
    console.log('[Backend Status check error]:', err);
    if (badge) {
      badge.innerText = '🟡 Local Mode';
      badge.style.background = 'rgba(245, 158, 11, 0.15)';
      badge.style.borderColor = 'rgba(245, 158, 11, 0.35)';
      badge.style.color = '#fbbf24';
    }
  }
}

// Fetch All Members from MongoDB REST API
async function fetchMembers() {
  try {
    const res = await fetch('/api/members');
    members = await res.json();
    // Normalize IDs
    members.forEach(m => {
      if (!m.id && m.memberId) m.id = m.memberId;
    });
    renderMetrics();
    renderMembersTable();
  } catch (err) {
    console.error('Error fetching members from database:', err);
  }
}

// Render Metrics
function renderMetrics() {
  const total = members.length;
  const newlyJoined = members.filter(m => m.state === 'Newly joined').length;
  const highlyActive = members.filter(m => m.state === 'Highly active').length;
  const atRiskDormant = members.filter(m => m.state === 'At risk' || m.state === 'Dormant').length;
  const commercialCount = members.filter(m => m.commercialSignal).length;

  document.getElementById('metric-total').innerText = total;
  document.getElementById('metric-new').innerText = newlyJoined;
  document.getElementById('metric-high').innerText = highlyActive;
  document.getElementById('metric-atrisk').innerText = atRiskDormant;
  document.getElementById('metric-commercial').innerText = commercialCount;
}

// Render Members Table
function renderMembersTable() {
  const tbody = document.getElementById('members-tbody');
  const searchVal = document.getElementById('search-input').value.toLowerCase();
  const spaceFilterVal = document.getElementById('space-filter').value;

  let filtered = members.filter(m => {
    if (currentFilter === 'newly-joined' && m.state !== 'Newly joined') return false;
    if (currentFilter === 'highly-active' && m.state !== 'Highly active') return false;
    if (currentFilter === 'at-risk' && (m.state !== 'At risk' && m.state !== 'Dormant')) return false;
    if (currentFilter === 'follow-up' && !m.nextAction) return false;

    if (searchVal) {
      const matchName = m.name.toLowerCase().includes(searchVal);
      const matchCompany = m.company.toLowerCase().includes(searchVal);
      const matchRole = m.role.toLowerCase().includes(searchVal);
      if (!matchName && !matchCompany && !matchRole) return false;
    }

    if (spaceFilterVal !== 'all' && m.primarySpace !== spaceFilterVal) return false;

    return true;
  });

  tbody.innerHTML = '';

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 2rem; color: var(--text-muted);">No members match the selected view.</td></tr>`;
    return;
  }

  filtered.forEach(m => {
    const tr = document.createElement('tr');
    let stateClass = '';
    if (m.state === 'Newly joined') stateClass = 'newly-joined';
    else if (m.state === 'Active') stateClass = 'active';
    else if (m.state === 'Highly active') stateClass = 'highly-active';
    else if (m.state === 'At risk') stateClass = 'at-risk';
    else if (m.state === 'Dormant') stateClass = 'dormant';

    const commTag = m.commercialSignal ? `<br><span class="badge-commercial">Commercial Signal</span>` : '';
    const memberIdVal = m.id || m.memberId;

    tr.innerHTML = `
      <td>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <div class="avatar">${getInitials(m.name)}</div>
          <div>
            <span class="member-name">${m.name}</span><br>
            <span class="member-role">${m.role} • ${m.company}</span>
            ${commTag}
          </div>
        </div>
      </td>
      <td><span class="badge-state ${stateClass}">${m.state}</span></td>
      <td><span class="badge-space">${m.primarySpace}</span></td>
      <td style="font-weight: 600;">${m.lastActiveDate}</td>
      <td style="font-size: 0.8rem;">${m.assignedOwner}</td>
      <td style="font-size: 0.8rem; font-weight: 600;">${m.nextAction || 'None'}</td>
      <td>
        <div class="table-actions">
          <button class="btn-icon" title="AI Insights" onclick="openAiDrawer(${memberIdVal})">✨</button>
          <button class="btn-icon" title="View Detail & Log" onclick="openMemberDetail(${memberIdVal})">👁️</button>
          <button class="btn-icon" title="Edit Member" onclick="openEditMember(${memberIdVal})">✏️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function getInitials(name) {
  const parts = name.split(' ');
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
}

// Setup Event Listeners
function setupEventListeners() {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentFilter = target.getAttribute('data-tab');
      renderMembersTable();
    });
  });

  document.getElementById('search-input').addEventListener('input', renderMembersTable);
  document.getElementById('space-filter').addEventListener('change', renderMembersTable);

  document.querySelectorAll('.close-btn, .btn-modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    });
  });

  document.getElementById('add-member-form').addEventListener('submit', handleAddMember);
  document.getElementById('edit-member-form').addEventListener('submit', handleEditMember);
  document.getElementById('log-activity-form').addEventListener('submit', handleLogActivity);
}

function openAddMemberModal() { document.getElementById('add-member-modal').classList.add('active'); }
function openHelpModal() { document.getElementById('help-modal').classList.add('active'); }

async function handleAddMember(e) {
  e.preventDefault();
  const newMember = {
    memberId: members.length + 1,
    name: document.getElementById('add-name').value,
    role: document.getElementById('add-role').value,
    company: document.getElementById('add-company').value,
    email: document.getElementById('add-email').value,
    joinedDate: new Date().toISOString().split('T')[0],
    lastActiveDate: new Date().toISOString().split('T')[0],
    totalActivities: 1,
    state: "Newly joined",
    primarySpace: document.getElementById('add-space').value,
    assignedOwner: document.getElementById('add-owner').value,
    nextAction: document.getElementById('add-action').value || "Send welcome introduction",
    commercialSignal: document.getElementById('add-commercial').checked,
    commercialNotes: document.getElementById('add-commercial').checked ? "Commercial inquiry flagged (Human review required)" : "",
    activities: [{ date: new Date().toISOString().split('T')[0], space: document.getElementById('add-space').value, type: "Joined Community", title: "Member created" }]
  };

  try {
    await fetch('/api/members', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMember)
    });
    await fetchMembers();
  } catch (err) {
    console.error('Error adding member to database:', err);
  }

  document.getElementById('add-member-modal').classList.remove('active');
  document.getElementById('add-member-form').reset();
}

function openMemberDetail(id) {
  selectedMemberId = id;
  const m = members.find(x => (x.id === id || x.memberId === id));
  if (!m) return;

  document.getElementById('detail-name').innerText = m.name;
  document.getElementById('detail-role-company').innerText = `${m.role} • ${m.company}`;
  document.getElementById('detail-state').innerText = m.state;
  document.getElementById('detail-space').innerText = m.primarySpace;
  document.getElementById('detail-owner').innerText = m.assignedOwner;
  document.getElementById('detail-next-action').innerText = m.nextAction || 'None';

  const commBox = document.getElementById('detail-commercial-box');
  if (m.commercialSignal) {
    commBox.style.display = 'block';
    commBox.innerHTML = `<strong>Commercial Signal Flagged:</strong> ${m.commercialNotes}`;
  } else {
    commBox.style.display = 'none';
  }

  const timeline = document.getElementById('detail-timeline');
  timeline.innerHTML = '';
  (m.activities || []).forEach(act => {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.innerHTML = `
      <div class="timeline-icon">📝</div>
      <div class="timeline-content">
        <div class="timeline-header">
          <span>${act.space} • ${act.type}</span>
          <span>${act.date}</span>
        </div>
        <div class="timeline-title">${act.title}</div>
      </div>
    `;
    timeline.appendChild(div);
  });
  document.getElementById('member-detail-modal').classList.add('active');
}

function openEditMember(id) {
  selectedMemberId = id;
  const m = members.find(x => (x.id === id || x.memberId === id));
  if (!m) return;

  document.getElementById('edit-id').value = m.id || m.memberId;
  document.getElementById('edit-name').value = m.name;
  document.getElementById('edit-role').value = m.role;
  document.getElementById('edit-company').value = m.company;
  document.getElementById('edit-state').value = m.state;
  document.getElementById('edit-space').value = m.primarySpace;
  document.getElementById('edit-owner').value = m.assignedOwner;
  document.getElementById('edit-action').value = m.nextAction || '';
  document.getElementById('edit-commercial').checked = !!m.commercialSignal;
  document.getElementById('edit-commercial-notes').value = m.commercialNotes || '';

  document.getElementById('edit-member-modal').classList.add('active');
}

async function handleEditMember(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById('edit-id').value);
  const updatedPayload = {
    name: document.getElementById('edit-name').value,
    role: document.getElementById('edit-role').value,
    company: document.getElementById('edit-company').value,
    state: document.getElementById('edit-state').value,
    primarySpace: document.getElementById('edit-space').value,
    assignedOwner: document.getElementById('edit-owner').value,
    nextAction: document.getElementById('edit-action').value,
    commercialSignal: document.getElementById('edit-commercial').checked,
    commercialNotes: document.getElementById('edit-commercial-notes').value
  };

  try {
    await fetch(`/api/members/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedPayload)
    });
    await fetchMembers();
  } catch (err) {
    console.error('Error updating member in database:', err);
  }

  document.getElementById('edit-member-modal').classList.remove('active');
}

function openLogActivityModal() { document.getElementById('log-activity-modal').classList.add('active'); }

async function handleLogActivity(e) {
  e.preventDefault();
  const space = document.getElementById('log-space').value;
  const type = document.getElementById('log-type').value;
  const title = document.getElementById('log-title').value;

  try {
    await fetch(`/api/members/${selectedMemberId}/activity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ space, type, title })
    });
    await fetchMembers();
    openMemberDetail(selectedMemberId);
  } catch (err) {
    console.error('Error logging activity to database:', err);
  }

  document.getElementById('log-activity-modal').classList.remove('active');
  document.getElementById('log-activity-form').reset();
}

function openAiDrawer(id) {
  selectedMemberId = id;
  const m = members.find(x => (x.id === id || x.memberId === id));
  if (!m) return;

  document.getElementById('ai-member-name').innerText = `${m.name} (${m.role}, ${m.company})`;
  const peer = members.find(p => (p.id !== m.id && p.memberId !== m.memberId) && p.primarySpace === m.primarySpace && p.state === 'Highly active') 
               || members.find(p => (p.id !== m.id && p.memberId !== m.memberId) && p.state === 'Highly active');

  document.getElementById('ai-summary-text').innerText = `${m.name} is classified as ${m.state} in ${m.primarySpace}. Total activities: ${m.totalActivities}. Last active: ${m.lastActiveDate}.`;
  document.getElementById('ai-peer-text').innerText = peer 
    ? `Introduce ${m.name} to ${peer.name} (${peer.role} at ${peer.company}) in '${m.primarySpace}'.`
    : `Suggest connecting with Kash G for an onboarding walkthrough in '${m.primarySpace}'.`;

  document.getElementById('ai-draft-text').innerText = `Hi ${m.name.split(' ')[0]},\n\nNoticed your recent contributions in our '${m.primarySpace}' space! A peer member (${peer ? peer.name : 'Emily Carter'}) recently shared a template on variance automation.\n\nHere's a direct preview link: [Link]. Would love your thoughts!\n\nBest,\n${m.assignedOwner}`;
  document.getElementById('ai-nextstep-text').innerText = `Owner Action: ${m.nextAction || 'Send personalized activation message.'}`;
  document.getElementById('ai-modal').classList.add('active');
}

// Export Members Directory to CSV
function exportToCSV() {
  if (!members || members.length === 0) {
    alert('No member data available to export.');
    return;
  }

  const headers = ['Member ID', 'Name', 'Role', 'Company', 'Email', 'Joined Date', 'Last Active', 'Total Activities', 'State', 'Primary Space', 'Assigned Owner', 'Next Action', 'Commercial Signal', 'Commercial Notes'];
  
  const rows = members.map(m => [
    m.memberId || m.id,
    `"${(m.name || '').replace(/"/g, '""')}"`,
    `"${(m.role || '').replace(/"/g, '""')}"`,
    `"${(m.company || '').replace(/"/g, '""')}"`,
    `"${(m.email || '').replace(/"/g, '""')}"`,
    m.joinedDate || '',
    m.lastActiveDate || '',
    m.totalActivities || 0,
    `"${m.state || ''}"`,
    `"${m.primarySpace || ''}"`,
    `"${(m.assignedOwner || '').replace(/"/g, '""')}"`,
    `"${(m.nextAction || '').replace(/"/g, '""')}"`,
    m.commercialSignal ? 'YES' : 'NO',
    `"${(m.commercialNotes || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Friends_of_Finance_CRM_Export_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
