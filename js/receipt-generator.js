/**
 * CWSA - Official 80G Tax Exemption Receipt & Wildlife Certificate Generator
 * Produces pixel-perfect printable and exportable documents.
 */

const CWSA_RECEIPT_GEN = {
  numberToWords(num) {
    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const inWords = (n) => {
      let str = '';
      if (n > 19) {
        str += b[Math.floor(n / 10)] + ' ' + a[n % 10];
      } else {
        str += a[n];
      }
      return str;
    };

    if (num === 1) return 'One Rupee Only';
    if (num === 0) return 'Zero Rupees Only';
    let words = '';
    
    // Lakhs
    if (num >= 100000) {
      words += inWords(Math.floor(num / 100000)) + 'Lakh ';
      num %= 100000;
    }
    // Thousands
    if (num >= 1000) {
      words += inWords(Math.floor(num / 1000)) + 'Thousand ';
      num %= 1000;
    }
    // Hundreds
    if (num >= 100) {
      words += inWords(Math.floor(num / 100)) + 'Hundred ';
      num %= 100;
    }
    if (num > 0) {
      words += inWords(num);
    }
    return words.trim() + ' Rupees Only';
  },

  renderReceiptModal(donationId) {
    const store = window.cwsaStore;
    const donation = store.getDonations().find(d => d.id === donationId);
    if (!donation) {
      alert("Donation record not found!");
      return;
    }

    const donor = store.getDonorById(donation.donorId) || {
      fullName: donation.donorName,
      email: donation.donorEmail,
      city: "Dehradun",
      state: "Uttarakhand"
    };
    const project = store.getProjectById(donation.projectId);
    const amountWords = this.numberToWords(donation.amount);

    const modalHtml = `
      <div id="receipt-modal-backdrop" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-emerald-900/10 overflow-hidden my-8 animate-fade-in">
          
          <!-- Modal Toolbar (Hidden during print) -->
          <div class="no-print bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-sm">80G</span>
              <div>
                <h3 class="font-semibold text-sm">Authenticated Tax Exemption Receipt</h3>
                <p class="text-xs text-slate-400">Ref: ${donation.receiptNumber}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="window.print()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                Print / Download PDF
              </button>
              <button onclick="document.getElementById('receipt-modal-backdrop').remove()" class="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          </div>

          <!-- Printable Receipt Body -->
          <div class="p-8 sm:p-10 text-slate-800 print-document bg-white">
            
            <!-- Header -->
            <div class="border-b-2 border-emerald-800 pb-6 mb-6">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-2xl">🐅</span>
                    <h1 class="text-xl font-bold tracking-tight text-emerald-950 uppercase">Conservation Wildlife Sanctuary Association</h1>
                  </div>
                  <p class="text-xs text-slate-500 font-medium">Under the Patronage of National Wildlife Conservation Standards</p>
                  <p class="text-xs text-slate-600 mt-1">Wildlife Conservation Complex, Sanctuary Road, Dehradun, Uttarakhand - 248001</p>
                  <p class="text-xs text-slate-600">Email: support@cwsa-wildlife.org | Helpline: +91 98100-WILD-911</p>
                </div>
                <div class="text-right sm:border-l sm:pl-6 border-slate-200">
                  <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded uppercase tracking-wider mb-2">Section 80G Receipt</span>
                  <p class="text-xs text-slate-500 font-semibold">Receipt No:</p>
                  <p class="text-sm font-mono font-bold text-slate-900">${donation.receiptNumber}</p>
                  <p class="text-xs text-slate-500 font-semibold mt-1">Date:</p>
                  <p class="text-xs font-medium text-slate-800">${donation.donationDate}</p>
                </div>
              </div>

              <!-- Statutory Registration Codes -->
              <div class="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-500">
                <div><span class="font-semibold text-slate-700">Society Reg No:</span> CWSA-NGO-IND-2012-8849</div>
                <div><span class="font-semibold text-slate-700">IT Order No:</span> 80G/12AA-REG-2014-9901</div>
                <div><span class="font-semibold text-slate-700">PAN:</span> AAATC1298E</div>
              </div>
            </div>

            <!-- Donor & Transaction Information Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-xl border border-slate-200/80 mb-6 text-sm">
              <div>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Received With Gratitude From</h4>
                <p class="font-bold text-base text-slate-900">${donor.fullName}</p>
                <p class="text-slate-600 text-xs mt-0.5">${donor.city}, ${donor.state || "India"}</p>
                <p class="text-slate-600 text-xs">${donor.email}</p>
                <p class="text-slate-600 text-xs mt-1"><span class="font-medium text-slate-700">Donor Category:</span> ${donor.donorType || "Individual"}</p>
              </div>
              <div>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Payment Particulars</h4>
                <div class="flex justify-between py-0.5 text-xs">
                  <span class="text-slate-500">Payment Mode:</span>
                  <span class="font-semibold text-slate-800">${donation.paymentMethod}</span>
                </div>
                <div class="flex justify-between py-0.5 text-xs">
                  <span class="text-slate-500">Transaction ID:</span>
                  <span class="font-mono text-slate-800">${donation.id}</span>
                </div>
                <div class="flex justify-between py-0.5 text-xs">
                  <span class="text-slate-500">Pledge Type:</span>
                  <span class="font-semibold text-emerald-700">${donation.isRecurring ? `Recurring (${donation.recurrenceFrequency})` : 'One-time Contribution'}</span>
                </div>
                <div class="flex justify-between py-0.5 text-xs">
                  <span class="text-slate-500">Conservation Purpose:</span>
                  <span class="font-medium text-slate-800 truncate max-w-[180px]">${donation.donationPurpose}</span>
                </div>
              </div>
            </div>

            <!-- Amount Highlight Box -->
            <div class="border-2 border-dashed border-emerald-300 bg-emerald-50/50 rounded-xl p-5 mb-6 text-center">
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-800">Amount Received</span>
              <div class="text-3xl font-extrabold text-emerald-950 my-1">
                ₹ ${donation.amount.toLocaleString('en-IN')}.00
              </div>
              <p class="text-xs font-medium text-emerald-800 italic">(${amountWords})</p>
            </div>

            <!-- Project Allocation -->
            <div class="mb-6 border-b border-slate-100 pb-4 text-xs text-slate-600">
              <span class="font-semibold text-slate-800">Allocated Conservation Target:</span> 
              ${project ? `${project.title} (${project.location})` : donation.donationPurpose}
            </div>

            <!-- Statutory Exemption Note -->
            <div class="text-[11px] text-slate-500 leading-relaxed bg-amber-50/60 border border-amber-200/60 rounded-lg p-3 mb-8">
              <strong>Section 80G Notice:</strong> Donations made to the Conservation Wildlife Sanctuary Association (CWSA) are exempt from Indian Income Tax under Section 80G(5)(vi) of the Income Tax Act, 1961. This digital acknowledgment is generated by an authorized system and does not require an ink signature.
            </div>

            <!-- Signatures & Verification Seal -->
            <div class="flex items-end justify-between pt-4 border-t border-slate-200 text-xs">
              <div class="text-center">
                <div class="w-20 h-20 border border-emerald-900/20 rounded-full flex flex-col items-center justify-center p-1 bg-emerald-50/30 mx-auto mb-1">
                  <span class="text-xs">🛡️</span>
                  <span class="text-[9px] font-bold text-emerald-900 uppercase">CWSA SEAL</span>
                  <span class="text-[7px] text-emerald-700">VERIFIED</span>
                </div>
                <p class="text-[10px] text-slate-400">Electronic Seal #8849</p>
              </div>

              <div class="text-center">
                <div class="font-serif italic font-bold text-slate-800 text-base mb-1 tracking-wider">Dr. R. Sen</div>
                <div class="w-40 border-b border-slate-400 mx-auto mb-1"></div>
                <p class="font-bold text-slate-800 text-[11px]">Executive Director</p>
                <p class="text-[10px] text-slate-500">CWSA Conservation Directorate</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  renderCertificateModal(donationId) {
    const store = window.cwsaStore;
    const donation = store.getDonations().find(d => d.id === donationId);
    if (!donation) {
      alert("Donation record not found!");
      return;
    }

    const donor = store.getDonorById(donation.donorId) || { fullName: donation.donorName };
    const project = store.getProjectById(donation.projectId);
    const projectName = project ? project.title : donation.donationPurpose;

    const modalHtml = `
      <div id="cert-modal-backdrop" class="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-amber-50/90 rounded-3xl max-w-4xl w-full shadow-2xl border-4 border-amber-600/30 overflow-hidden my-8 animate-fade-in relative">
          
          <!-- Modal Toolbar -->
          <div class="no-print bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-amber-400 text-lg">🏅</span>
              <h3 class="font-semibold text-sm">Official Certificate of Wildlife Guardianship</h3>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="window.print()" class="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                Print / Save Certificate
              </button>
              <button onclick="document.getElementById('cert-modal-backdrop').remove()" class="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          </div>

          <!-- Certificate Paper -->
          <div class="p-10 sm:p-14 text-center print-document relative bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] bg-amber-50">
            <!-- Ornamental Border Frame -->
            <div class="border-4 border-double border-amber-800/60 p-8 sm:p-12 rounded-2xl bg-white/95 shadow-inner">
              
              <div class="flex justify-center items-center gap-3 mb-2">
                <span class="text-3xl">🌿</span>
                <span class="text-4xl">🐅</span>
                <span class="text-3xl">🐘</span>
              </div>

              <p class="font-serif tracking-widest text-xs font-bold uppercase text-amber-900 mb-1">Conservation Wildlife Sanctuary Association</p>
              <h1 class="font-serif text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-3 tracking-wide">CERTIFICATE OF WILDLIFE GUARDIANSHIP</h1>
              
              <p class="text-xs font-medium text-slate-500 uppercase tracking-widest mb-6">Presented with deepest ecological honor and gratitude to</p>

              <div class="my-6">
                <h2 class="font-serif text-2xl sm:text-3xl font-black text-amber-900 border-b-2 border-amber-500/40 inline-block pb-2 px-8">
                  ${donor.fullName}
                </h2>
              </div>

              <p class="max-w-2xl mx-auto text-sm sm:text-base text-slate-700 leading-relaxed font-serif italic mb-8">
                In recognition of distinguished philanthropy and steadfast dedication to the protection of endangered fauna, 
                anti-poaching ranger task forces, and the preservation of critical biodiversity corridors through active support of:
              </p>

              <div class="bg-emerald-900/5 border border-emerald-900/15 py-3 px-6 rounded-xl inline-block mb-10 max-w-xl mx-auto">
                <p class="text-base font-bold text-emerald-900">${projectName}</p>
                <p class="text-xs text-emerald-700 font-sans mt-0.5">Contribution Ref: ${donation.receiptNumber} | Dated: ${donation.donationDate}</p>
              </div>

              <!-- Signatures -->
              <div class="grid grid-cols-3 items-end max-w-2xl mx-auto pt-6 border-t border-amber-200">
                <div class="text-center">
                  <div class="font-serif italic font-bold text-slate-800 text-sm mb-1">Dr. Rajeshwar Sen</div>
                  <div class="w-28 border-b border-slate-400 mx-auto mb-1"></div>
                  <p class="font-sans text-[10px] font-bold text-slate-700 uppercase">Executive Director</p>
                  <p class="font-sans text-[9px] text-slate-400">CWSA Directorate</p>
                </div>

                <div class="flex flex-col items-center">
                  <div class="w-16 h-16 rounded-full border-2 border-amber-700/40 flex items-center justify-center bg-amber-100 shadow-md">
                    <span class="text-amber-800 font-serif font-black text-xs">SEAL</span>
                  </div>
                  <p class="text-[9px] text-amber-800 mt-1 font-semibold">CWSA GUARDIAN</p>
                </div>

                <div class="text-center">
                  <div class="font-serif italic font-bold text-slate-800 text-sm mb-1">Dr. Ananya Roy</div>
                  <div class="w-28 border-b border-slate-400 mx-auto mb-1"></div>
                  <p class="font-sans text-[10px] font-bold text-slate-700 uppercase">Chief Field Biologist</p>
                  <p class="font-sans text-[9px] text-slate-400">Carnivore Ecology</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }
};

window.CWSA_RECEIPTS = CWSA_RECEIPT_GEN;
