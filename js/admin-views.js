/**
 * CWSA - Admin & Staff Operations Portal
 * Role-Based Access (Administrator vs Regular Staff), CRM, Cohort Segmentation,
 * Power BI-style Analytics, Project Updates, Email Logs, and AI Agents 3 & 4.
 */

const CWSA_ADMIN_VIEWS = {
  renderAdmin(activeSection = "dashboard") {
    const store = window.cwsaStore;
    const currentUser = store.getCurrentUser();
    const isAdmin = currentUser.role === "Administrator";
    const pendingDocsCount = store.getDonorDocuments().filter(d => d.status === "Pending Review").length;

    return `
      <div class="space-y-6 animate-fade-in">
        <!-- Admin Header Bar with Staff Role Switcher -->
        <div class="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full ${isAdmin ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'} text-[11px] font-black uppercase tracking-wider">
                ${currentUser.role}
              </span>
              <span class="text-xs text-slate-400 font-mono">Staff ID: ${currentUser.id}</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">
              Conservation Operations Control Center
            </h1>
            <p class="text-xs text-slate-400">
              Logged in as <strong class="text-slate-200">${currentUser.name}</strong> (${currentUser.title})
            </p>
          </div>

          <!-- Quick Role Switcher Simulation -->
          <div class="bg-slate-800/80 p-3 rounded-2xl border border-slate-700 flex flex-col gap-1.5 text-xs">
            <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Switch Staff Identity:</span>
            <div class="flex gap-2">
              <button onclick="app.switchAdminUser('USR-001')" class="px-3 py-1.5 rounded-lg font-bold transition ${currentUser.id === 'USR-001' ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}">
                Director (Admin)
              </button>
              <button onclick="app.switchAdminUser('USR-002')" class="px-3 py-1.5 rounded-lg font-bold transition ${currentUser.id === 'USR-002' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}">
                Donor Lead (Staff)
              </button>
              <button onclick="app.switchAdminUser('USR-003')" class="px-3 py-1.5 rounded-lg font-bold transition ${currentUser.id === 'USR-003' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}">
                Field Coordinator
              </button>
            </div>
          </div>
        </div>

        <!-- Admin Horizontal Navigation Menu -->
        <div class="bg-white rounded-2xl border border-slate-200/80 p-2 shadow-sm flex items-center gap-1 overflow-x-auto text-xs font-bold scrollbar-none">
          <button onclick="app.setAdminSection('dashboard')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'dashboard' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Dashboard
          </button>
          <button onclick="app.setAdminSection('donors')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'donors' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Donor Database & CRM
          </button>
          <button onclick="app.setAdminSection('segmentation')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'segmentation' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Donor Segmentation
          </button>
          <button onclick="app.setAdminSection('donations')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'donations' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Donation Management
          </button>
          <button onclick="app.setAdminSection('documents')" class="px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap ${activeSection === 'documents' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            <span>Donor Documents</span>
            ${pendingDocsCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black leading-none">${pendingDocsCount}</span>` : ''}
          </button>
          <button onclick="app.setAdminSection('campaigns')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'campaigns' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Campaigns
          </button>
          <button onclick="app.setAdminSection('projects')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'projects' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Projects & Field Updates
          </button>
          <button onclick="app.setAdminSection('volunteers')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'volunteers' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Volunteers
          </button>
          <button onclick="app.setAdminSection('analytics')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'analytics' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Power BI Analytics
          </button>
          <button onclick="app.setAdminSection('emails')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'emails' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Emails & Notifications
          </button>
          <button onclick="app.setAdminSection('feedback-ai')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'feedback-ai' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            AI Feedback Analysis
          </button>
          ${isAdmin ? `
            <button onclick="app.setAdminSection('users')" class="px-3.5 py-2 rounded-xl transition ${activeSection === 'users' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              User Permissions
            </button>
          ` : ''}
        </div>

        <!-- Section Content Area -->
        <div class="admin-pane">
          ${this.renderSectionContent(activeSection, currentUser, isAdmin)}
        </div>
      </div>
    `;
  },

  renderSectionContent(section, currentUser, isAdmin) {
    switch (section) {
      case "donors":
        return this.renderDonorDatabase();
      case "segmentation":
        return this.renderDonorSegmentation();
      case "donations":
        return this.renderDonationManagement();
      case "documents":
        return this.renderDocumentManagement();
      case "campaigns":
        return this.renderCampaignManagement();
      case "projects":
        return this.renderProjectManagement();
      case "volunteers":
        return this.renderVolunteerManagement();
      case "analytics":
        return this.renderAnalyticsReports();
      case "emails":
        return this.renderEmailManagement();
      case "feedback-ai":
        return this.renderFeedbackAIConsole();
      case "users":
        return isAdmin ? this.renderUserManagement() : `<div class="p-8 bg-rose-50 text-rose-800 rounded-2xl font-bold">Access restricted to Administrators.</div>`;
      case "dashboard":
      default:
        return this.renderDashboardOverview();
    }
  },

  // --- 1. DASHBOARD OVERVIEW ---
  renderDashboardOverview() {
    const store = window.cwsaStore;
    const summary = store.getAnalyticsSummary();
    const donors = store.getDonors();
    const campaigns = store.getCampaigns();

    return `
      <div class="space-y-8">
        <!-- AI Agent 4 Natural Language Query Bar -->
        <div class="bg-gradient-to-r from-slate-900 to-emerald-950 p-6 rounded-3xl text-white shadow-xl space-y-3">
          <div class="flex items-center gap-2">
            <span class="text-xl">🤖</span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider">
              AI Agent 4: Admin Assistant (Natural Language Database Query)
            </span>
          </div>
          <form onsubmit="app.handleAdminAIQuery(event)" class="flex gap-2">
            <input type="text" id="admin-ai-input" placeholder="Ask anything, e.g. 'How many donors registered this month?' or 'Which donors need a follow-up?'..." class="flex-1 px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-400"/>
            <button type="submit" class="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition">
              Query
            </button>
          </form>
          <div id="admin-ai-output" class="hidden p-4 rounded-xl bg-slate-800/70 border border-slate-700 text-xs text-slate-200"></div>
        </div>

        <!-- 4 Core Executive Metric Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Funds Raised</span>
            <div class="text-2xl sm:text-3xl font-black text-emerald-800 mt-1">₹${summary.totalRaised.toLocaleString()}</div>
            <p class="text-[11px] text-emerald-600 font-semibold mt-1">Across 5 Active Biomes</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Donors</span>
            <div class="text-2xl sm:text-3xl font-black text-slate-900 mt-1">${summary.totalDonors}</div>
            <p class="text-[11px] text-slate-500 mt-1">${donors.filter(d => d.donorType === 'Corporate').length} Corporate CSR Partners</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Recurring Pledges</span>
            <div class="text-2xl sm:text-3xl font-black text-amber-700 mt-1">${summary.recurringCount}</div>
            <p class="text-[11px] text-slate-500 mt-1">Sustaining monthly revenue</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-rose-500 uppercase tracking-wider">Follow-ups Due</span>
            <div class="text-2xl sm:text-3xl font-black text-rose-600 mt-1">${summary.pendingFollowUpsCount}</div>
            <p class="text-[11px] text-slate-500 mt-1">Scheduled for this week</p>
          </div>
        </div>

        <!-- Donor Documents & KYC Verification Quick Banner -->
        <div class="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <span class="text-2xl">📂</span>
            <div>
              <h3 class="font-bold text-emerald-950 text-sm">Donor Document & KYC Compliance Desk</h3>
              <p class="text-xs text-emerald-800 mt-0.5">
                <strong>${summary.totalDocuments}</strong> total donor documents archived &bull;
                <span class="text-emerald-700 font-bold">${summary.verifiedDocumentsCount} Verified</span> &bull;
                <span class="text-amber-700 font-bold">${summary.pendingDocumentsCount} Pending Review</span>
                ${summary.flaggedDocumentsCount > 0 ? `&bull; <span class="text-rose-700 font-bold">${summary.flaggedDocumentsCount} Needs Correction</span>` : ''}
              </p>
            </div>
          </div>
          <div class="flex gap-2 shrink-0">
            <button onclick="app.showAdminUploadDocumentModal()" class="px-3.5 py-2 bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold rounded-xl text-xs transition">
              + Log Document
            </button>
            <button onclick="app.setAdminSection('documents')" class="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-sm transition">
              Manage Donor Documents &rarr;
            </button>
          </div>
        </div>

        <!-- Automated Staff Follow-up Reminders Ribbon -->
        <div class="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-lg">⏰</span>
              <h3 class="font-bold text-amber-950 text-sm">Automated Follow-up Reminders for Staff</h3>
            </div>
            <span class="text-xs text-amber-800 font-semibold font-mono">${summary.pendingFollowUps.length} Pending Tasks</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            ${summary.pendingFollowUps.map(d => `
              <div class="p-3 bg-white rounded-xl border border-amber-200 text-xs space-y-1.5 flex flex-col justify-between shadow-sm">
                <div>
                  <div class="flex justify-between font-bold text-slate-900">
                    <span>${d.fullName}</span>
                    <span class="text-rose-600 font-mono text-[10px]">${d.relationship?.followUpDate}</span>
                  </div>
                  <p class="text-[11px] text-slate-500">Tier: ${d.relationship?.engagementStatus}</p>
                  <p class="text-[11px] text-slate-600 italic line-clamp-1">"${d.relationship?.notes}"</p>
                </div>
                <button onclick="app.quickTriggerFollowUp('${d.id}')" class="w-full py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg text-[10px] transition">
                  Dispatch Check-in Email
                </button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2 Column Overview (Campaigns Progress & Recent Donors) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Active Campaigns Progress -->
          <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-slate-900 text-base">Campaign Funding Progress</h3>
              <button onclick="app.setAdminSection('campaigns')" class="text-xs font-bold text-emerald-700">Manage &rarr;</button>
            </div>
            <div class="space-y-4">
              ${campaigns.map(c => {
                const pct = Math.min(100, Math.round(((c.raisedAmount || 0) / c.targetAmount) * 100));
                return `
                  <div class="space-y-1 text-xs">
                    <div class="flex justify-between font-semibold">
                      <span class="text-slate-800 truncate max-w-[200px]">${c.title}</span>
                      <span class="text-emerald-700 font-bold">₹${(c.raisedAmount || 0).toLocaleString()} (${pct}%)</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-100">
                      <div class="h-full bg-emerald-600 rounded-full" style="width: ${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Top Donors by Engagement Score -->
          <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-slate-900 text-base">Top Engaged Supporters</h3>
              <button onclick="app.setAdminSection('donors')" class="text-xs font-bold text-emerald-700">Full CRM &rarr;</button>
            </div>
            <div class="space-y-3">
              ${donors.slice(0, 4).map(d => `
                <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                  <div>
                    <div class="font-bold text-slate-900">${d.fullName}</div>
                    <div class="text-[11px] text-slate-500">${d.donorType} &bull; Total: ₹${(d.relationship?.totalContribution || 0).toLocaleString()}</div>
                  </div>
                  <div class="text-right">
                    <span class="px-2 py-0.5 rounded font-black text-xs ${d.engagementScore >= 80 ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'}">
                      Score ${d.engagementScore}
                    </span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // --- 2. DONOR DATABASE & CRM ---
  renderDonorDatabase() {
    const store = window.cwsaStore;
    const donors = store.getDonors();

    return `
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Donor Database & Relationship Management (CRM)</h2>
            <p class="text-xs text-slate-500">Track contact details, engagement scores, giving history, and staff notes.</p>
          </div>
          <button onclick="app.showNewDonorModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
            + Register New Donor
          </button>
        </div>

        <!-- Filter / Search Toolbar -->
        <div class="flex flex-wrap gap-3 items-center text-xs">
          <input type="text" id="donor-search-input" onkeyup="app.filterDonorTable()" placeholder="Search by name, city, email..." class="px-4 py-2 rounded-xl border border-slate-300 w-64 outline-none focus:ring-2 focus:ring-emerald-500"/>
          <select id="donor-type-filter" onchange="app.filterDonorTable()" class="px-3 py-2 rounded-xl border border-slate-300 outline-none">
            <option value="">All Categories</option>
            <option value="Individual">Individual</option>
            <option value="Corporate">Corporate</option>
            <option value="Organisation">Organisation</option>
          </select>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs" id="admin-donors-table">
            <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
              <tr>
                <th class="p-3">Donor ID</th>
                <th class="p-3">Full Name</th>
                <th class="p-3">Location & Language</th>
                <th class="p-3">Type</th>
                <th class="p-3">Total Given</th>
                <th class="p-3">Engagement Score</th>
                <th class="p-3">Documents / KYC</th>
                <th class="p-3">Status</th>
                <th class="p-3">Next Follow-up</th>
                <th class="p-3">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${donors.map(d => {
                const dDocs = store.getDocumentsByDonor(d.id);
                const verifiedDocs = dDocs.filter(doc => doc.status === 'Verified').length;
                const pendingDocs = dDocs.filter(doc => doc.status === 'Pending Review').length;
                return `
                <tr class="hover:bg-slate-50 donor-row" data-name="${d.fullName.toLowerCase()}" data-type="${d.donorType}">
                  <td class="p-3 font-mono text-slate-500">${d.id}</td>
                  <td class="p-3 font-bold text-slate-900">
                    ${d.fullName}
                    <div class="text-[11px] font-normal text-slate-400 font-mono">${d.email}</div>
                  </td>
                  <td class="p-3 text-slate-600">${d.city}, ${d.state}<br/><span class="text-[10px] text-emerald-700 font-semibold">${d.preferredLanguage}</span></td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">${d.donorType}</span></td>
                  <td class="p-3 font-extrabold text-emerald-800 text-sm">₹${(d.relationship?.totalContribution || 0).toLocaleString()}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded font-black text-xs ${d.engagementScore >= 80 ? 'bg-purple-100 text-purple-800' : d.engagementScore >= 60 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                      ${d.engagementScore} / 100
                    </span>
                  </td>
                  <td class="p-3">
                    <div class="flex flex-col gap-1">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold inline-block w-fit ${
                        dDocs.length === 0 ? 'bg-slate-100 text-slate-500' :
                        pendingDocs > 0 ? 'bg-amber-100 text-amber-800' :
                        verifiedDocs > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }">
                        ${dDocs.length} Doc${dDocs.length === 1 ? '' : 's'} ${pendingDocs > 0 ? `(${pendingDocs} Pending)` : verifiedDocs > 0 ? '(Verified)' : ''}
                      </span>
                      <button onclick="app.showAdminUploadDocumentModal('${d.id}')" class="text-[10px] font-bold text-emerald-700 hover:underline text-left">
                        + Add Doc
                      </button>
                    </div>
                  </td>
                  <td class="p-3 font-semibold text-slate-700">${d.relationship?.engagementStatus || 'Active'}</td>
                  <td class="p-3 font-mono text-[11px] text-slate-600">${d.relationship?.followUpDate || 'None'}</td>
                  <td class="p-3">
                    <div class="flex gap-1.5">
                      <button onclick="app.viewDonorDetailsModal('${d.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded text-[11px]">
                        Profile
                      </button>
                      <button onclick="app.quickTriggerFollowUp('${d.id}')" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded text-[11px]">
                        Email
                      </button>
                    </div>
                  </td>
                </tr>
              `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // --- 3. DONOR SEGMENTATION ENGINE ---
  renderDonorSegmentation() {
    const store = window.cwsaStore;
    const segments = store.getDonorSegments();

    return `
      <div class="space-y-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Automated Donor Segmentation Cohorts</h2>
          <p class="text-xs text-slate-500">Intelligent grouping based on wildlife species affinity, giving tiers, and behavioral signals.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${Object.entries(segments).map(([key, seg]) => `
            <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4 flex flex-col justify-between">
              <div class="space-y-2">
                <div class="flex justify-between items-center">
                  <h3 class="font-bold text-slate-900 text-base">${seg.name}</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs">
                    ${seg.count} Donors
                  </span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">${seg.description}</p>
              </div>

              <div class="space-y-2 pt-3 border-t border-slate-100">
                <div class="space-y-1">
                  ${seg.donors.slice(0, 3).map(d => `
                    <div class="flex justify-between items-center text-xs p-1.5 rounded bg-slate-50">
                      <span class="font-bold text-slate-800 truncate max-w-[150px]">${d.fullName}</span>
                      <span class="text-emerald-700 font-mono font-bold">₹${(d.relationship?.totalContribution || 0).toLocaleString()}</span>
                    </div>
                  `).join('')}
                </div>
                <button onclick="app.sendCohortBroadcast('${seg.name}')" class="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition">
                  Email This Cohort
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // --- 4. DONATION MANAGEMENT ---
  renderDonationManagement() {
    const store = window.cwsaStore;
    const donations = store.getDonations();

    return `
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Donation & Receipt Management</h2>
            <p class="text-xs text-slate-500">Record online & offline contributions, regenerate 80G tax receipts, and inspect ledgers.</p>
          </div>
          <button onclick="app.showRecordOfflineDonationModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
            + Record Offline / Cheque Donation
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
              <tr>
                <th class="p-3">Txn ID</th>
                <th class="p-3">Date</th>
                <th class="p-3">Donor Name</th>
                <th class="p-3">Receipt Number</th>
                <th class="p-3">Purpose</th>
                <th class="p-3">Method</th>
                <th class="p-3">Amount</th>
                <th class="p-3">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${donations.map(d => `
                <tr class="hover:bg-slate-50">
                  <td class="p-3 font-mono text-slate-500">${d.id}</td>
                  <td class="p-3 text-slate-600">${d.donationDate}</td>
                  <td class="p-3 font-bold text-slate-900">${d.donorName}</td>
                  <td class="p-3 font-mono font-bold text-emerald-900">${d.receiptNumber}</td>
                  <td class="p-3 text-slate-700 truncate max-w-xs">${d.donationPurpose}</td>
                  <td class="p-3">${d.paymentMethod}</td>
                  <td class="p-3 font-black text-emerald-800 text-sm">₹${d.amount.toLocaleString()}</td>
                  <td class="p-3">
                    <button onclick="CWSA_RECEIPTS.renderReceiptModal('${d.id}')" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded text-[11px]">
                      View 80G
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // --- 4B. DONOR DOCUMENT & KYC MANAGEMENT (CWS MANAGEMENT) ---
  renderDocumentManagement() {
    const store = window.cwsaStore;
    const docs = store.getDonorDocuments();
    const totalCount = docs.length;
    const pendingCount = docs.filter(d => d.status === "Pending Review").length;
    const verifiedCount = docs.filter(d => d.status === "Verified").length;
    const flaggedCount = docs.filter(d => d.status === "Needs Correction").length;

    return `
      <div class="space-y-6">
        <!-- 4 KPI Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Documents</span>
            <div class="text-2xl font-black text-slate-900 mt-1">${totalCount}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">Archived in CWS Management</p>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-sm">
            <span class="text-xs font-bold text-amber-600 uppercase tracking-wider">Pending Review</span>
            <div class="text-2xl font-black text-amber-700 mt-1">${pendingCount}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">Awaiting staff verification</p>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm">
            <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">Verified & Compliant</span>
            <div class="text-2xl font-black text-emerald-700 mt-1">${verifiedCount}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">Ready for 80G / CSR audits</p>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-rose-200/80 shadow-sm">
            <span class="text-xs font-bold text-rose-500 uppercase tracking-wider">Needs Correction</span>
            <div class="text-2xl font-black text-rose-600 mt-1">${flaggedCount}</div>
            <p class="text-[11px] text-slate-500 mt-0.5">Follow-up / re-upload required</p>
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 class="text-xl font-bold text-slate-900">Donor Document Repository & KYC Verification</h2>
              <p class="text-xs text-slate-500">Inspect, verify, and manage PAN cards, Govt IDs, CSR resolutions, and payment proofs submitted by donors.</p>
            </div>
            <button onclick="app.showAdminUploadDocumentModal()" class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
              + Upload / Log Donor Document
            </button>
          </div>

          <!-- Filter / Search Toolbar -->
          <div class="flex flex-wrap gap-3 items-center text-xs">
            <input type="text" id="doc-search-input" onkeyup="app.filterDocumentsTable()" placeholder="Search donor, doc ID, PAN/ref no, file..." class="px-4 py-2 rounded-xl border border-slate-300 w-72 outline-none focus:ring-2 focus:ring-emerald-500"/>
            <select id="doc-type-filter" onchange="app.filterDocumentsTable()" class="px-3 py-2 rounded-xl border border-slate-300 outline-none bg-white">
              <option value="">All Document Types</option>
              <option value="PAN Card">PAN Card</option>
              <option value="Aadhaar / Govt ID">Aadhaar / Govt ID</option>
              <option value="CSR Compliance / Board Resolution">CSR Compliance / Board Resolution</option>
              <option value="Payment / Bank UTR Proof">Payment / Bank UTR Proof</option>
              <option value="MoU / Conservation Easement">MoU / Conservation Easement</option>
              <option value="Other Supporting Document">Other Supporting Document</option>
            </select>
            <select id="doc-status-filter" onchange="app.filterDocumentsTable()" class="px-3 py-2 rounded-xl border border-slate-300 outline-none bg-white">
              <option value="">All Verification Statuses</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Verified">Verified</option>
              <option value="Needs Correction">Needs Correction</option>
            </select>
          </div>

          <!-- Documents Table -->
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs" id="admin-documents-table">
              <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th class="p-3">Doc ID & Date</th>
                  <th class="p-3">Donor Details</th>
                  <th class="p-3">Document Type & Title</th>
                  <th class="p-3">ID / Ref Number</th>
                  <th class="p-3">File Attachment</th>
                  <th class="p-3">Verification Status</th>
                  <th class="p-3">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${docs.length === 0 ? `
                  <tr>
                    <td colspan="7" class="p-8 text-center text-slate-400">No donor documents recorded yet.</td>
                  </tr>
                ` : docs.map(doc => {
                  const searchBlob = `${doc.id} ${doc.donorName} ${doc.donorId} ${doc.documentTitle} ${doc.documentNumber} ${doc.fileName}`.toLowerCase().replace(/"/g, '');
                  return `
                    <tr class="hover:bg-slate-50 doc-row" data-search="${searchBlob}" data-type="${doc.documentType}" data-status="${doc.status}">
                      <td class="p-3">
                        <div class="font-mono font-bold text-slate-700">${doc.id}</div>
                        <div class="text-[10px] text-slate-400">${doc.submittedAt} &bull; ${doc.source}</div>
                      </td>
                      <td class="p-3">
                        <button onclick="app.viewDonorDetailsModal('${doc.donorId}')" class="font-bold text-slate-900 hover:text-emerald-700 text-left">
                          ${doc.donorName}
                        </button>
                        <div class="text-[10px] text-slate-400 font-mono">${doc.donorId} &bull; ${doc.donorType}</div>
                      </td>
                      <td class="p-3">
                        <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-[10px] font-bold">${doc.documentType}</span>
                        <div class="font-semibold text-slate-800 mt-1 max-w-xs">${doc.documentTitle}</div>
                      </td>
                      <td class="p-3 font-mono font-bold text-slate-900">${doc.documentNumber}</td>
                      <td class="p-3">
                        <div class="font-medium text-slate-700 truncate max-w-[160px]" title="${doc.fileName}">${doc.fileName}</div>
                        <div class="text-[10px] text-slate-400">${doc.fileSize}</div>
                      </td>
                      <td class="p-3">
                        <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                          doc.status === 'Needs Correction' ? 'bg-rose-100 text-rose-800' :
                          'bg-amber-100 text-amber-800'
                        }">
                          ${doc.status}
                        </span>
                        ${doc.reviewedBy ? `<div class="text-[10px] text-slate-400 mt-1">By ${doc.reviewedBy}</div>` : ''}
                      </td>
                      <td class="p-3">
                        <div class="flex flex-wrap gap-1.5">
                          <button onclick="app.inspectDocumentModal('${doc.id}', true)" class="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded text-[11px]">
                            Inspect
                          </button>
                          ${doc.status !== 'Verified' ? `
                            <button onclick="app.verifyDocument('${doc.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[11px]">
                              Verify
                            </button>
                          ` : ''}
                          ${doc.status !== 'Needs Correction' ? `
                            <button onclick="app.flagDocument('${doc.id}')" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold rounded text-[11px]">
                              Flag
                            </button>
                          ` : ''}
                          <button onclick="app.deleteDocument('${doc.id}')" class="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded text-[11px]">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  // --- 5. CAMPAIGN MANAGEMENT ---
  renderCampaignManagement() {
    const campaigns = window.cwsaStore.getCampaigns();

    return `
      <div class="space-y-6">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Campaign Management</h2>
            <p class="text-xs text-slate-500">Launch and monitor time-sensitive fundraising appeals.</p>
          </div>
          <button onclick="app.showNewCampaignModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
            + Create New Campaign
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${campaigns.map(c => {
            const pct = Math.min(100, Math.round(((c.raisedAmount || 0) / c.targetAmount) * 100));
            return `
              <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
                <div class="flex justify-between items-start">
                  <div>
                    <span class="px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${c.urgency === 'Urgent' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}">
                      ${c.urgency}
                    </span>
                    <h3 class="font-bold text-slate-900 text-base mt-1">${c.title}</h3>
                  </div>
                  <span class="text-xs font-mono text-slate-400">Ends ${c.deadline}</span>
                </div>

                <div class="space-y-1.5 text-xs">
                  <div class="flex justify-between font-bold">
                    <span class="text-emerald-800">₹${(c.raisedAmount || 0).toLocaleString()}</span>
                    <span class="text-slate-400">Target ₹${c.targetAmount.toLocaleString()}</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-slate-100">
                    <div class="h-full bg-emerald-600 rounded-full" style="width: ${pct}%"></div>
                  </div>
                  <div class="flex justify-between text-[11px] text-slate-500">
                    <span>${pct}% complete</span>
                    <span>${c.donorCount} donors</span>
                  </div>
                </div>

                <p class="text-xs text-slate-600 leading-relaxed">${c.summary}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  // --- 6. PROJECT MANAGEMENT & VERIFIED UPDATES ---
  renderProjectManagement() {
    const projects = window.cwsaStore.getProjects();

    return `
      <div class="space-y-6">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Wildlife Projects & Field Telemetry</h2>
            <p class="text-xs text-slate-500">Post verified biological updates, attach camera trap evidence, and manage milestones.</p>
          </div>
          <button onclick="app.showNewProjectModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
            + Add New Conservation Project
          </button>
        </div>

        <div class="space-y-6">
          ${projects.map(p => `
            <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span class="text-xs font-bold text-emerald-700 uppercase">${p.category}</span>
                  <h3 class="text-xl font-extrabold text-slate-900 mt-0.5">${p.title}</h3>
                  <p class="text-xs text-slate-500">Lead Biologist: ${p.leadBiologist} | ${p.location}</p>
                </div>
                <button onclick="app.showAddVerifiedUpdateModal('${p.id}')" class="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl transition">
                  + Add Verified Field Update
                </button>
              </div>

              <!-- Verified updates list -->
              <div class="space-y-2">
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Field Dispatches (${(p.verifiedUpdates || []).length})</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${(p.verifiedUpdates || []).map(upd => `
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                      <div class="flex justify-between font-bold text-slate-900">
                        <span>${upd.title}</span>
                        <span class="text-emerald-700 font-mono text-[10px]">${upd.date}</span>
                      </div>
                      <p class="text-slate-600 line-clamp-2">${upd.content}</p>
                      <div class="text-[10px] text-slate-400 font-mono">Ref: ${upd.evidenceUrl}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // --- 7. VOLUNTEER MANAGEMENT ---
  renderVolunteerManagement() {
    const volunteers = window.cwsaStore.getVolunteers();

    return `
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Volunteer Applications & Deployments</h2>
          <p class="text-xs text-slate-500">Screen applicant capabilities, approve candidates, and assign them to active sanctuary sectors.</p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
              <tr>
                <th class="p-3">ID</th>
                <th class="p-3">Volunteer Name</th>
                <th class="p-3">Skills & Background</th>
                <th class="p-3">Preferred Region</th>
                <th class="p-3">Availability</th>
                <th class="p-3">Status</th>
                <th class="p-3">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${volunteers.map(v => `
                <tr class="hover:bg-slate-50">
                  <td class="p-3 font-mono text-slate-500">${v.id}</td>
                  <td class="p-3 font-bold text-slate-900">
                    ${v.fullName}
                    <div class="text-[11px] font-normal text-slate-500">${v.email} &bull; ${v.phone}</div>
                  </td>
                  <td class="p-3">
                    <div class="font-medium text-slate-800">${v.occupation}</div>
                    <div class="flex flex-wrap gap-1 mt-1">
                      ${(v.skills || []).map(s => `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">${s}</span>`).join('')}
                    </div>
                  </td>
                  <td class="p-3 text-slate-700">${v.preferredRegion}</td>
                  <td class="p-3 text-slate-600">${v.availability}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${v.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                      ${v.status}
                    </span>
                  </td>
                  <td class="p-3">
                    ${v.status !== 'Approved' ? `
                      <button onclick="app.approveVolunteer('${v.id}')" class="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[11px] transition">
                        Approve
                      </button>
                    ` : `
                      <span class="text-[11px] text-emerald-700 font-bold">Active in Field</span>
                    `}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // --- 8. POWER BI-STYLE INTERACTIVE ANALYTICS & REPORTS ---
  renderAnalyticsReports() {
    const store = window.cwsaStore;
    const summary = store.getAnalyticsSummary();
    const donors = store.getDonors();
    const projects = store.getProjects();

    return `
      <div class="space-y-8">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Interactive Power BI Conservation Intelligence</h2>
            <p class="text-xs text-slate-500">Live breakdown of funding allocations, donor acquisition, and species interest distribution.</p>
          </div>
          <button onclick="window.print()" class="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow transition">
            Export Executive Report
          </button>
        </div>

        <!-- Visual Bar Chart: Project Funding Allocation -->
        <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div class="flex justify-between items-center">
            <h3 class="font-bold text-slate-900 text-base">Project Fund Allocation & Deficit Analysis</h3>
            <span class="text-xs font-mono text-emerald-700 font-bold">Total Cap: ₹11,000,000</span>
          </div>

          <div class="space-y-4">
            ${projects.map(p => {
              const pct = Math.min(100, Math.round(((p.raisedAmount || 0) / p.targetAmount) * 100));
              return `
                <div class="space-y-1 text-xs">
                  <div class="flex justify-between font-medium">
                    <span class="text-slate-900 font-bold">${p.title}</span>
                    <span class="text-slate-600">₹${(p.raisedAmount || 0).toLocaleString()} / ₹${p.targetAmount.toLocaleString()} (${pct}%)</span>
                  </div>
                  <div class="w-full h-4 rounded-lg bg-slate-100 overflow-hidden flex">
                    <div class="h-full bg-emerald-600" style="width: ${pct}%"></div>
                    <div class="h-full bg-slate-200" style="width: ${100 - pct}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 2 Column Analytics: Species Affinity & Donor Types -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Species Distribution -->
          <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <h3 class="font-bold text-slate-900 text-base">Species Affinity Breakdown</h3>
            <div class="space-y-3 text-xs">
              ${Object.entries(summary.speciesCount).map(([sp, count]) => `
                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                  <span class="font-bold text-slate-800">${sp}</span>
                  <div class="flex items-center gap-3">
                    <div class="w-28 h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div class="h-full bg-amber-500 rounded-full" style="width: ${count * 25}%"></div>
                    </div>
                    <span class="font-black text-slate-900 w-6 text-right">${count}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Donor Type Breakdown -->
          <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <h3 class="font-bold text-slate-900 text-base">Donor Composition & Retention</h3>
            <div class="p-6 rounded-2xl bg-emerald-950 text-white space-y-4 text-xs">
              <div class="flex justify-between border-b border-emerald-800 pb-2">
                <span>Individual Donors</span>
                <span class="font-bold">${donors.filter(d => d.donorType === 'Individual').length} (67%)</span>
              </div>
              <div class="flex justify-between border-b border-emerald-800 pb-2">
                <span>Corporate CSR Foundations</span>
                <span class="font-bold">${donors.filter(d => d.donorType === 'Corporate').length} (17%)</span>
              </div>
              <div class="flex justify-between border-b border-emerald-800 pb-2">
                <span>Organisations & Trusts</span>
                <span class="font-bold">${donors.filter(d => d.donorType === 'Organisation').length} (16%)</span>
              </div>
              <div class="flex justify-between pt-1 text-emerald-400 font-bold">
                <span>Annual Donor Retention Rate</span>
                <span>88.4%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // --- 9. EMAILS & NOTIFICATIONS ---
  renderEmailManagement() {
    const store = window.cwsaStore;
    const templates = store.getEmailTemplates();
    const logs = store.getEmailLogs();

    return `
      <div class="space-y-8">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Email & Notification Center</h2>
          <p class="text-xs text-slate-500">Manage automated triggers for Section 80G receipts, verified field dispatches, and renewal reminders.</p>
        </div>

        <!-- Email Templates -->
        <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-900 text-base">Active Notification Templates</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${templates.map(tmpl => `
              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-2">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-slate-900 text-sm">${tmpl.name}</span>
                  <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">${tmpl.category}</span>
                </div>
                <p class="font-mono text-[11px] text-slate-600">Subject: ${tmpl.subject}</p>
                <p class="text-slate-500 line-clamp-2 leading-relaxed">${tmpl.body}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Live Dispatch Logs -->
        <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-900 text-base">Recent Email Dispatch Audit Logs</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th class="p-3">Log ID</th>
                  <th class="p-3">Sent At</th>
                  <th class="p-3">Recipient</th>
                  <th class="p-3">Subject</th>
                  <th class="p-3">Status</th>
                  <th class="p-3">Engagement</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${logs.map(log => `
                  <tr class="hover:bg-slate-50">
                    <td class="p-3 font-mono text-slate-500">${log.id}</td>
                    <td class="p-3 text-slate-600">${log.sentAt}</td>
                    <td class="p-3 font-bold text-slate-900">${log.recipientName}<br/><span class="font-mono text-[10px] font-normal text-slate-400">${log.to}</span></td>
                    <td class="p-3 text-slate-800 font-medium">${log.subject}</td>
                    <td class="p-3"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">${log.status}</span></td>
                    <td class="p-3 text-slate-600">${log.openRate || 'Queued'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  // --- 10. AI AGENT 3 FEEDBACK ANALYSIS CONSOLE ---
  renderFeedbackAIConsole() {
    const analysis = window.CWSA_AI.feedbackAnalyzer.analyzeBatch();

    return `
      <div class="space-y-8">
        <!-- AI Agent 3 Header -->
        <div class="bg-gradient-to-r from-emerald-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-3">
          <div class="flex items-center gap-2">
            <span class="text-2xl">🧠</span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider">
              AI Agent 3: Feedback Semantic & Sentiment Classifier
            </span>
          </div>
          <h2 class="text-2xl font-extrabold text-white">Executive Donor Voice Intelligence</h2>
          <p class="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            ${analysis.executiveSummary}
          </p>
        </div>

        <!-- Sentiment Metrics -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-2xl">🟢</span>
            <div class="text-3xl font-black text-emerald-700 mt-2">${analysis.sentimentDistribution.positive}%</div>
            <p class="text-xs font-bold text-slate-600 uppercase mt-1">Positive Sentiment</p>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-2xl">🟡</span>
            <div class="text-3xl font-black text-amber-600 mt-2">${analysis.sentimentDistribution.neutral}%</div>
            <p class="text-xs font-bold text-slate-600 uppercase mt-1">Neutral / Inquiries</p>
          </div>
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-2xl">🔴</span>
            <div class="text-3xl font-black text-rose-600 mt-2">${analysis.sentimentDistribution.negative}%</div>
            <p class="text-xs font-bold text-slate-600 uppercase mt-1">Negative / Friction</p>
          </div>
        </div>

        <!-- 5-Category Breakdown -->
        <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-900 text-base">Classified Feedback Categories (5 Core Buckets)</h3>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            ${Object.entries(analysis.categoryCounts).map(([cat, count]) => `
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div class="text-2xl font-black text-slate-900">${count}</div>
                <div class="text-[11px] font-bold text-slate-600 mt-1">${cat}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Recommended Executive Actions Generated by AI -->
        <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div class="flex items-center gap-2">
            <span class="text-lg">🎯</span>
            <h3 class="font-bold text-slate-900 text-base">AI-Generated Priority Action Items</h3>
          </div>

          <div class="space-y-3">
            ${analysis.recommendedActions.map(act => `
              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${act.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">
                      ${act.priority} Priority
                    </span>
                    <span class="font-bold text-slate-800">${act.module}</span>
                  </div>
                  <p class="font-semibold text-slate-900">${act.action}</p>
                  <p class="text-slate-500 text-[11px]">Expected Impact: ${act.impact}</p>
                </div>
                <button onclick="alert('Action item marked as in-progress in conservation sprint log.')" class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs whitespace-nowrap transition">
                  Adopt Action
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // --- 11. USER MANAGEMENT (Permissions) ---
  renderUserManagement() {
    const users = window.cwsaStore.state.users;

    return `
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">User & Staff Access Permissions</h2>
          <p class="text-xs text-slate-500">Role-Based Access Control (RBAC) ensuring data privacy and financial security.</p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
              <tr>
                <th class="p-3">Staff ID</th>
                <th class="p-3">Name</th>
                <th class="p-3">Role</th>
                <th class="p-3">Designation</th>
                <th class="p-3">Permissions Matrix</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${users.map(u => `
                <tr class="hover:bg-slate-50">
                  <td class="p-3 font-mono text-slate-500">${u.id}</td>
                  <td class="p-3 font-bold text-slate-900">${u.name}<br/><span class="text-[11px] font-normal text-slate-400 font-mono">${u.email}</span></td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${u.role === 'Administrator' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}">
                      ${u.role}
                    </span>
                  </td>
                  <td class="p-3 text-slate-700">${u.title}</td>
                  <td class="p-3">
                    <div class="flex flex-wrap gap-1">
                      ${(u.permissions || []).map(p => `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px]">${p}</span>`).join('')}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};

window.CWSA_ADMIN = CWSA_ADMIN_VIEWS;
