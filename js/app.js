/**
 * CWSA - Main Application Controller & Router
 * Manages view routing, modals, toasts, AI Chatbot widget,
 * and role-based portal switching.
 */

class CWSAApp {
  constructor() {
    this.currentRoute = "home";
    this.currentRole = "public"; // "public" | "donor" | "admin"
    this.donorTab = "overview";
    this.adminSection = "dashboard";
    this.currentLanguage = "English";
    this.sessionFileUrls = {};

    this.init();
  }

  init() {
    // Listen for hash changes
    window.addEventListener("hashchange", () => this.handleHashChange());
    
    // Subscribe to store updates
    window.cwsaStore.subscribe(() => {
      this.render();
    });

    // Initial route
    this.handleHashChange();

    // Setup initial chatbot welcome message
    this.initChatbot();
  }

  handleHashChange() {
    const hash = window.location.hash.replace("#", "") || "home";
    const parts = hash.split("/");
    const mainRoute = parts[0];

    if (mainRoute === "donor-portal") {
      this.currentRole = "donor";
      this.donorTab = parts[1] || "overview";
    } else if (mainRoute === "admin-portal") {
      this.currentRole = "admin";
      this.adminSection = parts[1] || "dashboard";
    } else {
      this.currentRole = "public";
      this.currentRoute = mainRoute;
    }

    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navigate(route) {
    window.location.hash = route;
  }

  setRole(role) {
    this.currentRole = role;
    if (role === "donor") {
      this.navigate("donor-portal/overview");
    } else if (role === "admin") {
      this.navigate("admin-portal/dashboard");
    } else {
      this.navigate("home");
    }
  }

  setDonorTab(tab) {
    this.donorTab = tab;
    this.navigate(`donor-portal/${tab}`);
  }

  setAdminSection(sec) {
    this.adminSection = sec;
    this.navigate(`admin-portal/${sec}`);
  }

  setLanguage(lang) {
    this.currentLanguage = lang;
    const store = window.cwsaStore;
    const donor = store.getCurrentDonor();
    if (donor) {
      store.updateDonor(donor.id, { preferredLanguage: lang });
    }
    this.showToast(`Language preference switched to ${lang}`, "info");
    this.render();
  }

  render() {
    const mainContent = document.getElementById("main-content");
    if (!mainContent) return;

    // Update active nav links
    this.updateNavLinks();

    let html = "";
    if (this.currentRole === "donor") {
      html = window.CWSA_DONOR.renderDashboard(this.donorTab);
    } else if (this.currentRole === "admin") {
      html = window.CWSA_ADMIN.renderAdmin(this.adminSection);
    } else {
      // Public pages
      switch (this.currentRoute) {
        case "about":
          html = window.CWSA_PUBLIC.renderAbout();
          break;
        case "projects":
          html = window.CWSA_PUBLIC.renderProjects();
          break;
        case "impact":
          html = window.CWSA_PUBLIC.renderImpact();
          break;
        case "become-donor":
          html = window.CWSA_PUBLIC.renderBecomeDonor(this.preSelectedProjectId);
          this.preSelectedProjectId = null;
          break;
        case "campaigns":
          html = window.CWSA_PUBLIC.renderCampaigns();
          break;
        case "volunteer":
          html = window.CWSA_PUBLIC.renderVolunteer();
          break;
        case "contact":
          html = window.CWSA_PUBLIC.renderContact();
          break;
        case "faq":
          html = window.CWSA_PUBLIC.renderFAQ();
          break;
        case "home":
        default:
          html = window.CWSA_PUBLIC.renderHome();
          break;
      }
    }

    mainContent.innerHTML = html;
  }

  updateNavLinks() {
    const rolePills = document.querySelectorAll(".role-pill");
    rolePills.forEach(pill => {
      if (pill.dataset.role === this.currentRole) {
        pill.classList.add("bg-emerald-800", "text-white", "shadow-sm");
        pill.classList.remove("text-slate-600", "hover:bg-slate-100");
      } else {
        pill.classList.remove("bg-emerald-800", "text-white", "shadow-sm");
        pill.classList.add("text-slate-600", "hover:bg-slate-100");
      }
    });

    const publicLinks = document.querySelectorAll(".public-nav-link");
    publicLinks.forEach(link => {
      if (link.dataset.route === this.currentRoute && this.currentRole === "public") {
        link.classList.add("text-emerald-700", "font-bold");
        link.classList.remove("text-slate-600");
      } else {
        link.classList.remove("text-emerald-700", "font-bold");
        link.classList.add("text-slate-600");
      }
    });
  }

  // --- Actions & Form Handlers ---
  quickDonateToProject(projectId) {
    this.preSelectedProjectId = projectId;
    this.navigate("become-donor");
  }

  quickDonateToCampaign(campaignId) {
    const camp = window.cwsaStore.getCampaignById(campaignId);
    if (camp && camp.relatedProjectId) {
      this.preSelectedProjectId = camp.relatedProjectId;
    }
    this.navigate("become-donor");
  }

  setDonationAmount(amt) {
    const input = document.getElementById("custom-donation-amount");
    if (input) input.value = amt;
    document.querySelectorAll(".amt-btn").forEach(btn => {
      btn.classList.remove("bg-emerald-50", "border-emerald-600");
    });
    if (event && event.target) {
      event.target.classList.add("bg-emerald-50", "border-emerald-600");
    }
  }

  readSelectedFile(file) {
    return new Promise((resolve) => {
      if (!file) {
        resolve(null);
        return;
      }
      const sizeKb = file.size < 1024 ? `${file.size} B` : file.size < 1024 * 1024 ? `${Math.round(file.size / 1024)} KB` : `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
      const objectUrl = URL.createObjectURL(file);

      // Persist files up to 450 KB directly in localStorage; keep larger files in session objectUrl cache
      if (file.size <= 450 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          resolve({
            fileName: file.name,
            fileSize: sizeKb,
            fileType: file.type || "application/octet-stream",
            fileDataUrl: reader.result,
            objectUrl
          });
        };
        reader.onerror = () => {
          resolve({
            fileName: file.name,
            fileSize: sizeKb,
            fileType: file.type || "application/octet-stream",
            fileDataUrl: null,
            objectUrl
          });
        };
        reader.readAsDataURL(file);
      } else {
        resolve({
          fileName: file.name,
          fileSize: sizeKb,
          fileType: file.type || "application/octet-stream",
          fileDataUrl: null,
          objectUrl
        });
      }
    });
  }

  async handleDonorRegistration(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;

    const fullName = form.fullName.value;
    const email = form.email.value;
    const mobile = form.mobile.value;
    const cityState = form.cityState.value.split(",");
    const city = cityState[0]?.trim() || "Dehradun";
    const state = cityState[1]?.trim() || "Uttarakhand";
    const donorType = form.donorType.value;
    const preferredLanguage = form.preferredLanguage.value;

    const amount = Number(form.amount.value);
    const projectId = form.projectId.value;
    const paymentMethod = form.paymentMethod.value;
    const donationType = form.donationType.value;
    const isRecurring = donationType === "recurring";
    const recurrenceFrequency = isRecurring ? form.recurrenceFrequency?.value || "Monthly" : "One-time";

    const interests = {
      species: [],
      tigerConservation: form.interest_tiger?.checked || false,
      elephantConservation: form.interest_elephant?.checked || false,
      forestProtection: form.interest_forest?.checked || false,
      wildlifeResearch: form.interest_research?.checked || false,
      volunteerInterest: form.interest_volunteer?.checked || false,
      receiveProjectUpdates: form.interest_updates?.checked !== false
    };
    if (interests.tigerConservation) interests.species.push("Bengal Tiger");
    if (interests.elephantConservation) interests.species.push("Asian Elephant");
    if (interests.forestProtection) interests.species.push("Forest Protection");
    if (interests.wildlifeResearch) interests.species.push("Wildlife Research");

    // 1. Create or Find Donor
    let donor = store.state.donors.find(d => d.email.toLowerCase() === email.toLowerCase());
    if (!donor) {
      donor = store.addDonor({
        fullName,
        email,
        mobile,
        city,
        state,
        donorType,
        preferredLanguage,
        interests,
        preferredContactMethod: "Email"
      });
    }

    // 1b. Optional Supporting Document Capture -> Logged directly in CWS Management
    const docType = form.documentType?.value || "";
    const docNumber = (form.documentNumber?.value || "").trim();
    const docNotes = (form.documentNotes?.value || "").trim();
    const docFile = form.documentFile?.files?.[0] || null;

    if (docType || docNumber || docFile) {
      const fileMeta = await this.readSelectedFile(docFile);
      const savedDoc = store.addDonorDocument({
        donorId: donor.id,
        donorName: donor.fullName,
        donorEmail: donor.email,
        donorType: donor.donorType,
        documentType: docType || "Other Supporting Document",
        documentTitle: `${docType || "Supporting Document"} (Submitted with Donation)`,
        documentNumber: docNumber || "N/A",
        fileName: fileMeta?.fileName || "metadata-record-only",
        fileSize: fileMeta?.fileSize || "Metadata",
        fileType: fileMeta?.fileType || "",
        fileDataUrl: fileMeta?.fileDataUrl || null,
        notes: docNotes,
        source: "Donation Form",
        status: "Pending Review"
      });
      if (fileMeta?.objectUrl && savedDoc?.id) {
        this.sessionFileUrls[savedDoc.id] = fileMeta.objectUrl;
      }
      this.showToast(`Document ${savedDoc.id} (${savedDoc.documentType}) logged in CWS Management!`, "info");
    }

    // 2. Set current donor session
    store.setCurrentDonor(donor.id);

    const donationData = {
      donor,
      amount,
      projectId,
      paymentMethod,
      isRecurring,
      recurrenceFrequency
    };

    if (paymentMethod === "UPI") {
      this.pendingDonationData = donationData;
      this.showUpiPaymentModal(donationData);
    } else {
      this.finalizeDonation(donationData);
    }
  }

  showUpiPaymentModal(data) {
    const store = window.cwsaStore;
    const upiId = store.getMerchantUpi();
    const beneficiary = store.state.organization?.beneficiaryName || "CWSA Wildlife Sanctuary";
    const amount = data.amount;

    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(beneficiary)}&am=${amount}&cu=INR&tn=CWSA+Wildlife+Donation`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiUri)}`;

    const modalHtml = `
      <div id="upi-payment-modal" class="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-emerald-500/30 overflow-hidden my-8 animate-fade-in p-6 sm:p-8 space-y-5 text-center">
          
          <div class="flex justify-between items-center border-b border-slate-100 pb-3">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm font-bold">₹</span>
              <h3 class="font-bold text-slate-900 text-base">Pay via Any UPI App</h3>
            </div>
            <button onclick="document.getElementById('upi-payment-modal').remove()" class="text-slate-400 hover:text-slate-700">✕</button>
          </div>

          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
            <span class="text-xs text-emerald-800 font-bold uppercase">Contribution Amount</span>
            <div class="text-3xl font-black text-emerald-950">₹ ${amount.toLocaleString()}.00</div>
            <p class="text-[11px] text-slate-500">Scan using PhonePe, Google Pay, Paytm, or BHIM</p>
          </div>

          <!-- Dynamic Scannable QR Code -->
          <div class="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <img id="upi-qr-image" src="${qrUrl}" alt="UPI QR Code" class="w-48 h-48 rounded-xl shadow border border-slate-200 bg-white p-2"/>
            <span class="text-[10px] text-slate-400 mt-2 font-mono">Scan directly with your phone's camera</span>
          </div>

          <!-- Configurable Receiving UPI ID -->
          <div class="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-left text-xs space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-[10px] text-slate-500 font-bold uppercase">Receiving UPI Account:</span>
              <button type="button" onclick="app.promptChangeUpiId()" class="text-emerald-700 hover:text-emerald-800 font-bold text-[11px] underline">
                ✏️ Set My UPI / Phone
              </button>
            </div>
            <p class="font-mono font-bold text-slate-900 text-xs" id="active-upi-id-display">${upiId}</p>
            <p class="text-[10px] text-slate-400">All scanned money transfers directly to this account.</p>
          </div>

          <!-- Mobile Direct Link -->
          <a href="${upiUri}" class="block sm:hidden w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition">
            📲 Tap to Pay in Installed UPI App
          </a>

          <!-- Confirmation Action -->
          <button type="button" onclick="app.confirmUpiPayment()" class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl text-sm shadow-lg shadow-emerald-600/30 transition uppercase tracking-wider">
            I Have Paid & Verify
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  promptChangeUpiId() {
    const store = window.cwsaStore;
    const current = store.getMerchantUpi();
    const newUpi = prompt("Enter your personal Phone Number or UPI ID to receive the money (e.g. 9820011223@ybl, yourname@okhdfcbank, 9820011223@paytm):", current);
    
    if (newUpi && newUpi.trim()) {
      store.setMerchantUpi(newUpi.trim());
      const display = document.getElementById("active-upi-id-display");
      if (display) display.textContent = newUpi.trim();

      // Refresh QR code
      const qrImg = document.getElementById("upi-qr-image");
      if (qrImg && this.pendingDonationData) {
        const upiUri = `upi://pay?pa=${encodeURIComponent(newUpi.trim())}&pn=Wildlife+Beneficiary&am=${this.pendingDonationData.amount}&cu=INR&tn=Donation`;
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiUri)}`;
      }

      this.showToast(`Receiving UPI set to: ${newUpi.trim()}`, "success");
    }
  }

  confirmUpiPayment() {
    document.getElementById("upi-payment-modal")?.remove();
    if (this.pendingDonationData) {
      this.finalizeDonation(this.pendingDonationData);
      this.pendingDonationData = null;
    }
  }

  finalizeDonation(donationData) {
    const store = window.cwsaStore;
    const { donor, amount, projectId, paymentMethod, isRecurring, recurrenceFrequency } = donationData;
    const targetProj = store.getProjectById(projectId);
    const purpose = targetProj ? targetProj.title : "General Wildlife Conservation Fund";

    const donation = store.addDonation({
      donorId: donor.id,
      donorName: donor.fullName,
      donorEmail: donor.email,
      amount,
      projectId,
      paymentMethod,
      donationPurpose: purpose,
      isRecurring,
      recurrenceFrequency
    });

    this.showToast(`Thank you, ${donor.fullName}! ₹${amount.toLocaleString()} successfully received.`, "success");

    // Open Authenticated Tax Exemption Receipt immediately
    setTimeout(() => {
      window.CWSA_RECEIPTS.renderReceiptModal(donation.id);
    }, 400);

    // Switch view to Donor Dashboard
    this.navigate("donor-portal/overview");
  }

  handleVolunteerRegistration(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;

    const checkedSkills = Array.from(form.querySelectorAll("input[name='skills']:checked")).map(cb => cb.value);

    const newVol = store.addVolunteer({
      fullName: form.fullName.value,
      email: form.email.value,
      phone: form.phone.value,
      occupation: form.occupation.value,
      preferredRegion: form.preferredRegion.value,
      availability: form.availability.value,
      skills: checkedSkills
    });

    this.showToast(`Application submitted! Reference: ${newVol.id}. Field coordinators will contact you within 48h.`, "success");
    form.reset();
  }

  handleContactSubmit(event) {
    event.preventDefault();
    this.showToast("Inquiry received! Our conservation communications cell will respond within 24 hours.", "success");
    event.target.reset();
  }

  handleUpdateDonorProfile(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;
    const donor = store.getCurrentDonor();

    store.updateDonor(donor.id, {
      fullName: form.fullName.value,
      email: form.email.value,
      mobile: form.mobile.value,
      preferredLanguage: form.preferredLanguage.value,
      interests: {
        ...donor.interests,
        tigerConservation: form.tiger.checked,
        elephantConservation: form.elephant.checked,
        forestProtection: form.forest.checked,
        wildlifeResearch: form.research.checked
      }
    });

    this.showToast("Profile details and conservation preferences updated!", "success");
  }

  handleUpdatePreferences(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;
    const donor = store.getCurrentDonor();

    store.updateDonor(donor.id, {
      relationship: {
        ...donor.relationship,
        preferredContactMethod: form.preferredContact.value
      }
    });

    this.showToast("Communication frequency settings saved!", "success");
  }

  handleFeedbackSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;
    const donor = store.getCurrentDonor();

    const newFdb = store.addFeedback({
      donorId: donor.id,
      donorName: donor.fullName,
      communicationSatisfaction: form.commSat.value,
      impactUnderstanding: form.impactUnderstood.value,
      suggestedImprovements: form.improvements.value,
      wouldSupportAnotherProject: form.supportAnother.value === "yes",
      rawComments: form.rawComments.value
    });

    this.showToast(`Feedback recorded and classified by AI Agent 3 as '${newFdb.category}'!`, "success");
    form.reset();
    this.setDonorTab("overview");
  }

  // --- Admin Specific Operations ---
  switchAdminUser(userId) {
    window.cwsaStore.setCurrentUser(userId);
    const user = window.cwsaStore.getCurrentUser();
    this.showToast(`Switched staff session to: ${user.name} (${user.role})`, "info");
    this.render();
  }

  approveVolunteer(volId) {
    window.cwsaStore.updateVolunteerStatus(volId, "Approved");
    this.showToast(`Volunteer ${volId} approved and deployed to field task force!`, "success");
    this.render();
  }

  quickTriggerFollowUp(donorId) {
    const store = window.cwsaStore;
    const donor = store.getDonorById(donorId);
    if (!donor) return;

    store.recordEmailDispatch({
      to: donor.email,
      recipientName: donor.fullName,
      subject: `CWSA Impact Update: Special Follow-up for ${donor.fullName}`,
      templateCode: "FIELD_DISPATCH",
      status: "Delivered",
      openRate: "Sent immediately"
    });

    store.updateDonor(donorId, {
      relationship: {
        ...donor.relationship,
        lastCommunicationDate: new Date().toISOString().split("T")[0],
        followUpDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split("T")[0]
      }
    });

    this.showToast(`Follow-up check-in sent to ${donor.fullName}! Next follow-up rescheduled in 30 days.`, "success");
    this.render();
  }

  sendCohortBroadcast(cohortName) {
    this.showToast(`Broadcast update scheduled for all donors in cohort: "${cohortName}"`, "success");
  }

  filterDonorTable() {
    const search = (document.getElementById("donor-search-input")?.value || "").toLowerCase();
    const type = document.getElementById("donor-type-filter")?.value || "";
    const rows = document.querySelectorAll(".donor-row");

    rows.forEach(r => {
      const name = r.dataset.name || "";
      const dType = r.dataset.type || "";
      const matchesSearch = !search || name.includes(search);
      const matchesType = !type || dType === type;
      r.style.display = matchesSearch && matchesType ? "" : "none";
    });
  }

  handleAdminAIQuery(event) {
    event.preventDefault();
    const input = document.getElementById("admin-ai-input");
    const output = document.getElementById("admin-ai-output");
    if (!input || !output) return;

    const query = input.value;
    if (!query.trim()) return;

    const result = window.CWSA_AI.adminAssistant.queryDatabase(query);
    output.classList.remove("hidden");

    let tableHtml = "";
    if (result.detailType === "DONOR_LIST" && result.data) {
      tableHtml = `
        <div class="mt-3 overflow-x-auto border-t border-slate-700 pt-2">
          <table class="w-full text-left text-[11px]">
            <tr class="text-slate-400 font-bold border-b border-slate-700">
              <th class="p-1">Name</th><th class="p-1">Type</th><th class="p-1">Total Given</th><th class="p-1">Follow-up</th>
            </tr>
            ${result.data.map(d => `
              <tr class="border-b border-slate-800">
                <td class="p-1 font-bold text-white">${d.fullName}</td>
                <td class="p-1 text-slate-300">${d.donorType}</td>
                <td class="p-1 text-emerald-400 font-mono">₹${(d.relationship?.totalContribution || 0).toLocaleString()}</td>
                <td class="p-1 text-amber-300 font-mono">${d.relationship?.followUpDate || 'None'}</td>
              </tr>
            `).join('')}
          </table>
        </div>
      `;
    } else if (result.detailType === "CAMPAIGN_LIST" && result.data) {
      tableHtml = `
        <div class="mt-3 overflow-x-auto border-t border-slate-700 pt-2">
          <table class="w-full text-left text-[11px]">
            <tr class="text-slate-400 font-bold border-b border-slate-700">
              <th class="p-1">Campaign</th><th class="p-1">Raised</th><th class="p-1">Target</th><th class="p-1">Donors</th>
            </tr>
            ${result.data.map(c => `
              <tr class="border-b border-slate-800">
                <td class="p-1 font-bold text-white">${c.title}</td>
                <td class="p-1 text-emerald-400 font-mono">₹${(c.raisedAmount || 0).toLocaleString()}</td>
                <td class="p-1 text-slate-400 font-mono">₹${c.targetAmount.toLocaleString()}</td>
                <td class="p-1 text-amber-300">${c.donorCount}</td>
              </tr>
            `).join('')}
          </table>
        </div>
      `;
    } else if (result.detailType === "DOCUMENT_LIST" && result.data) {
      tableHtml = `
        <div class="mt-3 overflow-x-auto border-t border-slate-700 pt-2">
          <table class="w-full text-left text-[11px]">
            <tr class="text-slate-400 font-bold border-b border-slate-700">
              <th class="p-1">Doc ID</th><th class="p-1">Donor</th><th class="p-1">Type</th><th class="p-1">Ref No</th><th class="p-1">Status</th>
            </tr>
            ${result.data.map(doc => `
              <tr class="border-b border-slate-800">
                <td class="p-1 font-mono text-slate-300">${doc.id}</td>
                <td class="p-1 font-bold text-white">${doc.donorName}</td>
                <td class="p-1 text-slate-300">${doc.documentType}</td>
                <td class="p-1 font-mono text-emerald-400">${doc.documentNumber}</td>
                <td class="p-1 text-amber-300 font-bold">${doc.status}</td>
              </tr>
            `).join('')}
          </table>
        </div>
      `;
    }

    output.innerHTML = `
      <div class="space-y-2">
        <p class="text-white text-sm leading-relaxed">${result.answer}</p>
        ${tableHtml}
        ${result.suggestedFollowUp ? `
          <div class="pt-2 text-[11px] text-slate-400 flex items-center gap-1.5">
            <span>💡 Suggested Next Query:</span>
            <button onclick="document.getElementById('admin-ai-input').value = '${result.suggestedFollowUp}'; app.handleAdminAIQuery(event);" class="text-emerald-400 hover:underline">
              "${result.suggestedFollowUp}"
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // --- Modals ---
  showProjectModal(projectId) {
    const proj = window.cwsaStore.getProjectById(projectId);
    if (!proj) return;

    const modal = `
      <div id="general-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-fade-in p-6 sm:p-8 space-y-6">
          <div class="flex justify-between items-start">
            <div>
              <span class="text-xs font-bold text-emerald-700 uppercase">${proj.category}</span>
              <h2 class="text-xl font-bold text-slate-900 mt-0.5">${proj.title}</h2>
              <p class="text-xs text-slate-500">📍 ${proj.location} &bull; Lead: ${proj.leadBiologist}</p>
            </div>
            <button onclick="document.getElementById('general-modal').remove()" class="p-2 text-slate-400 hover:text-slate-700">
              ✕
            </button>
          </div>

          <p class="text-xs text-slate-600 leading-relaxed">${proj.description}</p>

          <div class="space-y-3">
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">Verified Biological Dispatches</h4>
            ${(proj.verifiedUpdates || []).map(u => `
              <div class="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs space-y-1">
                <div class="flex justify-between font-bold text-emerald-950">
                  <span>${u.title}</span>
                  <span class="font-mono text-[10px] text-emerald-700">${u.date}</span>
                </div>
                <p class="text-slate-600">${u.content}</p>
                <div class="text-[10px] text-emerald-800 font-mono pt-0.5">Evidence: ${u.evidenceUrl}</div>
              </div>
            `).join('')}
          </div>

          <div class="flex gap-3 pt-2">
            <button onclick="document.getElementById('general-modal').remove(); app.quickDonateToProject('${proj.id}')" class="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition">
              Donate to this Project
            </button>
            <button onclick="document.getElementById('general-modal').remove()" class="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition">
              Close
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
  }

  showAddVerifiedUpdateModal(projectId) {
    const proj = window.cwsaStore.getProjectById(projectId);
    if (!proj) return;

    const modal = `
      <div id="general-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-fade-in text-xs">
          <div class="flex justify-between items-center">
            <h3 class="font-bold text-base text-slate-900">Add Verified Field Dispatch</h3>
            <button onclick="document.getElementById('general-modal').remove()" class="text-slate-400 hover:text-slate-700">✕</button>
          </div>
          <p class="text-slate-500">Attach field observation for: <strong>${proj.title}</strong></p>

          <form onsubmit="app.handleAddVerifiedUpdateSubmit(event, '${projectId}')" class="space-y-3">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Dispatch Title *</label>
              <input type="text" name="title" required placeholder="e.g. AI Trap logs 4 adult tigers in northern ridge" class="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Reporting Officer / Author *</label>
              <input type="text" name="author" required value="Field Officer R. S. Negi" class="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Detailed Field Log *</label>
              <textarea name="content" rows="3" required placeholder="Describe coordinates, biological species behavior, or anti-poaching patrol outcome..." class="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Camera Trap or GPS Telemetry Evidence Ref</label>
              <input type="text" name="evidenceUrl" value="Camera Trap Station #CT-2026-${Math.floor(100+Math.random()*900)}" class="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>
            <button type="submit" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition mt-2">
              Publish Certified Field Update
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
  }

  handleAddVerifiedUpdateSubmit(event, projectId) {
    event.preventDefault();
    const form = event.target;
    window.cwsaStore.addProjectVerifiedUpdate(projectId, {
      title: form.title.value,
      author: form.author.value,
      content: form.content.value,
      evidenceUrl: form.evidenceUrl.value
    });

    document.getElementById("general-modal")?.remove();
    this.showToast("Verified biological field dispatch published to donor feed!", "success");
    this.render();
  }

  showRecordOfflineDonationModal() {
    const store = window.cwsaStore;
    const donors = store.getDonors();
    const projects = store.getProjects();

    const modal = `
      <div id="general-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-fade-in text-xs">
          <div class="flex justify-between items-center">
            <h3 class="font-bold text-base text-slate-900">Record Offline / Cheque Donation</h3>
            <button onclick="document.getElementById('general-modal').remove()" class="text-slate-400 hover:text-slate-700">✕</button>
          </div>
          <form onsubmit="app.handleRecordOfflineDonation(event)" class="space-y-3">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Select Donor</label>
              <select name="donorId" class="w-full px-3 py-2 border rounded-xl outline-none">
                ${donors.map(d => `<option value="${d.id}">${d.fullName} (${d.email})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Amount (INR) *</label>
              <input type="number" name="amount" required min="1" value="1" class="w-full px-3 py-2 border rounded-xl font-bold outline-none"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Payment Method</label>
              <select name="paymentMethod" class="w-full px-3 py-2 border rounded-xl outline-none">
                <option value="Cheque / Wire Transfer">Cheque / Wire Transfer</option>
                <option value="Direct Bank NEFT/RTGS">Direct Bank NEFT/RTGS</option>
                <option value="Corporate CSR Grant">Corporate CSR Grant</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Allocated Project</label>
              <select name="projectId" class="w-full px-3 py-2 border rounded-xl outline-none">
                ${projects.map(p => `<option value="${p.id}">${p.title}</option>`).join('')}
              </select>
            </div>
            <button type="submit" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition mt-2">
              Record & Generate 80G Receipt
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
  }

  handleRecordOfflineDonation(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;
    const donor = store.getDonorById(form.donorId.value);

    const donation = store.addDonation({
      donorId: donor.id,
      donorName: donor.fullName,
      donorEmail: donor.email,
      amount: form.amount.value,
      paymentMethod: form.paymentMethod.value,
      projectId: form.projectId.value,
      donationPurpose: "Frontline Anti-Poaching Equipment & Rations",
      isRecurring: false
    });

    document.getElementById("general-modal")?.remove();
    this.showToast(`Donation recorded! 80G receipt #${donation.receiptNumber} generated.`, "success");
    this.render();
  }

  showNewDonorModal() {
    this.navigate("become-donor");
  }

  showNewCampaignModal() {
    alert("Campaign creator loaded. For demo, campaigns are actively tracked in data store.");
  }

  showNewProjectModal() {
    alert("Project deployment wizard loaded. New sanctuary biomes can be registered.");
  }

  viewDonorDetailsModal(donorId) {
    const store = window.cwsaStore;
    const donor = store.getDonorById(donorId);
    if (!donor) return;
    const donorDocs = store.getDocumentsByDonor(donor.id);

    const modal = `
      <div id="general-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-fade-in text-xs my-8">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="font-bold text-base text-slate-900">${donor.fullName}</h3>
              <p class="text-slate-500 font-mono">${donor.id} &bull; ${donor.donorType}</p>
            </div>
            <button onclick="document.getElementById('general-modal').remove()" class="text-slate-400 hover:text-slate-700">✕</button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
            <p><strong>Email:</strong> ${donor.email}</p>
            <p><strong>Mobile:</strong> ${donor.mobile || 'N/A'}</p>
            <p><strong>Location:</strong> ${donor.city}, ${donor.state}</p>
            <p><strong>Total Given:</strong> ₹${(donor.relationship?.totalContribution || 0).toLocaleString()}</p>
            <p><strong>Engagement Score:</strong> <span class="font-bold text-emerald-800">${donor.engagementScore}/100</span></p>
            <p><strong>Preferred Language:</strong> ${donor.preferredLanguage}</p>
            <p class="sm:col-span-2"><strong>Staff Relationship Notes:</strong> <em class="text-slate-600">${donor.relationship?.notes || 'None'}</em></p>
          </div>

          <!-- Donor Documents Section inside Profile Modal -->
          <div class="space-y-2 pt-1">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Submitted Documents & KYC (${donorDocs.length})</h4>
              <button onclick="document.getElementById('general-modal').remove(); app.showAdminUploadDocumentModal('${donor.id}')" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-lg text-[11px]">
                + Add Document
              </button>
            </div>
            ${donorDocs.length === 0 ? `
              <p class="p-3 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-slate-400 text-center">No documents recorded for this donor yet.</p>
            ` : `
              <div class="space-y-2 max-h-48 overflow-y-auto pr-1">
                ${donorDocs.map(doc => `
                  <div class="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="font-bold text-slate-800 truncate">${doc.documentType}</span>
                        <span class="px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                          doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                          doc.status === 'Needs Correction' ? 'bg-rose-100 text-rose-800' :
                          'bg-amber-100 text-amber-800'
                        }">${doc.status}</span>
                      </div>
                      <div class="text-[10px] text-slate-500 font-mono truncate">Ref: ${doc.documentNumber} &bull; ${doc.fileName}</div>
                    </div>
                    <button onclick="document.getElementById('general-modal').remove(); app.inspectDocumentModal('${doc.id}', true)" class="px-2.5 py-1 bg-slate-900 text-white font-bold rounded-lg text-[10px] shrink-0">
                      Inspect
                    </button>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <div class="pt-3 border-t flex gap-2">
            <button onclick="window.cwsaStore.setCurrentDonor('${donor.id}'); document.getElementById('general-modal').remove(); app.setRole('donor');" class="flex-1 py-2.5 bg-emerald-600 text-white font-bold rounded-xl transition">
              Simulate Login as this Donor
            </button>
            <button onclick="document.getElementById('general-modal').remove()" class="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl">
              Close
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
  }

  // --- Donor Document Management Handlers ---
  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  async handleDonorDocumentUpload(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;
    const donor = store.getCurrentDonor();
    if (!donor) return;

    const file = form.documentFile?.files?.[0] || null;
    const fileMeta = await this.readSelectedFile(file);

    const savedDoc = store.addDonorDocument({
      donorId: donor.id,
      donorName: donor.fullName,
      donorEmail: donor.email,
      donorType: donor.donorType,
      documentType: form.documentType.value,
      documentTitle: form.documentTitle.value.trim(),
      documentNumber: form.documentNumber.value.trim(),
      fileName: fileMeta?.fileName || "metadata-record-only",
      fileSize: fileMeta?.fileSize || "Metadata",
      fileType: fileMeta?.fileType || "",
      fileDataUrl: fileMeta?.fileDataUrl || null,
      notes: form.notes.value.trim(),
      source: "Donor Portal",
      status: "Pending Review"
    });

    if (fileMeta?.objectUrl && savedDoc?.id) {
      this.sessionFileUrls[savedDoc.id] = fileMeta.objectUrl;
    }

    this.showToast(`Document ${savedDoc.id} uploaded and sent to CWS Management for verification!`, "success");
    form.reset();
  }

  showAdminUploadDocumentModal(preSelectedDonorId = null) {
    const store = window.cwsaStore;
    const donors = store.getDonors();

    const modal = `
      <div id="general-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-fade-in text-xs my-8">
          <div class="flex justify-between items-center border-b pb-3">
            <div>
              <h3 class="font-bold text-base text-slate-900">Log / Upload Donor Document</h3>
              <p class="text-slate-500">Archive KYC, PAN, CSR letters, or offline payment proofs in CWS Management.</p>
            </div>
            <button onclick="document.getElementById('general-modal').remove()" class="text-slate-400 hover:text-slate-700">✕</button>
          </div>

          <form onsubmit="app.handleAdminDocumentUpload(event)" class="space-y-3">
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Select Donor *</label>
              <select name="donorId" required class="w-full px-3 py-2 border rounded-xl outline-none bg-white">
                ${donors.map(d => `<option value="${d.id}" ${preSelectedDonorId === d.id ? 'selected' : ''}>${d.fullName} (${d.id} - ${d.donorType})</option>`).join('')}
              </select>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Document Type *</label>
                <select name="documentType" required class="w-full px-3 py-2 border rounded-xl outline-none bg-white">
                  <option value="PAN Card">PAN Card</option>
                  <option value="Aadhaar / Govt ID">Aadhaar / Govt ID</option>
                  <option value="CSR Compliance / Board Resolution">CSR Compliance / Board Resolution</option>
                  <option value="Payment / Bank UTR Proof">Payment / Bank UTR Proof</option>
                  <option value="MoU / Conservation Easement">MoU / Conservation Easement</option>
                  <option value="Other Supporting Document">Other Supporting Document</option>
                </select>
              </div>
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Document / ID / Ref No. *</label>
                <input type="text" name="documentNumber" required placeholder="e.g. ABCPV4821K" class="w-full px-3 py-2 border rounded-xl font-mono outline-none"/>
              </div>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Document Title *</label>
              <input type="text" name="documentTitle" required placeholder="e.g. Verified PAN Copy Received via Email" class="w-full px-3 py-2 border rounded-xl outline-none"/>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Initial Verification Status</label>
                <select name="status" class="w-full px-3 py-2 border rounded-xl outline-none bg-white">
                  <option value="Verified">Verified (Approved by Staff)</option>
                  <option value="Pending Review">Pending Review</option>
                  <option value="Needs Correction">Needs Correction</option>
                </select>
              </div>
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Attach File (Optional)</label>
                <input type="file" name="documentFile" accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.doc,.docx" class="w-full px-2 py-1.5 border rounded-xl text-[11px] bg-slate-50"/>
              </div>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Donor Notes / Context</label>
              <input type="text" name="notes" placeholder="e.g. Handed over at Dehradun Sanctuary office" class="w-full px-3 py-2 border rounded-xl outline-none"/>
            </div>
            <div>
              <label class="block font-bold text-slate-700 uppercase mb-1">Staff Verification Remarks</label>
              <input type="text" name="staffRemarks" placeholder="e.g. Checked original copy and matched with donor ledger" class="w-full px-3 py-2 border rounded-xl outline-none"/>
            </div>
            <button type="submit" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition mt-2">
              Save Document to CWS Management
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
  }

  async handleAdminDocumentUpload(event) {
    event.preventDefault();
    const form = event.target;
    const store = window.cwsaStore;
    const donor = store.getDonorById(form.donorId.value);
    if (!donor) return;

    const file = form.documentFile?.files?.[0] || null;
    const fileMeta = await this.readSelectedFile(file);

    const savedDoc = store.addDonorDocument({
      donorId: donor.id,
      donorName: donor.fullName,
      donorEmail: donor.email,
      donorType: donor.donorType,
      documentType: form.documentType.value,
      documentTitle: form.documentTitle.value.trim(),
      documentNumber: form.documentNumber.value.trim(),
      fileName: fileMeta?.fileName || "staff-logged-record",
      fileSize: fileMeta?.fileSize || "Metadata",
      fileType: fileMeta?.fileType || "",
      fileDataUrl: fileMeta?.fileDataUrl || null,
      notes: form.notes.value.trim(),
      staffRemarks: form.staffRemarks.value.trim(),
      source: "Staff Logged",
      status: form.status.value
    });

    if (fileMeta?.objectUrl && savedDoc?.id) {
      this.sessionFileUrls[savedDoc.id] = fileMeta.objectUrl;
    }

    document.getElementById("general-modal")?.remove();
    this.showToast(`Document ${savedDoc.id} archived for ${donor.fullName}!`, "success");
    if (this.currentRole === "admin") {
      this.setAdminSection("documents");
    }
  }

  inspectDocumentModal(docId, isAdminView = false) {
    const doc = window.cwsaStore.getDocumentById(docId);
    if (!doc) return;

    const fileUrl = this.sessionFileUrls[doc.id] || doc.fileDataUrl || null;
    const isImage = (doc.fileType || "").startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(doc.fileName || "");
    const isPdf = (doc.fileType || "") === "application/pdf" || /\.pdf$/i.test(doc.fileName || "");

    let previewHtml = "";
    if (fileUrl && isImage) {
      previewHtml = `
        <div class="bg-slate-950 rounded-2xl p-3 flex flex-col items-center gap-2">
          <img src="${fileUrl}" alt="${this.escapeHtml(doc.fileName)}" class="max-h-72 rounded-xl object-contain"/>
          <a href="${fileUrl}" download="${this.escapeHtml(doc.fileName)}" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[11px]">
            Download Attached Image
          </a>
        </div>
      `;
    } else if (fileUrl && isPdf) {
      previewHtml = `
        <div class="bg-slate-100 rounded-2xl p-3 space-y-2 border border-slate-200">
          <iframe src="${fileUrl}" class="w-full h-64 rounded-xl bg-white border border-slate-200"></iframe>
          <div class="flex justify-end">
            <a href="${fileUrl}" download="${this.escapeHtml(doc.fileName)}" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[11px]">
              Download PDF File
            </a>
          </div>
        </div>
      `;
    } else if (fileUrl) {
      previewHtml = `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <div>
            <p class="font-bold text-slate-800">${this.escapeHtml(doc.fileName)}</p>
            <p class="text-[11px] text-slate-500">Size: ${this.escapeHtml(doc.fileSize)}</p>
          </div>
          <a href="${fileUrl}" download="${this.escapeHtml(doc.fileName)}" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[11px]">
            Download File
          </a>
        </div>
      `;
    } else {
      previewHtml = `
        <div class="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-1">
          <p class="font-bold text-slate-700">📄 Archived Digital Metadata Record</p>
          <p class="text-[11px] text-slate-500">File Reference: <span class="font-mono">${this.escapeHtml(doc.fileName)}</span> (${this.escapeHtml(doc.fileSize)})</p>
        </div>
      `;
    }

    const modal = `
      <div id="general-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-fade-in text-xs my-8">
          <div class="flex justify-between items-start border-b border-slate-100 pb-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold text-[10px] uppercase">${this.escapeHtml(doc.documentType)}</span>
                <span class="font-mono text-slate-400">${doc.id}</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                  doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                  doc.status === 'Needs Correction' ? 'bg-rose-100 text-rose-800' :
                  'bg-amber-100 text-amber-800'
                }">${doc.status}</span>
              </div>
              <h3 class="font-bold text-base text-slate-900 mt-1">${this.escapeHtml(doc.documentTitle)}</h3>
            </div>
            <button onclick="document.getElementById('general-modal').remove()" class="text-slate-400 hover:text-slate-700 text-base">✕</button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <p><strong>Donor:</strong> ${this.escapeHtml(doc.donorName)} (${doc.donorId})</p>
            <p><strong>Donor Category:</strong> ${this.escapeHtml(doc.donorType)}</p>
            <p><strong>Document / Ref No:</strong> <span class="font-mono font-bold text-slate-900">${this.escapeHtml(doc.documentNumber)}</span></p>
            <p><strong>Submitted On:</strong> ${doc.submittedAt} (${this.escapeHtml(doc.source)})</p>
            ${doc.notes ? `<p class="sm:col-span-2"><strong>Donor Notes:</strong> ${this.escapeHtml(doc.notes)}</p>` : ''}
            ${doc.reviewedBy ? `<p class="sm:col-span-2 text-emerald-900"><strong>Last Reviewed By:</strong> ${this.escapeHtml(doc.reviewedBy)} on ${doc.reviewedAt}</p>` : ''}
            ${doc.staffRemarks && !isAdminView ? `<p class="sm:col-span-2 text-emerald-900"><strong>CWS Management Remarks:</strong> ${this.escapeHtml(doc.staffRemarks)}</p>` : ''}
          </div>

          ${previewHtml}

          ${isAdminView ? `
            <div class="pt-3 border-t border-slate-200 space-y-3">
              <label class="block font-bold text-slate-700 uppercase">CWS Management Verification Remarks</label>
              <input type="text" id="doc-review-remarks" value="${this.escapeHtml(doc.staffRemarks || '')}" placeholder="Add verification note or reason for correction..." class="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-emerald-500"/>
              <div class="flex flex-wrap gap-2">
                <button onclick="app.applyDocumentReview('${doc.id}', 'Verified')" class="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition">
                  ✓ Mark Verified
                </button>
                <button onclick="app.applyDocumentReview('${doc.id}', 'Needs Correction')" class="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition">
                  ⚠ Flag / Needs Correction
                </button>
                <button onclick="document.getElementById('general-modal').remove(); app.deleteDocument('${doc.id}')" class="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl transition">
                  Delete
                </button>
              </div>
            </div>
          ` : `
            <div class="flex justify-end pt-2">
              <button onclick="document.getElementById('general-modal').remove()" class="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl">
                Close
              </button>
            </div>
          `}
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
  }

  applyDocumentReview(docId, status) {
    const remarks = document.getElementById("doc-review-remarks")?.value || "";
    window.cwsaStore.updateDonorDocumentStatus(docId, status, remarks);
    document.getElementById("general-modal")?.remove();
    this.showToast(`Document ${docId} marked as "${status}"!`, status === "Verified" ? "success" : "info");
  }

  verifyDocument(docId) {
    window.cwsaStore.updateDonorDocumentStatus(docId, "Verified", "Verified by CWS Management staff.");
    this.showToast(`Document ${docId} verified and marked compliant!`, "success");
  }

  flagDocument(docId) {
    const doc = window.cwsaStore.getDocumentById(docId);
    const reason = prompt("Enter reason / correction needed from donor:", doc?.staffRemarks || "Please re-upload a clearer copy of the document.");
    if (reason === null) return;
    window.cwsaStore.updateDonorDocumentStatus(docId, "Needs Correction", reason);
    this.showToast(`Document ${docId} flagged for donor correction.`, "info");
  }

  deleteDocument(docId) {
    if (!confirm(`Remove document record ${docId}?`)) return;
    if (this.sessionFileUrls[docId]) {
      URL.revokeObjectURL(this.sessionFileUrls[docId]);
      delete this.sessionFileUrls[docId];
    }
    window.cwsaStore.deleteDonorDocument(docId);
    this.showToast(`Document ${docId} removed.`, "info");
  }

  filterDocumentsTable() {
    const search = (document.getElementById("doc-search-input")?.value || "").toLowerCase();
    const type = document.getElementById("doc-type-filter")?.value || "";
    const status = document.getElementById("doc-status-filter")?.value || "";
    const rows = document.querySelectorAll(".doc-row");

    rows.forEach(r => {
      const blob = r.dataset.search || "";
      const dType = r.dataset.type || "";
      const dStatus = r.dataset.status || "";
      const matchesSearch = !search || blob.includes(search);
      const matchesType = !type || dType === type;
      const matchesStatus = !status || dStatus === status;
      r.style.display = matchesSearch && matchesType && matchesStatus ? "" : "none";
    });
  }

  // --- AI Chatbot Widget (AGENT 1) ---
  initChatbot() {
    this.chatbotOpen = false;
    const trigger = document.getElementById("chatbot-toggle");
    const container = document.getElementById("chatbot-container");
    if (!trigger || !container) return;

    trigger.addEventListener("click", () => {
      this.chatbotOpen = !this.chatbotOpen;
      container.classList.toggle("hidden", !this.chatbotOpen);
    });

    // Seed greeting
    this.renderChatbotMessages();
  }

  toggleChatbot() {
    this.chatbotOpen = !this.chatbotOpen;
    document.getElementById("chatbot-container")?.classList.toggle("hidden", !this.chatbotOpen);
  }

  handleChatbotSubmit(event) {
    event.preventDefault();
    const input = document.getElementById("chatbot-input");
    if (!input || !input.value.trim()) return;

    const userText = input.value.trim();
    input.value = "";

    this.addChatMessage("user", userText);

    // AI Response processing
    setTimeout(() => {
      const resp = window.CWSA_AI.chatbot.processMessage(userText);
      this.addChatMessage("ai", resp.reply, resp.suggestions, resp.actionType, resp.actionLabel, resp.actionParam);
    }, 300);
  }

  addChatMessage(sender, text, suggestions = [], actionType = null, actionLabel = null, actionParam = null) {
    if (!window.CWSA_AI.chatbot.history) window.CWSA_AI.chatbot.history = [];
    window.CWSA_AI.chatbot.history.push({
      sender,
      text,
      suggestions,
      actionType,
      actionLabel,
      actionParam,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    this.renderChatbotMessages();
  }

  renderChatbotMessages() {
    const list = document.getElementById("chatbot-messages");
    if (!list) return;

    const history = window.CWSA_AI.chatbot.history || [];
    if (history.length === 0) {
      // Add initial greeting
      const initResp = window.CWSA_AI.chatbot.processMessage("hello");
      this.addChatMessage("ai", initResp.reply, initResp.suggestions);
      return;
    }

    list.innerHTML = history.map((msg, idx) => `
      <div class="flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1.5 animate-fade-in text-xs">
        <div class="max-w-[85%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'}">
          <div class="whitespace-pre-line leading-relaxed">${msg.text}</div>
          
          ${msg.actionType ? `
            <div class="mt-2 pt-2 border-t border-slate-200">
              <button onclick="app.handleChatbotAction('${msg.actionType}', '${msg.actionParam || ''}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[11px] transition">
                ${msg.actionLabel || 'Proceed'} &rarr;
              </button>
            </div>
          ` : ''}
        </div>
        <span class="text-[9px] text-slate-400 px-1">${msg.time}</span>

        ${msg.suggestions && msg.suggestions.length > 0 && idx === history.length - 1 ? `
          <div class="flex flex-wrap gap-1.5 pt-1">
            ${msg.suggestions.map(s => `
              <button onclick="app.sendSuggestedChat('${s}')" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full text-[10px] font-medium transition">
                ${s}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `).join('');

    list.scrollTop = list.scrollHeight;
  }

  sendSuggestedChat(text) {
    this.addChatMessage("user", text);
    setTimeout(() => {
      const resp = window.CWSA_AI.chatbot.processMessage(text);
      this.addChatMessage("ai", resp.reply, resp.suggestions, resp.actionType, resp.actionLabel, resp.actionParam);
    }, 300);
  }

  handleChatbotAction(actionType, param) {
    this.toggleChatbot();
    switch (actionType) {
      case "NAVIGATE_DONATE":
        this.navigate("become-donor");
        break;
      case "NAVIGATE_PROJECTS":
        this.navigate("projects");
        break;
      case "NAVIGATE_RECEIPTS":
        this.setRole("donor");
        this.setDonorTab("receipts");
        break;
      case "NAVIGATE_DOCUMENTS":
        this.setRole("donor");
        this.setDonorTab("documents");
        break;
      case "NAVIGATE_VOLUNTEER":
        this.navigate("volunteer");
        break;
      case "NAVIGATE_IMPACT":
        this.navigate("impact");
        break;
      case "NAVIGATE_PROJECT_DETAIL":
        this.showProjectModal(param);
        break;
    }
  }

  // --- Forest Ambience Sound Generator (Offline Web Audio API) ---
  toggleForestAmbience() {
    if (this.ambienceActive) {
      if (this.audioCtx) {
        this.audioCtx.close();
        this.audioCtx = null;
      }
      this.ambienceActive = false;
      document.getElementById("ambience-icon").textContent = "🔇";
      document.getElementById("ambience-text").textContent = "Forest Ambience";
      this.showToast("Forest ambience muted.", "info");
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioCtx();
      
      // Buffer for gentle pink noise (wind & rain rustle)
      const bufferSize = this.audioCtx.sampleRate * 2;
      const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      const whiteNoise = this.audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Lowpass filter for deep forest canopy wind
      const filter = this.audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, this.audioCtx.currentTime);

      const gain = this.audioCtx.createGain();
      gain.gain.setValueAtTime(0.35, this.audioCtx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);
      whiteNoise.start(0);

      this.ambienceActive = true;
      document.getElementById("ambience-icon").textContent = "🍃";
      document.getElementById("ambience-text").textContent = "Playing Sanctuary Ambience";
      this.showToast("Playing soothing offline forest canopy ambience 🍃", "success");
    } catch (e) {
      console.warn("Web Audio not supported", e);
      this.showToast("Audio ambience not supported in this browser environment.", "info");
    }
  }

  // --- Toast Notification ---
  showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `p-4 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-3 animate-fade-in max-w-sm ${
      type === "success" ? "bg-emerald-950 text-emerald-100 border-emerald-700" :
      type === "info" ? "bg-slate-900 text-slate-100 border-slate-700" :
      "bg-rose-950 text-rose-100 border-rose-700"
    }`;

    toast.innerHTML = `
      <span>${type === "success" ? "✅" : type === "info" ? "ℹ️" : "⚠️"}</span>
      <div class="flex-1">${message}</div>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-10px)";
      toast.style.transition = "all 0.4s ease";
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }
}

// Instantiate App
document.addEventListener("DOMContentLoaded", () => {
  window.app = new CWSAApp();
});
