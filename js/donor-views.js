/**
 * CWSA - Donor Portal & Dashboard Views
 * Profile, Donations History, Receipts/Certificates, Supported Projects,
 * Verified Field Updates, Preferences, Feedback & AI Recommendations.
 */

const CWSA_DONOR_VIEWS = {
  renderDashboard(activeTab = "overview") {
    const store = window.cwsaStore;
    const donor = store.getCurrentDonor();
    const score = store.calculateEngagementScore(donor);
    const tier = store.getEngagementTier(score);
    const donations = store.getDonationsByDonor(donor.id);
    const projects = store.getProjects();
    const donorDocs = store.getDocumentsByDonor(donor.id);

    return `
      <div class="space-y-8 animate-fade-in">
        <!-- Donor Welcome Banner & Score Ribbon -->
        <div class="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider">
                ${donor.donorType} Donor
              </span>
              <span class="text-xs text-slate-400">ID: ${donor.id}</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, ${donor.fullName}!
            </h1>
            <p class="text-slate-300 text-xs sm:text-sm max-w-xl">
              Thank you for standing as a guardian for India's endangered wildlife. Your support directly funds anti-poaching patrols and corridor restoration.
            </p>
          </div>

          <!-- Engagement Score Badge -->
          <div class="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 flex items-center gap-4">
            <div class="relative w-16 h-16 flex items-center justify-center">
              <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path class="text-slate-700" stroke-width="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                <path class="text-emerald-400" stroke-dasharray="${score}, 100" stroke-width="3" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span class="text-lg font-black text-white leading-none">${score}</span>
                <span class="text-[9px] text-slate-300 uppercase font-semibold">/100</span>
              </div>
            </div>
            <div>
              <span class="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">Engagement Score</span>
              <p class="font-extrabold text-white text-base">${tier.tier}</p>
              <p class="text-[11px] text-slate-300">${tier.action}</p>
            </div>
          </div>
        </div>

        <!-- Donor Dashboard Tabs Navigation -->
        <div class="flex items-center gap-2 overflow-x-auto border-b border-slate-200 pb-2 scrollbar-none text-xs font-bold">
          <button onclick="app.setDonorTab('overview')" class="px-4 py-2 rounded-xl transition ${activeTab === 'overview' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Overview & Stats
          </button>
          <button onclick="app.setDonorTab('donations')" class="px-4 py-2 rounded-xl transition ${activeTab === 'donations' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            My Donations (${donations.length})
          </button>
          <button onclick="app.setDonorTab('receipts')" class="px-4 py-2 rounded-xl transition ${activeTab === 'receipts' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Receipts & Certificates
          </button>
          <button onclick="app.setDonorTab('documents')" class="px-4 py-2 rounded-xl transition ${activeTab === 'documents' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            My Documents & KYC (${donorDocs.length})
          </button>
          <button onclick="app.setDonorTab('projects')" class="px-4 py-2 rounded-xl transition ${activeTab === 'projects' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Supported Projects & Impact
          </button>
          <button onclick="app.setDonorTab('profile')" class="px-4 py-2 rounded-xl transition ${activeTab === 'profile' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            My Profile & Interests
          </button>
          <button onclick="app.setDonorTab('preferences')" class="px-4 py-2 rounded-xl transition ${activeTab === 'preferences' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Communication Preferences
          </button>
          <button onclick="app.setDonorTab('feedback')" class="px-4 py-2 rounded-xl transition ${activeTab === 'feedback' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Feedback & Suggestions
          </button>
        </div>

        <!-- Tab Content Body -->
        <div class="tab-pane">
          ${this.renderTabContent(activeTab, donor, donations, projects, score, tier, donorDocs)}
        </div>
      </div>
    `;
  },

  renderTabContent(tab, donor, donations, projects, score, tier, donorDocs = []) {
    switch (tab) {
      case "donations":
        return this.renderDonationsTab(donor, donations);
      case "receipts":
        return this.renderReceiptsTab(donor, donations);
      case "documents":
        return this.renderDocumentsTab(donor, donorDocs);
      case "projects":
        return this.renderSupportedProjectsTab(donor, donations, projects);
      case "profile":
        return this.renderProfileTab(donor);
      case "preferences":
        return this.renderPreferencesTab(donor);
      case "feedback":
        return this.renderFeedbackTab(donor);
      case "overview":
      default:
        return this.renderOverviewTab(donor, donations, projects, score, tier);
    }
  },

  // --- TAB: OVERVIEW ---
  renderOverviewTab(donor, donations, projects, score, tier) {
    const totalContributed = donor.relationship?.totalContribution || 0;
    const recommendations = window.CWSA_AI.recommendationEngine.generateRecommendations(donor.id);
    const topRec = recommendations[0];

    return `
      <div class="space-y-8">
        <!-- 3 KPI Summary Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase">Total Contributed</span>
            <div class="text-3xl font-black text-emerald-800 mt-1">₹${totalContributed.toLocaleString()}</div>
            <p class="text-xs text-slate-500 mt-1">${donations.length} completed transactions</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase">Guardian Status</span>
            <div class="text-2xl font-black text-slate-900 mt-1">${donor.relationship?.engagementStatus || 'Active'}</div>
            <p class="text-xs text-emerald-700 font-semibold mt-1">Language: ${donor.preferredLanguage}</p>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase">Latest 80G Tax Receipt</span>
              <p class="font-mono font-bold text-slate-800 text-sm mt-1">${donations[0]?.receiptNumber || 'None'}</p>
            </div>
            ${donations[0] ? `
              <button onclick="CWSA_RECEIPTS.renderReceiptModal('${donations[0].id}')" class="text-xs font-bold text-emerald-700 hover:text-emerald-800 text-left pt-2">
                View & Print Receipt &rarr;
              </button>
            ` : ''}
          </div>
        </div>

        <!-- AI Smart Campaign Recommendation (AGENT 2) -->
        ${topRec ? `
          <div class="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4 border border-emerald-700/30">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-xl">🤖</span>
                <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider">
                  AI Agent 2: Personalized Campaign Match (${topRec.matchScore}% Affinity)
                </span>
              </div>
              <span class="text-xs font-mono text-amber-400 uppercase font-bold">${topRec.urgency} Urgency</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div class="md:col-span-2 space-y-2">
                <h3 class="text-xl font-extrabold text-white">${topRec.campaignTitle}</h3>
                <p class="text-xs text-slate-300 leading-relaxed">${topRec.primaryReason}</p>
                <p class="text-[11px] text-emerald-300 italic pt-1">${topRec.personalizedMessage}</p>
              </div>

              <div class="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-3">
                <div class="flex justify-between text-xs">
                  <span class="text-slate-300">Raised: ₹${topRec.raisedAmount.toLocaleString()}</span>
                  <span class="font-bold text-emerald-300">${topRec.percentFunded}%</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-800">
                  <div class="h-full bg-emerald-400 rounded-full" style="width: ${topRec.percentFunded}%"></div>
                </div>
                <button onclick="app.quickDonateToCampaign('${topRec.campaignId}')" class="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow transition">
                  Contribute to Match
                </button>
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Recent Donations Mini-Ledger -->
        <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-slate-900 text-base">Recent Contributions</h3>
            <button onclick="app.setDonorTab('donations')" class="text-xs font-bold text-emerald-700 hover:text-emerald-800">
              View All History &rarr;
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th class="p-3">Date</th>
                  <th class="p-3">Receipt No</th>
                  <th class="p-3">Purpose</th>
                  <th class="p-3">Amount</th>
                  <th class="p-3">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-medium">
                ${donations.slice(0, 3).map(d => `
                  <tr class="hover:bg-slate-50">
                    <td class="p-3 text-slate-600">${d.donationDate}</td>
                    <td class="p-3 font-mono font-bold text-slate-900">${d.receiptNumber}</td>
                    <td class="p-3 text-slate-700 truncate max-w-xs">${d.donationPurpose}</td>
                    <td class="p-3 font-bold text-emerald-800">₹${d.amount.toLocaleString()}</td>
                    <td class="p-3">
                      <div class="flex gap-2">
                        <button onclick="CWSA_RECEIPTS.renderReceiptModal('${d.id}')" class="px-2.5 py-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded text-[11px] font-bold">
                          80G Receipt
                        </button>
                        <button onclick="CWSA_RECEIPTS.renderCertificateModal('${d.id}')" class="px-2.5 py-1 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded text-[11px] font-bold">
                          Certificate
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  // --- TAB: MY DONATIONS ---
  renderDonationsTab(donor, donations) {
    return `
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Donation History & Ledger</h2>
            <p class="text-xs text-slate-500">Every donation qualifies for 50% tax deduction under Section 80G.</p>
          </div>
          <button onclick="app.navigate('become-donor')" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
            Make New Contribution
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
              <tr>
                <th class="p-3">Txn ID</th>
                <th class="p-3">Date</th>
                <th class="p-3">Receipt #</th>
                <th class="p-3">Purpose & Project</th>
                <th class="p-3">Payment Method</th>
                <th class="p-3">Type</th>
                <th class="p-3">Amount</th>
                <th class="p-3">Documents</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${donations.map(d => `
                <tr class="hover:bg-slate-50">
                  <td class="p-3 font-mono text-slate-500">${d.id}</td>
                  <td class="p-3 text-slate-600 font-medium">${d.donationDate}</td>
                  <td class="p-3 font-mono font-bold text-slate-900">${d.receiptNumber}</td>
                  <td class="p-3 text-slate-800 font-medium">${d.donationPurpose}</td>
                  <td class="p-3 text-slate-600">${d.paymentMethod}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${d.isRecurring ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}">
                      ${d.recurrenceFrequency}
                    </span>
                  </td>
                  <td class="p-3 font-black text-emerald-800 text-sm">₹${d.amount.toLocaleString()}</td>
                  <td class="p-3">
                    <div class="flex gap-1.5">
                      <button onclick="CWSA_RECEIPTS.renderReceiptModal('${d.id}')" title="View 80G Tax Exemption Receipt" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded text-[11px]">
                        80G
                      </button>
                      <button onclick="CWSA_RECEIPTS.renderCertificateModal('${d.id}')" title="View Certificate of Guardianship" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold rounded text-[11px]">
                        Certificate
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // --- TAB: RECEIPTS & CERTIFICATES ---
  renderReceiptsTab(donor, donations) {
    return `
      <div class="space-y-6">
        <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-xs text-emerald-900 flex items-start gap-3">
          <span class="text-2xl">🏛️</span>
          <div>
            <h4 class="font-bold text-sm">Section 80G Tax Exemption Digital Downloads</h4>
            <p class="mt-0.5 leading-relaxed">
              All receipts issued by the Conservation Wildlife Sanctuary Association are legally authenticated under Section 80G(5)(vi) of the Income Tax Act. You can download and attach them directly to your annual Income Tax Returns (ITR).
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${donations.map(d => `
            <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
              <div class="flex justify-between items-start">
                <div>
                  <span class="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                    Tax Exemption 80G
                  </span>
                  <h3 class="font-mono font-bold text-slate-900 text-sm mt-1">${d.receiptNumber}</h3>
                </div>
                <span class="text-xs text-slate-400 font-mono">${d.donationDate}</span>
              </div>

              <div class="text-xs text-slate-600 space-y-1">
                <p><strong class="text-slate-800">Amount:</strong> ₹${d.amount.toLocaleString()} (${d.paymentMethod})</p>
                <p><strong class="text-slate-800">Target Project:</strong> ${d.donationPurpose}</p>
                <p><strong class="text-slate-800">Exemption Code:</strong> 80G/12AA-REG-2014-9901</p>
              </div>

              <div class="flex gap-2 pt-2 border-t border-slate-100">
                <button onclick="CWSA_RECEIPTS.renderReceiptModal('${d.id}')" class="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Print 80G Receipt
                </button>
                <button onclick="CWSA_RECEIPTS.renderCertificateModal('${d.id}')" class="flex-1 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5">
                  <span>🏅</span> Certificate
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // --- TAB: MY DOCUMENTS & KYC ---
  renderDocumentsTab(donor, donorDocs) {
    const verifiedCount = donorDocs.filter(d => d.status === "Verified").length;
    const pendingCount = donorDocs.filter(d => d.status === "Pending Review").length;

    return `
      <div class="space-y-8">
        <!-- Info Banner -->
        <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-xs text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <span class="text-2xl">📂</span>
            <div>
              <h4 class="font-bold text-sm">Donor Document Vault & CWS Management Sync</h4>
              <p class="mt-0.5 leading-relaxed text-emerald-900">
                Upload your PAN Card (for Section 80G Form 10BE compliance), Government ID, CSR authorization letters, or bank UTR payment proofs. Every submission immediately appears in the CWSA Management Verification Desk.
              </p>
            </div>
          </div>
          <div class="flex gap-2 shrink-0">
            <span class="px-3 py-1.5 rounded-xl bg-white border border-emerald-200 font-bold text-emerald-800">
              ✓ ${verifiedCount} Verified
            </span>
            <span class="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 font-bold text-amber-800">
              ⏳ ${pendingCount} Pending
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Submit New Document Form -->
          <div class="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div>
              <h3 class="text-base font-bold text-slate-900">Submit New Document</h3>
              <p class="text-[11px] text-slate-500">Sent directly to CWS Management for verification.</p>
            </div>

            <form onsubmit="app.handleDonorDocumentUpload(event)" class="space-y-3 text-xs">
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Document Type *</label>
                <select name="documentType" required class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:ring-2 focus:ring-emerald-500 bg-white">
                  <option value="PAN Card">PAN Card (80G Tax Exemption)</option>
                  <option value="Aadhaar / Govt ID">Aadhaar / Passport / Govt ID</option>
                  <option value="CSR Compliance / Board Resolution">CSR Compliance / Board Resolution</option>
                  <option value="Payment / Bank UTR Proof">Payment Screenshot / Bank UTR Proof</option>
                  <option value="MoU / Conservation Easement">MoU / Conservation Agreement</option>
                  <option value="Other Supporting Document">Other Supporting Document</option>
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Document Title *</label>
                <input type="text" name="documentTitle" required placeholder="e.g. PAN Card for FY 2026-27 80G" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:ring-2 focus:ring-emerald-500"/>
              </div>

              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Document / ID / Reference No. *</label>
                <input type="text" name="documentNumber" required placeholder="e.g. ABCPV4821K or UTR Ref" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono outline-none focus:ring-2 focus:ring-emerald-500"/>
              </div>

              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Upload File (PDF / Image)</label>
                <input type="file" name="documentFile" accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.doc,.docx" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-slate-50 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-emerald-100 file:text-emerald-900 cursor-pointer"/>
                <p class="text-[10px] text-slate-400 mt-1">Supports PDF, PNG, JPG, DOCX. Metadata is always saved even without a file.</p>
              </div>

              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Notes for CWS Staff</label>
                <textarea name="notes" rows="2" placeholder="Optional context (e.g. please update 80G address)..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
              </div>

              <button type="submit" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow transition uppercase tracking-wider">
                Upload & Submit to CWS Management
              </button>
            </form>
          </div>

          <!-- Submitted Documents List -->
          <div class="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900">My Submitted Documents (${donorDocs.length})</h3>
                <p class="text-[11px] text-slate-500">Live verification status from CWSA Management.</p>
              </div>
            </div>

            ${donorDocs.length === 0 ? `
              <div class="p-10 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500 space-y-2">
                <div class="text-3xl">📄</div>
                <p class="font-bold text-slate-700">No documents submitted yet</p>
                <p>Use the form on the left to submit your PAN, ID, or payment proof.</p>
              </div>
            ` : `
              <div class="space-y-3">
                ${donorDocs.map(doc => `
                  <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white transition space-y-2.5 text-xs">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-bold text-[10px] uppercase">${doc.documentType}</span>
                          <span class="font-mono text-[10px] text-slate-400">${doc.id}</span>
                          <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                            doc.status === 'Needs Correction' ? 'bg-rose-100 text-rose-800' :
                            'bg-amber-100 text-amber-800'
                          }">
                            ${doc.status}
                          </span>
                        </div>
                        <h4 class="font-bold text-slate-900 text-sm mt-1">${doc.documentTitle}</h4>
                      </div>
                      <span class="text-[11px] font-mono text-slate-400">Submitted: ${doc.submittedAt}</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600 bg-white p-3 rounded-xl border border-slate-100">
                      <p><strong>Ref / ID No:</strong> <span class="font-mono font-bold text-slate-900">${doc.documentNumber}</span></p>
                      <p><strong>File:</strong> ${doc.fileName} <span class="text-slate-400">(${doc.fileSize})</span></p>
                      ${doc.notes ? `<p class="sm:col-span-2"><strong>Your Notes:</strong> ${doc.notes}</p>` : ''}
                      ${doc.staffRemarks ? `
                        <p class="sm:col-span-2 text-emerald-900 bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                          <strong>CWS Management Remarks (${doc.reviewedBy || 'Staff'}):</strong> ${doc.staffRemarks}
                        </p>
                      ` : ''}
                    </div>

                    <div class="flex flex-wrap gap-2 pt-1">
                      <button onclick="app.inspectDocumentModal('${doc.id}', false)" class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-[11px] transition">
                        Inspect / View Document
                      </button>
                      ${doc.status !== 'Verified' ? `
                        <button onclick="app.deleteDocument('${doc.id}')" class="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-lg text-[11px] transition">
                          Remove
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  },

  // --- TAB: SUPPORTED PROJECTS & VERIFIED IMPACT ---
  renderSupportedProjectsTab(donor, donations, projects) {
    // Find projects supported by this donor
    const supportedIds = [...new Set(donations.map(d => d.projectId))];
    const supportedProjects = projects.filter(p => supportedIds.includes(p.id));

    return `
      <div class="space-y-8">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Your Supported Wildlife Initiatives</h2>
          <p class="text-xs text-slate-500 mt-0.5">Real-time status and verified field milestones for projects you have backed.</p>
        </div>

        <div class="space-y-6">
          ${supportedProjects.map(proj => `
            <div class="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm p-6 sm:p-8 space-y-6">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span class="text-xs font-bold text-emerald-700 uppercase">${proj.category}</span>
                  <h3 class="text-xl font-extrabold text-slate-900 mt-0.5">${proj.title}</h3>
                  <p class="text-xs text-slate-500">Lead Biologist: ${proj.leadBiologist} | ${proj.location}</p>
                </div>
                <div class="text-right">
                  <span class="text-xs text-slate-400 font-bold uppercase">Funding Target</span>
                  <p class="font-extrabold text-slate-800 text-base">₹${(proj.raisedAmount || 0).toLocaleString()} / ₹${proj.targetAmount.toLocaleString()}</p>
                </div>
              </div>

              <!-- Milestones Progress -->
              <div>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Project Milestones & Deliverables</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${(proj.milestones || []).map(m => `
                    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
                      <div class="flex items-center gap-2">
                        <span class="${m.status === 'Completed' ? 'text-emerald-600' : 'text-amber-500'} font-bold">
                          ${m.status === 'Completed' ? '✓' : '⏳'}
                        </span>
                        <span class="font-medium text-slate-800">${m.name}</span>
                      </div>
                      <span class="text-[10px] font-mono text-slate-400">${m.date}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Verified Field Updates for this Project -->
              <div>
                <h4 class="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <span>📸</span> Verified Camera Trap & Field Dispatches
                </h4>
                <div class="space-y-3">
                  ${(proj.verifiedUpdates || []).map(upd => `
                    <div class="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1.5 text-xs">
                      <div class="flex justify-between items-center">
                        <h5 class="font-bold text-emerald-950">${upd.title}</h5>
                        <span class="text-[10px] font-mono text-emerald-700">${upd.date}</span>
                      </div>
                      <p class="text-slate-600 leading-relaxed">${upd.content}</p>
                      <div class="flex justify-between items-center pt-1 text-[10px] text-emerald-800 font-mono">
                        <span>${upd.verificationBadge}</span>
                        <span>Evidence Ref: ${upd.evidenceUrl}</span>
                      </div>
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

  // --- TAB: MY PROFILE ---
  renderProfileTab(donor) {
    const interests = donor.interests || {};

    return `
      <div class="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Donor Profile & Information</h2>
          <p class="text-xs text-slate-500">Keep your contact and tax profile updated to ensure timely 80G filings.</p>
        </div>

        <form onsubmit="app.handleUpdateDonorProfile(event)" class="space-y-6 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Full Name</label>
              <input type="text" name="fullName" value="${donor.fullName}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Email Address</label>
              <input type="email" name="email" value="${donor.email}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Mobile Number</label>
              <input type="tel" name="mobile" value="${donor.mobile || ''}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">City & State</label>
              <input type="text" name="city" value="${donor.city}, ${donor.state}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Preferred Language</label>
              <select name="preferredLanguage" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none">
                <option value="English" ${donor.preferredLanguage === 'English' ? 'selected' : ''}>English</option>
                <option value="Hindi" ${donor.preferredLanguage === 'Hindi' ? 'selected' : ''}>हिंदी (Hindi)</option>
                <option value="Spanish" ${donor.preferredLanguage === 'Spanish' ? 'selected' : ''}>Español (Spanish)</option>
                <option value="French" ${donor.preferredLanguage === 'French' ? 'selected' : ''}>Français (French)</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Donor Category</label>
              <input type="text" value="${donor.donorType}" disabled class="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 text-sm"/>
            </div>
          </div>

          <!-- Interests Checklist -->
          <div class="space-y-3 pt-4 border-t border-slate-100">
            <h3 class="font-bold text-slate-800 uppercase">Wildlife Conservation Interests</h3>
            <div class="grid grid-cols-2 gap-3">
              <label class="flex items-center gap-2 p-3 rounded-xl border border-slate-200 cursor-pointer">
                <input type="checkbox" name="tiger" ${interests.tigerConservation ? 'checked' : ''} class="text-emerald-600"/>
                <span>🐅 Tiger Conservation</span>
              </label>
              <label class="flex items-center gap-2 p-3 rounded-xl border border-slate-200 cursor-pointer">
                <input type="checkbox" name="elephant" ${interests.elephantConservation ? 'checked' : ''} class="text-emerald-600"/>
                <span>🐘 Elephant Corridors</span>
              </label>
              <label class="flex items-center gap-2 p-3 rounded-xl border border-slate-200 cursor-pointer">
                <input type="checkbox" name="forest" ${interests.forestProtection ? 'checked' : ''} class="text-emerald-600"/>
                <span>🌲 Forest Fire Protection</span>
              </label>
              <label class="flex items-center gap-2 p-3 rounded-xl border border-slate-200 cursor-pointer">
                <input type="checkbox" name="research" ${interests.wildlifeResearch ? 'checked' : ''} class="text-emerald-600"/>
                <span>🔬 Scientific Telemetry</span>
              </label>
            </div>
          </div>

          <button type="submit" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition">
            Save Profile Changes
          </button>
        </form>
      </div>
    `;
  },

  // --- TAB: COMMUNICATION PREFERENCES ---
  renderPreferencesTab(donor) {
    const rel = donor.relationship || {};

    return `
      <div class="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Communication & Consent Preferences</h2>
          <p class="text-xs text-slate-500">Control how and when the CWSA Conservation Directorate connects with you.</p>
        </div>

        <form onsubmit="app.handleUpdatePreferences(event)" class="space-y-6 text-xs text-slate-700">
          <div>
            <label class="block font-bold uppercase text-slate-700 mb-2">Preferred Contact Channel</label>
            <div class="grid grid-cols-3 gap-3">
              <label class="p-3 border rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold ${rel.preferredContactMethod === 'Email' ? 'border-emerald-600 bg-emerald-50' : ''}">
                <input type="radio" name="preferredContact" value="Email" ${rel.preferredContactMethod === 'Email' ? 'checked' : ''}/> Email
              </label>
              <label class="p-3 border rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold ${rel.preferredContactMethod === 'WhatsApp' ? 'border-emerald-600 bg-emerald-50' : ''}">
                <input type="radio" name="preferredContact" value="WhatsApp" ${rel.preferredContactMethod === 'WhatsApp' ? 'checked' : ''}/> WhatsApp
              </label>
              <label class="p-3 border rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold ${rel.preferredContactMethod === 'Mobile' ? 'border-emerald-600 bg-emerald-50' : ''}">
                <input type="radio" name="preferredContact" value="Mobile" ${rel.preferredContactMethod === 'Mobile' ? 'checked' : ''}/> Phone
              </label>
            </div>
          </div>

          <div class="space-y-3 pt-2">
            <label class="flex items-start gap-2.5 cursor-pointer">
              <input type="checkbox" name="monthly_dispatches" checked class="mt-0.5 text-emerald-600"/>
              <div>
                <strong class="text-slate-900">Monthly Camera Trap Dispatches</strong>
                <p class="text-[11px] text-slate-500">Receive photographic evidence and ranger sweep summaries once a month.</p>
              </div>
            </label>

            <label class="flex items-start gap-2.5 cursor-pointer">
              <input type="checkbox" name="urgent_appeals" checked class="mt-0.5 text-emerald-600"/>
              <div>
                <strong class="text-slate-900">Urgent Monsoon & Fire Flood Appeals</strong>
                <p class="text-[11px] text-slate-500">Only sent when rapid frontline ranger deployment is required.</p>
              </div>
            </label>

            <label class="flex items-start gap-2.5 cursor-pointer">
              <input type="checkbox" name="annual_financials" checked class="mt-0.5 text-emerald-600"/>
              <div>
                <strong class="text-slate-900">Audited Financial & 80G Summary Pack</strong>
                <p class="text-[11px] text-slate-500">Delivered at end of financial year for seamless tax filing.</p>
              </div>
            </label>
          </div>

          <button type="submit" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition">
            Update Communication Preferences
          </button>
        </form>
      </div>
    `;
  },

  // --- TAB: FEEDBACK & SUGGESTIONS ---
  renderFeedbackTab(donor) {
    return `
      <div class="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6">
        <div>
          <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
            Donor Voice
          </span>
          <h2 class="text-xl font-bold text-slate-900 mt-1">Feedback and Suggestions</h2>
          <p class="text-xs text-slate-500">Your feedback is automatically processed by AI Agent 3 to help our leadership refine our operations.</p>
        </div>

        <form onsubmit="app.handleFeedbackSubmit(event)" class="space-y-5 text-xs text-slate-700">
          <div>
            <label class="block font-bold text-slate-700 uppercase mb-1">
              How satisfied are you with our communication? (1 = Low, 5 = Excellent)
            </label>
            <div class="flex gap-4">
              ${[1, 2, 3, 4, 5].map(rating => `
                <label class="flex-1 text-center py-2 border rounded-xl cursor-pointer hover:bg-slate-50 font-bold has-[:checked]:bg-emerald-600 has-[:checked]:text-white has-[:checked]:border-emerald-600">
                  <input type="radio" name="commSat" value="${rating}" ${rating === 5 ? 'checked' : ''} class="hidden"/>
                  ${rating}★
                </label>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-700 uppercase mb-1">
              Do you understand clearly how your donation supports conservation? (1-5)
            </label>
            <div class="flex gap-4">
              ${[1, 2, 3, 4, 5].map(rating => `
                <label class="flex-1 text-center py-2 border rounded-xl cursor-pointer hover:bg-slate-50 font-bold has-[:checked]:bg-emerald-600 has-[:checked]:text-white has-[:checked]:border-emerald-600">
                  <input type="radio" name="impactUnderstood" value="${rating}" ${rating === 5 ? 'checked' : ''} class="hidden"/>
                  ${rating}
                </label>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-700 uppercase mb-1">
              What improvements or changes would you suggest?
            </label>
            <textarea name="improvements" rows="3" placeholder="e.g. Include short video clips from camera traps..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
          </div>

          <div>
            <label class="block font-bold text-slate-700 uppercase mb-1">
              Would you like to support another conservation project in future?
            </label>
            <div class="flex gap-4">
              <label class="flex items-center gap-2 cursor-pointer font-bold">
                <input type="radio" name="supportAnother" value="yes" checked class="text-emerald-600"/> Yes, definitely
              </label>
              <label class="flex items-center gap-2 cursor-pointer font-bold">
                <input type="radio" name="supportAnother" value="no" class="text-emerald-600"/> Undecided
              </label>
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-700 uppercase mb-1">General Comments / Field Inquiries</label>
            <textarea name="rawComments" rows="2" placeholder="Any other thoughts for our team..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
          </div>

          <button type="submit" class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition">
            Submit Feedback for AI Review
          </button>
        </form>
      </div>
    `;
  }
};

window.CWSA_DONOR = CWSA_DONOR_VIEWS;
