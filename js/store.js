/**
 * CWSA - Central State Store & Reactive Business Engine
 * Handles LocalStorage persistence, CRUD, Engagement Score calculation,
 * and Cohort Segmentation.
 */

class CWSAStore {
  constructor() {
    this.storageKey = "CWSA_STATE_V1";
    this.listeners = [];
    this.state = this.loadState();

    // Default active user & donor session for preview/demo
    this.currentDonorId = "DNR-1001";
    this.currentUserId = "USR-001"; // Default: Administrator
  }

  loadState() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed.donorDocuments)) {
          parsed.donorDocuments = JSON.parse(JSON.stringify(CWSA_INITIAL_DATA.donorDocuments || []));
        }
        return parsed;
      }
    } catch (e) {
      console.warn("Failed to read from localStorage, using seed data", e);
    }
    return JSON.parse(JSON.stringify(CWSA_INITIAL_DATA));
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (e) {
      console.warn("localStorage quota reached, storing document metadata without inline binary payloads", e);
      try {
        if (Array.isArray(this.state.donorDocuments)) {
          this.state.donorDocuments = this.state.donorDocuments.map(doc => ({
            ...doc,
            fileDataUrl: doc.fileDataUrl && doc.fileDataUrl.length > 80000 ? null : doc.fileDataUrl
          }));
        }
        localStorage.setItem(this.storageKey, JSON.stringify(this.state));
      } catch (innerErr) {
        console.error("Failed to write to localStorage", innerErr);
      }
    }
    this.notify();
  }

  resetToSeed() {
    this.state = JSON.parse(JSON.stringify(CWSA_INITIAL_DATA));
    this.saveState();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this.state));
  }

  getMerchantUpi() {
    return this.state.organization?.merchantUpiId || "cwsa.wildlife@okhdfcbank";
  }

  setMerchantUpi(upiId, beneficiaryName) {
    if (!this.state.organization) this.state.organization = {};
    this.state.organization.merchantUpiId = upiId;
    if (beneficiaryName) this.state.organization.beneficiaryName = beneficiaryName;
    this.saveState();
  }

  // --- Session Management ---
  getCurrentDonor() {
    return this.state.donors.find(d => d.id === this.currentDonorId) || this.state.donors[0];
  }

  setCurrentDonor(donorId) {
    this.currentDonorId = donorId;
    this.notify();
  }

  getCurrentUser() {
    return this.state.users.find(u => u.id === this.currentUserId) || this.state.users[0];
  }

  setCurrentUser(userId) {
    this.currentUserId = userId;
    this.notify();
  }

  // --- Projects ---
  getProjects() {
    return this.state.projects;
  }

  getProjectById(id) {
    return this.state.projects.find(p => p.id === id);
  }

  addProject(projectData) {
    const newProj = {
      id: `PROJ-${Date.now().toString(36).toUpperCase()}`,
      raisedAmount: 0,
      status: "active",
      milestones: [],
      verifiedUpdates: [],
      ...projectData
    };
    this.state.projects.unshift(newProj);
    this.saveState();
    return newProj;
  }

  addProjectVerifiedUpdate(projectId, updateData) {
    const proj = this.getProjectById(projectId);
    if (!proj) return null;
    const newUpdate = {
      id: `UPD-${Date.now().toString(36).toUpperCase()}`,
      date: new Date().toISOString().split("T")[0],
      verified: true,
      verificationBadge: updateData.verificationBadge || "Verified by CWSA Field Directorate",
      ...updateData
    };
    if (!proj.verifiedUpdates) proj.verifiedUpdates = [];
    proj.verifiedUpdates.unshift(newUpdate);
    this.saveState();
    return newUpdate;
  }

  // --- Campaigns ---
  getCampaigns() {
    return this.state.campaigns;
  }

  getCampaignById(id) {
    return this.state.campaigns.find(c => c.id === id);
  }

  addCampaign(campData) {
    const newCamp = {
      id: `CAMP-${Date.now().toString(36).toUpperCase()}`,
      raisedAmount: 0,
      donorCount: 0,
      status: "Active",
      urgency: "Normal",
      ...campData
    };
    this.state.campaigns.unshift(newCamp);
    this.saveState();
    return newCamp;
  }

  // --- Donors ---
  getDonors() {
    return this.state.donors.map(donor => ({
      ...donor,
      engagementScore: this.calculateEngagementScore(donor)
    }));
  }

  getDonorById(id) {
    const donor = this.state.donors.find(d => d.id === id);
    if (!donor) return null;
    return {
      ...donor,
      engagementScore: this.calculateEngagementScore(donor)
    };
  }

  addDonor(donorInput) {
    const donorId = `DNR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDonor = {
      id: donorId,
      fullName: donorInput.fullName,
      email: donorInput.email,
      mobile: donorInput.mobile || "",
      city: donorInput.city || "Dehradun",
      state: donorInput.state || "Uttarakhand",
      donorType: donorInput.donorType || "Individual",
      preferredLanguage: donorInput.preferredLanguage || "English",
      createdAt: new Date().toISOString().split("T")[0],
      interests: {
        species: donorInput.interests?.species || [],
        tigerConservation: !!donorInput.interests?.tigerConservation,
        elephantConservation: !!donorInput.interests?.elephantConservation,
        forestProtection: !!donorInput.interests?.forestProtection,
        wildlifeResearch: !!donorInput.interests?.wildlifeResearch,
        volunteerInterest: !!donorInput.interests?.volunteerInterest,
        receiveProjectUpdates: donorInput.interests?.receiveProjectUpdates !== false
      },
      relationship: {
        lastCommunicationDate: new Date().toISOString().split("T")[0],
        totalContribution: 0,
        donationCount: 0,
        preferredContactMethod: donorInput.preferredContactMethod || "Email",
        engagementStatus: "New Donor",
        followUpDate: new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString().split("T")[0],
        consentMarketing: donorInput.consentMarketing !== false,
        consentDataSharing: !!donorInput.consentDataSharing,
        notes: donorInput.notes || "Registered via online portal."
      }
    };

    this.state.donors.unshift(newDonor);
    this.saveState();

    // Auto trigger Welcome Email
    this.recordEmailDispatch({
      to: newDonor.email,
      recipientName: newDonor.fullName,
      subject: `Welcome to the Wildlife Guardian Family, ${newDonor.fullName}!`,
      templateCode: "WELCOME_DONOR",
      status: "Delivered",
      openRate: "Sent immediately"
    });

    return newDonor;
  }

  updateDonor(donorId, updates) {
    const index = this.state.donors.findIndex(d => d.id === donorId);
    if (index === -1) return null;
    this.state.donors[index] = {
      ...this.state.donors[index],
      ...updates,
      interests: {
        ...this.state.donors[index].interests,
        ...(updates.interests || {})
      },
      relationship: {
        ...this.state.donors[index].relationship,
        ...(updates.relationship || {})
      }
    };
    this.saveState();
    return this.state.donors[index];
  }

  // --- Donations ---
  getDonations() {
    return this.state.donations;
  }

  getDonationsByDonor(donorId) {
    return this.state.donations.filter(d => d.donorId === donorId);
  }

  addDonation(donationInput) {
    const donationId = `TXN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const receiptNum = `CWSA-80G-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const donation = {
      id: donationId,
      donorId: donationInput.donorId,
      donorName: donationInput.donorName,
      donorEmail: donationInput.donorEmail,
      amount: Number(donationInput.amount),
      currency: "INR",
      donationDate: new Date().toISOString().split("T")[0],
      paymentMethod: donationInput.paymentMethod || "UPI",
      donationPurpose: donationInput.donationPurpose || "General Wildlife Conservation Fund",
      projectId: donationInput.projectId || "PROJ-TIGER-01",
      campaignId: donationInput.campaignId || null,
      isRecurring: !!donationInput.isRecurring,
      recurrenceFrequency: donationInput.isRecurring ? (donationInput.recurrenceFrequency || "Monthly") : "One-time",
      receiptNumber: receiptNum,
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    };

    this.state.donations.unshift(donation);

    // Update Project funds
    if (donation.projectId) {
      const proj = this.getProjectById(donation.projectId);
      if (proj) {
        proj.raisedAmount = (proj.raisedAmount || 0) + donation.amount;
      }
    }

    // Update Campaign funds
    if (donation.campaignId) {
      const camp = this.getCampaignById(donation.campaignId);
      if (camp) {
        camp.raisedAmount = (camp.raisedAmount || 0) + donation.amount;
        camp.donorCount = (camp.donorCount || 0) + 1;
      }
    }

    // Update Donor relationship statistics
    const donor = this.state.donors.find(d => d.id === donation.donorId);
    if (donor) {
      donor.relationship.totalContribution = (donor.relationship.totalContribution || 0) + donation.amount;
      donor.relationship.donationCount = (donor.relationship.donationCount || 0) + 1;
      donor.relationship.lastCommunicationDate = donation.donationDate;
      // Re-evaluate engagement status
      if (donor.relationship.totalContribution >= 50000 || donation.isRecurring) {
        donor.relationship.engagementStatus = "Highly Engaged";
      } else {
        donor.relationship.engagementStatus = "Regular";
      }
    }

    // Record automated 80G tax receipt dispatch
    this.recordEmailDispatch({
      to: donation.donorEmail,
      recipientName: donation.donorName,
      subject: `Your Official 80G Tax Exemption Receipt #${receiptNum}`,
      templateCode: "TAX_RECEIPT_80G",
      status: "Delivered & Logged",
      openRate: "Queued"
    });

    this.saveState();
    return donation;
  }

  // --- Volunteers ---
  getVolunteers() {
    return this.state.volunteers;
  }

  addVolunteer(volInput) {
    const newVol = {
      id: `VOL-${new Date().getFullYear()}-${Math.floor(10 + Math.random() * 90)}`,
      fullName: volInput.fullName,
      email: volInput.email,
      phone: volInput.phone,
      city: volInput.city || "Dehradun",
      state: volInput.state || "Uttarakhand",
      occupation: volInput.occupation || "Wildlife Enthusiast",
      skills: Array.isArray(volInput.skills) ? volInput.skills : [volInput.skills].filter(Boolean),
      preferredRegion: volInput.preferredRegion || "Jim Corbett / Terai Arc",
      availability: volInput.availability || "Weekends Only",
      status: "Under Review",
      assignedProject: volInput.assignedProject || "PROJ-TIGER-01",
      appliedDate: new Date().toISOString().split("T")[0]
    };
    this.state.volunteers.unshift(newVol);
    this.saveState();
    return newVol;
  }

  updateVolunteerStatus(volId, status, assignedProject) {
    const vol = this.state.volunteers.find(v => v.id === volId);
    if (!vol) return null;
    vol.status = status;
    if (assignedProject) vol.assignedProject = assignedProject;
    this.saveState();
    return vol;
  }

  // --- Feedback ---
  getFeedback() {
    return this.state.feedback;
  }

  addFeedback(feedbackInput) {
    // Automated basic category & sentiment heuristic if not explicitly set
    let category = feedbackInput.category || "General Feedback";
    let sentiment = "Neutral";
    const commSat = Number(feedbackInput.communicationSatisfaction || 4);
    const text = (feedbackInput.suggestedImprovements + " " + feedbackInput.rawComments).toLowerCase();

    if (commSat >= 4 && (text.includes("great") || text.includes("love") || text.includes("proud") || text.includes("excellent"))) {
      sentiment = "Positive";
      category = "Positive Feedback";
    } else if (text.includes("call") || text.includes("message") || text.includes("frequency") || text.includes("whatsapp") || text.includes("email")) {
      sentiment = commSat <= 2 ? "Negative" : "Neutral";
      category = "Communication Problems";
    } else if (text.includes("receipt") || text.includes("80g") || text.includes("tax") || text.includes("payment") || text.includes("pin")) {
      sentiment = "Neutral";
      category = "Donation-related Problems";
    } else if (text.includes("suggest") || text.includes("video") || text.includes("prefer") || text.includes("idea")) {
      sentiment = "Positive";
      category = "Suggestions";
    } else if (commSat <= 2 || text.includes("bad") || text.includes("angry") || text.includes("disappointed")) {
      sentiment = "Negative";
      category = "Complaints";
    }

    const newFeedback = {
      id: `FDB-${new Date().getFullYear()}-${Math.floor(10 + Math.random() * 90)}`,
      donorId: feedbackInput.donorId || this.currentDonorId,
      donorName: feedbackInput.donorName || "Anonymous Donor",
      date: new Date().toISOString().split("T")[0],
      communicationSatisfaction: Number(feedbackInput.communicationSatisfaction || 5),
      impactUnderstanding: Number(feedbackInput.impactUnderstanding || 5),
      suggestedImprovements: feedbackInput.suggestedImprovements || "",
      wouldSupportAnotherProject: feedbackInput.wouldSupportAnotherProject !== false,
      rawComments: feedbackInput.rawComments || "",
      category: category,
      sentiment: sentiment,
      staffResolutionStatus: "New Submission - Pending Review"
    };

    this.state.feedback.unshift(newFeedback);
    this.saveState();
    return newFeedback;
  }

  // --- Email & Notifications ---
  getEmailTemplates() {
    return this.state.emailTemplates;
  }

  getEmailLogs() {
    return this.state.emailLogs;
  }

  recordEmailDispatch(log) {
    const newLog = {
      id: `LOG-EM-${Math.floor(1000 + Math.random() * 9000)}`,
      sentAt: new Date().toLocaleString(),
      ...log
    };
    if (!this.state.emailLogs) this.state.emailLogs = [];
    this.state.emailLogs.unshift(newLog);
    this.saveState();
    return newLog;
  }

  // --- Donor Documents & KYC Management ---
  getDonorDocuments() {
    if (!Array.isArray(this.state.donorDocuments)) {
      this.state.donorDocuments = [];
    }
    return this.state.donorDocuments;
  }

  getDocumentsByDonor(donorId) {
    return this.getDonorDocuments().filter(doc => doc.donorId === donorId);
  }

  getDocumentById(docId) {
    return this.getDonorDocuments().find(doc => doc.id === docId) || null;
  }

  addDonorDocument(docInput) {
    if (!Array.isArray(this.state.donorDocuments)) {
      this.state.donorDocuments = [];
    }
    const donor = docInput.donorId ? this.state.donors.find(d => d.id === docInput.donorId) : null;
    const docId = `DOC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}${Math.floor(10 + Math.random() * 89)}`;
    const today = new Date().toISOString().split("T")[0];
    const isStaffVerified = docInput.status === "Verified";
    const currentUser = this.getCurrentUser();

    const newDoc = {
      id: docId,
      donorId: donor ? donor.id : (docInput.donorId || this.currentDonorId),
      donorName: donor ? donor.fullName : (docInput.donorName || "Unknown Donor"),
      donorEmail: donor ? donor.email : (docInput.donorEmail || ""),
      donorType: donor ? donor.donorType : (docInput.donorType || "Individual"),
      documentType: docInput.documentType || "PAN Card",
      documentTitle: docInput.documentTitle || `${docInput.documentType || "Document"} Submission`,
      documentNumber: (docInput.documentNumber || "").trim() || "N/A",
      fileName: docInput.fileName || "metadata-record-only",
      fileSize: docInput.fileSize || "Metadata",
      fileType: docInput.fileType || "",
      fileDataUrl: docInput.fileDataUrl || null,
      submittedAt: today,
      source: docInput.source || "Donor Portal",
      status: docInput.status || "Pending Review",
      reviewedBy: isStaffVerified ? (docInput.reviewedBy || currentUser?.name || "CWSA Admin") : null,
      reviewedAt: isStaffVerified ? today : null,
      notes: (docInput.notes || "").trim(),
      staffRemarks: (docInput.staffRemarks || "").trim()
    };

    this.state.donorDocuments.unshift(newDoc);

    // Log notification when a donor submits a document
    if (newDoc.donorEmail) {
      this.recordEmailDispatch({
        to: newDoc.donorEmail,
        recipientName: newDoc.donorName,
        subject: `Document Received (${newDoc.id}): ${newDoc.documentType}`,
        templateCode: "DONOR_DOCUMENT_ACK",
        status: "Logged in CWS Management",
        openRate: newDoc.status
      });
    }

    this.saveState();
    return newDoc;
  }

  updateDonorDocumentStatus(docId, status, staffRemarks = "", reviewedBy = null) {
    const doc = this.getDocumentById(docId);
    if (!doc) return null;
    const reviewer = reviewedBy || this.getCurrentUser()?.name || "CWSA Directorate";
    doc.status = status;
    if (staffRemarks !== undefined && staffRemarks !== null) {
      doc.staffRemarks = staffRemarks.trim();
    }
    doc.reviewedBy = reviewer;
    doc.reviewedAt = new Date().toISOString().split("T")[0];
    this.saveState();
    return doc;
  }

  deleteDonorDocument(docId) {
    if (!Array.isArray(this.state.donorDocuments)) return false;
    const before = this.state.donorDocuments.length;
    this.state.donorDocuments = this.state.donorDocuments.filter(doc => doc.id !== docId);
    if (this.state.donorDocuments.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  // --- ALGORITHMS: DONOR ENGAGEMENT SCORE ---
  /**
   * Calculates a 0-100 Donor Engagement Score based on:
   * 1. Donation Frequency & Regularity (0-35 pts)
   * 2. Recency of Engagement (0-20 pts)
   * 3. Wildlife Conservation Interests & Consents (0-15 pts)
   * 4. Volunteering or Field Activity (0-15 pts)
   * 5. Feedback & Survey Participation (0-15 pts)
   */
  calculateEngagementScore(donor) {
    if (!donor) return 0;
    let score = 0;
    const rel = donor.relationship || {};
    const interests = donor.interests || {};

    // 1. Donation Frequency & Value (max 35)
    const count = rel.donationCount || 0;
    const total = rel.totalContribution || 0;
    if (count >= 5 || total >= 100000) score += 35;
    else if (count >= 3 || total >= 30000) score += 28;
    else if (count >= 2 || total >= 10000) score += 20;
    else if (count === 1) score += 12;

    // Has recurring donation?
    const hasRecurring = this.state.donations.some(d => d.donorId === donor.id && d.isRecurring);
    if (hasRecurring) score = Math.min(35, score + 8);

    // 2. Recency (max 20)
    if (rel.lastCommunicationDate) {
      const daysAgo = Math.floor((new Date() - new Date(rel.lastCommunicationDate)) / (1000 * 3600 * 24));
      if (daysAgo <= 30) score += 20;
      else if (daysAgo <= 90) score += 15;
      else if (daysAgo <= 180) score += 8;
      else if (daysAgo <= 365) score += 4;
    }

    // 3. Wildlife Interests Profile Completeness (max 15)
    let interestCount = 0;
    if (interests.tigerConservation) interestCount++;
    if (interests.elephantConservation) interestCount++;
    if (interests.forestProtection) interestCount++;
    if (interests.wildlifeResearch) interestCount++;
    if (interests.species && interests.species.length > 0) interestCount++;
    if (interests.receiveProjectUpdates) interestCount++;

    score += Math.min(15, interestCount * 3);

    // 4. Volunteering Participation (max 15)
    const vol = this.state.volunteers.find(v => v.email?.toLowerCase() === donor.email?.toLowerCase());
    if (vol) {
      if (vol.status === "Approved") score += 15;
      else score += 10;
    } else if (interests.volunteerInterest) {
      score += 7;
    }

    // 5. Feedback Submissions (max 15)
    const donorFeedback = this.state.feedback.filter(f => f.donorId === donor.id);
    if (donorFeedback.length >= 2) score += 15;
    else if (donorFeedback.length === 1) score += 10;

    return Math.min(100, Math.max(10, score));
  }

  getEngagementTier(score) {
    if (score >= 80) return { tier: "Platinum Guardian", color: "purple", action: "Schedule 1-on-1 Director call & field visit invite" };
    if (score >= 60) return { tier: "Gold Advocate", color: "emerald", action: "Send exclusive quarterly research telemetry reports" };
    if (score >= 40) return { tier: "Silver Supporter", color: "blue", action: "Send project milestone updates & campaign invites" };
    return { tier: "Bronze / Needs Re-engagement", color: "amber", action: "Trigger warm re-connection email & impact overview" };
  }

  // --- ALGORITHMS: DONOR SEGMENTATION ENGINE ---
  getDonorSegments() {
    const donors = this.getDonors();
    const segments = {
      tigerChampions: {
        name: "Tiger Champions",
        description: "Donors specifically passionate about Panthera tigris conservation and anti-poaching squads.",
        count: 0,
        donors: []
      },
      elephantProtectors: {
        name: "Elephant Corridor Protectors",
        description: "Supporters dedicated to Asian Elephant right-of-passage corridors and human-wildlife mitigation.",
        count: 0,
        donors: []
      },
      majorPatrons: {
        name: "Major & Corporate Patrons",
        description: "Corporate CSR funds and high-value benefactors contributing over ₹50,000.",
        count: 0,
        donors: []
      },
      recurringGuardians: {
        name: "Sustaining Recurring Guardians",
        description: "Donors who provide predictable monthly or quarterly operational backing.",
        count: 0,
        donors: []
      },
      fieldVolunteers: {
        name: "Active Volunteer Envoys",
        description: "Supporters who combine financial giving with hands-on technical or field skills.",
        count: 0,
        donors: []
      },
      lapsedSupporters: {
        name: "Lapsed / At-Risk Donors",
        description: "Supporters with no contributions or interaction in 6+ months requiring re-engagement.",
        count: 0,
        donors: []
      }
    };

    donors.forEach(donor => {
      const interests = donor.interests || {};
      const rel = donor.relationship || {};

      // Tiger Champions
      if (interests.tigerConservation || (interests.species && interests.species.some(s => s.toLowerCase().includes("tiger")))) {
        segments.tigerChampions.donors.push(donor);
      }

      // Elephant Protectors
      if (interests.elephantConservation || (interests.species && interests.species.some(s => s.toLowerCase().includes("elephant")))) {
        segments.elephantProtectors.donors.push(donor);
      }

      // Major Patrons
      if (donor.donorType === "Corporate" || rel.totalContribution >= 50000) {
        segments.majorPatrons.donors.push(donor);
      }

      // Recurring Guardians
      const hasRecurring = this.state.donations.some(d => d.donorId === donor.id && d.isRecurring);
      if (hasRecurring) {
        segments.recurringGuardians.donors.push(donor);
      }

      // Volunteer Envoys
      const hasVol = this.state.volunteers.some(v => v.email?.toLowerCase() === donor.email?.toLowerCase()) || interests.volunteerInterest;
      if (hasVol) {
        segments.fieldVolunteers.donors.push(donor);
      }

      // Lapsed
      if (rel.lastCommunicationDate) {
        const days = Math.floor((new Date() - new Date(rel.lastCommunicationDate)) / (1000 * 3600 * 24));
        if (days > 180 || rel.engagementStatus === "At Risk / Lapsed") {
          segments.lapsedSupporters.donors.push(donor);
        }
      }
    });

    Object.keys(segments).forEach(k => {
      segments[k].count = segments[k].donors.length;
    });

    return segments;
  }

  // --- ANALYTICS / EXECUTIVE KPI METRICS ---
  getAnalyticsSummary() {
    const totalRaised = this.state.donations.reduce((sum, d) => sum + (d.amount || 0), 0);
    const totalDonors = this.state.donors.length;
    const activeProjects = this.state.projects.filter(p => p.status === "active").length;
    const recurringCount = this.state.donations.filter(d => d.isRecurring).length;

    // Follow-ups needed
    const pendingFollowUps = this.state.donors.filter(d => {
      if (!d.relationship?.followUpDate) return false;
      const fDate = new Date(d.relationship.followUpDate);
      const now = new Date();
      // Overdue or within next 7 days
      return fDate <= new Date(now.getTime() + 7 * 24 * 3600 * 1000);
    });

    // Species breakdown
    const speciesCount = {};
    this.state.donors.forEach(d => {
      (d.interests?.species || []).forEach(sp => {
        speciesCount[sp] = (speciesCount[sp] || 0) + 1;
      });
    });

    // Donor documents breakdown
    const docs = this.getDonorDocuments();
    const pendingDocumentsCount = docs.filter(d => d.status === "Pending Review").length;
    const verifiedDocumentsCount = docs.filter(d => d.status === "Verified").length;
    const flaggedDocumentsCount = docs.filter(d => d.status === "Needs Correction").length;

    return {
      totalRaised,
      totalDonors,
      activeProjects,
      recurringCount,
      pendingFollowUpsCount: pendingFollowUps.length,
      pendingFollowUps,
      speciesCount,
      donationList: this.state.donations,
      totalDocuments: docs.length,
      pendingDocumentsCount,
      verifiedDocumentsCount,
      flaggedDocumentsCount
    };
  }
}

// Global singleton instance
window.cwsaStore = new CWSAStore();
