/**
 * CWSA - Ultra-Attractive Public Website Views
 * Includes Cinematic Hero, Interactive Donation Impact Calculator,
 * Live Infrared Camera Trap Simulator, Bio-Zone Corridor Radar, and Rich Storytelling.
 */

const CWSA_PUBLIC_VIEWS = {
  // --- 1. HOME ---
  renderHome() {
    const store = window.cwsaStore;
    const org = store.state.organization;
    const projects = store.getProjects().slice(0, 3);
    const campaigns = store.getCampaigns().slice(0, 2);

    return `
      <div class="space-y-20 animate-fade-in">
        
        <!-- Live Field Telemetry Alert Bar -->
        <div class="rounded-2xl bg-slate-900 border border-emerald-500/30 p-3 sm:p-4 text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
          <div class="flex items-center gap-3">
            <span class="flex h-3 w-3 relative">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span class="font-mono text-emerald-400 font-bold uppercase tracking-wider text-[11px]">Live Field Telemetry:</span>
            <span class="text-slate-300 truncate max-w-xl font-medium">
              Station #14 Corbett: Breeding Tigress CT-08 & 3 cubs logged in riverbed &bull; Western Ghats Rail Radar: 0 train-wildlife strikes
            </span>
          </div>
          <button onclick="app.navigate('impact')" class="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 whitespace-nowrap">
            View Live Ledger &rarr;
          </button>
        </div>

        <!-- CINEMATIC HERO SECTION -->
        <section class="relative rounded-3xl overflow-hidden bg-slate-950 text-white shadow-2xl border border-emerald-900/40">
          
          <!-- Background Image with Moody Gradient Overlay -->
          <div class="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1800&q=85" alt="Royal Bengal Tiger in Forest Mist" class="w-full h-full object-cover object-center opacity-35 filter saturate-150 transform scale-105 transition duration-1000"/>
            <div class="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"></div>
          </div>

          <div class="relative z-10 p-8 sm:p-16 lg:p-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <!-- Left Hero Content -->
            <div class="lg:col-span-7 space-y-6">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                <span>🛡️</span> Section 80G Certified &bull; Direct Ranger Telemetry
              </div>

              <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white font-serif-luxury">
                Guardians of the Wild. <br/>
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
                  Preserving Tomorrow.
                </span>
              </h1>

              <p class="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                CWSA equips frontline anti-poaching forest patrols, safeguards fragmented elephant and tiger corridors, and provides verified conservation impact backed by AI camera traps and GPS telemetry.
              </p>

              <div class="flex flex-wrap items-center gap-4 pt-2">
                <button onclick="app.navigate('become-donor')" class="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl shadow-xl shadow-emerald-500/25 transition transform hover:-translate-y-0.5 flex items-center gap-2.5 text-sm uppercase tracking-wider">
                  <span>Become a Donor</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
                <button onclick="app.navigate('projects')" class="px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl backdrop-blur-md border border-white/20 transition text-sm">
                  Explore Wildlife Projects
                </button>
              </div>

              <!-- Quick Trust Badges -->
              <div class="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium">
                <div class="flex items-center gap-2">
                  <span class="text-emerald-400 text-base">✓</span>
                  <span>50% Tax Deduction (80G)</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-emerald-400 text-base">✓</span>
                  <span>GPS Camera Trap Verification</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-emerald-400 text-base">✓</span>
                  <span>Audited Financial Transparency</span>
                </div>
              </div>
            </div>

            <!-- Right Hero: Interactive Quick Donation Impact Calculator -->
            <div class="lg:col-span-5">
              <div class="glass-dark p-6 sm:p-8 rounded-3xl border border-emerald-500/30 shadow-2xl space-y-6">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <span>⚡</span> Impact Calculator
                  </span>
                  <span class="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                    80G Tax Deductible
                  </span>
                </div>

                <div>
                  <h3 class="text-xl font-bold text-white">See What Your Gift Protects</h3>
                  <p class="text-xs text-slate-400 mt-1">Select an amount to calculate tangible frontline conservation output:</p>
                </div>

                <!-- Amount Chips -->
                <div class="grid grid-cols-3 gap-2.5">
                  <button type="button" onclick="CWSA_PUBLIC_VIEWS.updateImpactCalc(2500, this)" class="impact-chip py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-xs font-bold text-slate-200 hover:border-emerald-500 transition">
                    ₹2,500
                  </button>
                  <button type="button" onclick="CWSA_PUBLIC_VIEWS.updateImpactCalc(5000, this)" class="impact-chip py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-xs font-bold text-slate-200 hover:border-emerald-500 transition">
                    ₹5,000
                  </button>
                  <button type="button" onclick="CWSA_PUBLIC_VIEWS.updateImpactCalc(15000, this)" class="impact-chip py-2.5 rounded-xl border border-emerald-500 bg-emerald-500/20 text-xs font-bold text-emerald-300 hover:border-emerald-500 transition">
                    ₹15,000
                  </button>
                  <button type="button" onclick="CWSA_PUBLIC_VIEWS.updateImpactCalc(30000, this)" class="impact-chip py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-xs font-bold text-slate-200 hover:border-emerald-500 transition">
                    ₹30,000
                  </button>
                  <button type="button" onclick="CWSA_PUBLIC_VIEWS.updateImpactCalc(50000, this)" class="impact-chip py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-xs font-bold text-slate-200 hover:border-emerald-500 transition">
                    ₹50,000
                  </button>
                  <button type="button" onclick="CWSA_PUBLIC_VIEWS.updateImpactCalc(100000, this)" class="impact-chip py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-xs font-bold text-slate-200 hover:border-emerald-500 transition">
                    ₹1 Lakh
                  </button>
                </div>

                <!-- Dynamic Outcome Box -->
                <div id="impact-outcome-box" class="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-xs space-y-2">
                  <div class="flex items-center gap-2 font-bold text-emerald-300">
                    <span class="text-lg">🔭</span>
                    <span>1 Anti-Poaching Night-Vision Thermal Scope</span>
                  </div>
                  <p class="text-slate-300 text-[11px] leading-relaxed">
                    Equips 1 patrol squad with thermal night-vision for 6 months, enabling nocturnal intercept of illegal wire snares in Corbett tiger buffer zones.
                  </p>
                </div>

                <button onclick="app.quickDonateToProject('PROJ-TIGER-01')" class="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-emerald-500/20">
                  Donate This Amount & Claim 80G
                </button>
              </div>
            </div>

          </div>
        </section>

        <!-- STATS COUNTER STRIP -->
        <section class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm text-center relative overflow-hidden group hover:border-emerald-500 transition">
            <div class="text-3xl sm:text-5xl font-black text-emerald-900 font-cinzel">${org.impactStats.acresProtected}</div>
            <div class="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Protected Acreage</div>
            <p class="text-[11px] text-slate-400 mt-1">Critical buffer & core corridors</p>
          </div>

          <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm text-center relative overflow-hidden group hover:border-emerald-500 transition">
            <div class="text-3xl sm:text-5xl font-black text-emerald-900 font-cinzel">${org.impactStats.patrolHoursLogged}</div>
            <div class="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Ranger Patrol Hours</div>
            <p class="text-[11px] text-slate-400 mt-1">Logged with GPS field radios</p>
          </div>

          <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm text-center relative overflow-hidden group hover:border-emerald-500 transition">
            <div class="text-3xl sm:text-5xl font-black text-emerald-900 font-cinzel">Zero</div>
            <div class="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Rhino Loss in Sector</div>
            <p class="text-[11px] text-slate-400 mt-1">Manas core river patrol 2026</p>
          </div>

          <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm text-center relative overflow-hidden group hover:border-emerald-500 transition">
            <div class="text-3xl sm:text-5xl font-black text-emerald-900 font-cinzel">${org.impactStats.survivalRateImprovement}</div>
            <div class="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Breeding Cub Survival</div>
            <p class="text-[11px] text-slate-400 mt-1">Protected from wire foot snares</p>
          </div>
        </section>

        <!-- INTERACTIVE CAMERA TRAP SIMULATOR & FIELD PROOF -->
        <section class="bg-slate-950 text-white rounded-3xl border border-slate-800 p-8 sm:p-12 space-y-8 shadow-2xl relative overflow-hidden">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                  Live Sensor Feed #CAM-CORB-904
                </span>
                <span class="text-xs text-slate-400 font-mono">GPS: 29.5300° N, 78.7747° E</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-white font-serif-luxury">
                Interactive Camera Trap & Night-Vision Console
              </h2>
              <p class="text-slate-400 text-xs sm:text-sm max-w-xl">
                Experience the exact camera trap telemetry that CWSA sends to donors. Toggle between optical daylight and infrared thermal night vision modes.
              </p>
            </div>

            <!-- Vision Mode Toggle -->
            <div class="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-700">
              <button onclick="CWSA_PUBLIC_VIEWS.setCameraVision('daylight')" id="btn-vision-day" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition bg-emerald-600 text-white shadow-sm">
                ☀️ Daylight Mode
              </button>
              <button onclick="CWSA_PUBLIC_VIEWS.setCameraVision('night')" id="btn-vision-night" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition text-slate-400 hover:text-white">
                🌙 Infrared Night Vision
              </button>
            </div>
          </div>

          <!-- The Live Camera Frame Container -->
          <div class="relative rounded-2xl overflow-hidden bg-black border-2 border-slate-800 h-[380px] sm:h-[460px] flex items-center justify-center">
            
            <img id="camera-trap-image" src="https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80" alt="Camera Trap Frame" class="w-full h-full object-cover transition-all duration-500"/>
            
            <!-- Scanline & Noise Overlay -->
            <div id="camera-trap-scanlines" class="hidden absolute inset-0 camera-trap-overlay"></div>

            <!-- HUD Elements -->
            <div class="absolute top-4 left-4 font-mono text-[11px] text-emerald-400 bg-black/70 px-3 py-1.5 rounded-lg border border-emerald-500/30 space-y-0.5">
              <div>REC &bull; STATION: <span id="hud-station">CT-RAMGANGA-14</span></div>
              <div class="text-[10px] text-slate-300">BATTERY: 94% [SOLAR ACTIVE]</div>
            </div>

            <div class="absolute top-4 right-4 font-mono text-[11px] text-emerald-400 bg-black/70 px-3 py-1.5 rounded-lg border border-emerald-500/30">
              <span id="hud-timestamp">2026-11-10 05:22:18 UTC+05:30</span>
            </div>

            <!-- AI Bounding Box Tag -->
            <div id="ai-bounding-box" class="absolute border-2 border-emerald-400 rounded p-1 bg-emerald-500/10 pointer-events-none transition-all duration-300" style="top: 30%; left: 35%; width: 32%; height: 45%;">
              <span class="absolute -top-6 left-0 bg-emerald-500 text-slate-950 font-mono font-black text-[9px] px-2 py-0.5 rounded shadow">
                Panthera tigris &bull; CONF: 99.4%
              </span>
            </div>

            <!-- Trap Subject Switcher Chips -->
            <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-xs">
              <span class="text-slate-400 text-[11px] font-bold">Select Camera Station:</span>
              <div class="flex flex-wrap gap-2">
                <button onclick="CWSA_PUBLIC_VIEWS.switchCameraPhoto('tiger')" class="px-3 py-1 rounded-lg bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold text-[11px]">
                  🐅 Corbett Tiger CT-08
                </button>
                <button onclick="CWSA_PUBLIC_VIEWS.switchCameraPhoto('elephant')" class="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 font-bold text-[11px]">
                  🐘 Nilgiri Elephant Herd
                </button>
                <button onclick="CWSA_PUBLIC_VIEWS.switchCameraPhoto('leopard')" class="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 font-bold text-[11px]">
                  ❄️ Ladakh Snow Leopard SL-04
                </button>
                <button onclick="CWSA_PUBLIC_VIEWS.switchCameraPhoto('rhino')" class="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 font-bold text-[11px]">
                  🦏 Manas Rhino Rehab
                </button>
              </div>
            </div>

          </div>
        </section>

        <!-- FEATURED PROJECTS GRID -->
        <section class="space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-emerald-600 uppercase tracking-widest">Active Biomes</span>
              <h2 class="text-3xl font-extrabold text-slate-900 mt-1 font-serif-luxury">Featured Conservation Projects</h2>
              <p class="text-slate-600 text-xs sm:text-sm mt-1">Directly funding boots on the ground, GPS collars, and bio-fences.</p>
            </div>
            <button onclick="app.navigate('projects')" class="text-emerald-700 hover:text-emerald-800 text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <span>View all 5 projects</span>
              <span>&rarr;</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            ${projects.map(p => this.renderProjectCard(p)).join('')}
          </div>
        </section>

        <!-- ACTIVE URGENT CAMPAIGNS -->
        <section class="bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950 text-white p-8 sm:p-14 rounded-3xl space-y-8 shadow-2xl relative overflow-hidden border border-emerald-800/40">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 border-b border-emerald-900/60 pb-6">
            <div>
              <span class="px-3 py-1 bg-amber-500 text-slate-950 text-[11px] font-black rounded-full uppercase tracking-wider">Time-Critical Appeals</span>
              <h2 class="text-2xl sm:text-4xl font-extrabold mt-2 font-serif-luxury">Urgent Wildlife Campaigns</h2>
              <p class="text-slate-300 text-xs sm:text-sm max-w-xl mt-1">Providing emergency rations, monsoon patrol speedboats, and radio telemetry collars.</p>
            </div>
            <button onclick="app.navigate('campaigns')" class="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition">
              Explore All Appeals &rarr;
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            ${campaigns.map(c => this.renderCampaignCard(c, true)).join('')}
          </div>
        </section>

        <!-- TRANSPARENCY & STATUTORY ASSURANCE -->
        <section class="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-8">
          <div class="text-center max-w-2xl mx-auto space-y-2">
            <span class="text-xs font-bold text-emerald-700 uppercase tracking-widest">Full Fiscal Transparency</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif-luxury">Where Your Contribution Goes</h2>
            <p class="text-slate-600 text-xs sm:text-sm">Every donation is mapped to verified field operations, backed by quarterly statutory audits.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center space-y-3">
              <div class="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl mx-auto shadow-md">🛡️</div>
              <h3 class="font-bold text-slate-900 text-lg">62% Frontline Anti-Poaching</h3>
              <p class="text-slate-600 text-xs leading-relaxed">Thermal night-vision gear, patrol boots, GPS field communicators, and drone maintenance for 40+ rangers.</p>
            </div>
            <div class="p-6 rounded-2xl bg-amber-50/60 border border-amber-100 text-center space-y-3">
              <div class="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center text-2xl mx-auto shadow-md">🌿</div>
              <h3 class="font-bold text-slate-900 text-lg">23% Habitat & Corridors</h3>
              <p class="text-slate-600 text-xs leading-relaxed">Purchasing conservation easements, installing elephant bee-fence bio-barriers, and building mountain livestock corrals.</p>
            </div>
            <div class="p-6 rounded-2xl bg-blue-50/60 border border-blue-100 text-center space-y-3">
              <div class="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl mx-auto shadow-md">🔬</div>
              <h3 class="font-bold text-slate-900 text-lg">15% Research & Vets</h3>
              <p class="text-slate-600 text-xs leading-relaxed">Satellite radio-collars, DNA scat sequencing kits, K9 tracker dog upkeep, and veterinary mobile clinics.</p>
            </div>
          </div>
        </section>

      </div>
    `;
  },

  // Helper: Live Impact Calculator
  updateImpactCalc(amount, btnElement) {
    document.querySelectorAll(".impact-chip").forEach(btn => {
      btn.classList.remove("border-emerald-500", "bg-emerald-500/20", "text-emerald-300");
      btn.classList.add("border-slate-700", "bg-slate-900/80", "text-slate-200");
    });
    if (btnElement) {
      btnElement.classList.add("border-emerald-500", "bg-emerald-500/20", "text-emerald-300");
      btnElement.classList.remove("border-slate-700", "bg-slate-900/80", "text-slate-200");
    }

    const box = document.getElementById("impact-outcome-box");
    if (!box) return;

    let title = "";
    let desc = "";
    let icon = "🔭";

    if (amount <= 2500) {
      icon = "🥾";
      title = "Field Patrol Gear & GPS Rations for 1 Ranger";
      desc = "Provides durable high-traction patrol boots, waterproof poncho, and emergency dry rations for a 14-day anti-poaching trek in Kaziranga.";
    } else if (amount <= 5000) {
      icon = "🐝";
      title = "100 Meters of Elephant Bee-Fencing";
      desc = "Constructs 100 meters of community beehive bio-barriers in the Nilgiri corridor, preventing crop-raiding and safeguarding elephant right-of-passage.";
    } else if (amount <= 15000) {
      icon = "🔭";
      title = "1 Anti-Poaching Night-Vision Thermal Scope";
      desc = "Equips 1 patrol squad with thermal night-vision for 6 months, enabling nocturnal intercept of illegal wire snares in Corbett tiger buffer zones.";
    } else if (amount <= 30000) {
      icon = "📷";
      title = "3 AI-Enabled Solar Camera Trap Stations";
      desc = "Deploys 3 infrared solar camera traps along critical trans-boundary tiger paths with automated real-time animal species recognition.";
    } else if (amount <= 50000) {
      icon = "🛰️";
      title = "1 High-Altitude Satellite GPS Telemetry Collar";
      desc = "Funds a lightweight satellite GPS collar for snow leopard research in Ladakh, mapping territory shifts and preventing pastoralist conflicts.";
    } else {
      icon = "🚁";
      title = "Drone Fleet Thermal Surveillance System";
      desc = "Funds full battery and thermal payload maintenance for canopy fire patrol drones over 10,000 pristine hectares of Western Ghats rainforest.";
    }

    box.innerHTML = `
      <div class="flex items-center gap-2 font-bold text-emerald-300">
        <span class="text-lg">${icon}</span>
        <span>${title}</span>
      </div>
      <p class="text-slate-300 text-[11px] leading-relaxed">${desc}</p>
    `;
  },

  // Helper: Camera Trap Simulator
  setCameraVision(mode) {
    const img = document.getElementById("camera-trap-image");
    const scanlines = document.getElementById("camera-trap-scanlines");
    const btnDay = document.getElementById("btn-vision-day");
    const btnNight = document.getElementById("btn-vision-night");
    if (!img) return;

    if (mode === "night") {
      img.classList.add("night-vision-mode");
      scanlines?.classList.remove("hidden");
      btnNight.classList.add("bg-emerald-600", "text-white");
      btnNight.classList.remove("text-slate-400");
      btnDay.classList.remove("bg-emerald-600", "text-white");
      btnDay.classList.add("text-slate-400");
    } else {
      img.classList.remove("night-vision-mode");
      scanlines?.classList.add("hidden");
      btnDay.classList.add("bg-emerald-600", "text-white");
      btnDay.classList.remove("text-slate-400");
      btnNight.classList.remove("bg-emerald-600", "text-white");
      btnNight.classList.add("text-slate-400");
    }
  },

  switchCameraPhoto(species) {
    const img = document.getElementById("camera-trap-image");
    const hudStation = document.getElementById("hud-station");
    const box = document.getElementById("ai-bounding-box");
    if (!img) return;

    if (species === "tiger") {
      img.src = "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80";
      if (hudStation) hudStation.textContent = "CT-RAMGANGA-14 (CORBETT)";
      if (box) {
        box.style.top = "30%";
        box.style.left = "35%";
        box.style.width = "32%";
        box.style.height = "45%";
        box.querySelector("span").textContent = "Panthera tigris • CONF: 99.4%";
      }
    } else if (species === "elephant") {
      img.src = "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80";
      if (hudStation) hudStation.textContent = "EL-NILGIRI-CORRIDOR-08";
      if (box) {
        box.style.top = "20%";
        box.style.left = "25%";
        box.style.width = "48%";
        box.style.height = "60%";
        box.querySelector("span").textContent = "Elephas maximus (Herd) • CONF: 98.7%";
      }
    } else if (species === "leopard") {
      img.src = "https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=1200&q=80";
      if (hudStation) hudStation.textContent = "SL-HEMIS-RIDGE-03 (LADAKH 4900M)";
      if (box) {
        box.style.top = "25%";
        box.style.left = "30%";
        box.style.width = "40%";
        box.style.height = "50%";
        box.querySelector("span").textContent = "Panthera uncia • CONF: 97.9%";
      }
    } else if (species === "rhino") {
      img.src = "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=1200&q=80";
      if (hudStation) hudStation.textContent = "RH-MANAS-FLOOD-02";
      if (box) {
        box.style.top = "28%";
        box.style.left = "28%";
        box.style.width = "45%";
        box.style.height = "52%";
        box.querySelector("span").textContent = "Rhinoceros unicornis • CONF: 99.1%";
      }
    }
  },

  // --- 2. ABOUT US ---
  renderAbout() {
    const store = window.cwsaStore;
    const org = store.state.organization;

    return `
      <div class="max-w-5xl mx-auto space-y-16 animate-fade-in">
        <div class="text-center space-y-4">
          <span class="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-widest">
            Non-Profit Wildlife Institution
          </span>
          <h1 class="text-4xl sm:text-6xl font-black text-slate-900 font-serif-luxury">
            Protecting What Remains. Restoring What Was Lost.
          </h1>
          <p class="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Founded in 2012, CWSA is a statutory conservation body registered under Section 80G and 12AA, dedicated to defending apex predators, elephant corridors, and pristine ecosystems.
          </p>
        </div>

        <!-- Vision and Transparency Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl">🎯</div>
            <h2 class="text-2xl font-bold text-slate-900 font-serif-luxury">Our Core Mandate</h2>
            <p class="text-slate-600 text-sm leading-relaxed">
              We eliminate extinction risks by equipping frontline anti-poaching squads with high-tech communications, restoring ancient fragmented migratory corridors, and conducting non-invasive biological research.
            </p>
          </div>

          <div class="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">🏛️</div>
            <h2 class="text-2xl font-bold text-slate-900 font-serif-luxury">Statutory 80G Tax Exemption</h2>
            <p class="text-slate-600 text-sm leading-relaxed">
              Every voluntary donor receives an authenticated Section 80G digital certificate, legally qualifying for a 50% income tax deduction under the Indian Income Tax Act. We undergo rigorous quarterly third-party financial audits.
            </p>
          </div>
        </div>

        <!-- Scientific Advisory Board -->
        <section class="space-y-8">
          <div class="text-center">
            <h2 class="text-3xl font-extrabold text-slate-900 font-serif-luxury">Scientific Advisory Board & Field Directorate</h2>
            <p class="text-xs text-slate-500 uppercase tracking-widest mt-1">Leading biological research and anti-poaching logistics</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-3xl border border-slate-200/80 text-center space-y-3 shadow-sm hover:shadow-md transition">
              <div class="w-24 h-24 rounded-full bg-emerald-100 mx-auto flex items-center justify-center text-4xl border-2 border-emerald-500/30">👨‍🔬</div>
              <h3 class="font-bold text-slate-900 text-lg">Dr. Rajeshwar Sen</h3>
              <p class="text-xs text-emerald-700 font-semibold">Executive Director & Chief Conservator</p>
              <p class="text-xs text-slate-500">Former Wildlife Institute fellow with 25+ years in carnivore landscape ecology.</p>
            </div>
            <div class="bg-white p-6 rounded-3xl border border-slate-200/80 text-center space-y-3 shadow-sm hover:shadow-md transition">
              <div class="w-24 h-24 rounded-full bg-emerald-100 mx-auto flex items-center justify-center text-4xl border-2 border-emerald-500/30">👩‍🔬</div>
              <h3 class="font-bold text-slate-900 text-lg">Dr. Ananya Roy</h3>
              <p class="text-xs text-emerald-700 font-semibold">Lead Biologist - Panthera Ecology</p>
              <p class="text-xs text-slate-500">Pioneered machine-learning camera trap stripe-pattern recognition in the Terai Arc.</p>
            </div>
            <div class="bg-white p-6 rounded-3xl border border-slate-200/80 text-center space-y-3 shadow-sm hover:shadow-md transition">
              <div class="w-24 h-24 rounded-full bg-emerald-100 mx-auto flex items-center justify-center text-4xl border-2 border-emerald-500/30">👮</div>
              <h3 class="font-bold text-slate-900 text-lg">Capt. Devraj Singh</h3>
              <p class="text-xs text-emerald-700 font-semibold">Head of Anti-Poaching Task Force</p>
              <p class="text-xs text-slate-500">Coordinates frontline ranger tactical gear, K9 tracking units, and rapid snare sweeps.</p>
            </div>
          </div>
        </section>

        <!-- Statutory Codes -->
        <div class="bg-slate-950 text-slate-300 p-8 rounded-3xl space-y-3 text-xs border border-slate-800">
          <h3 class="text-white font-bold text-sm uppercase tracking-wider">Statutory & Non-Profit Registration Details</h3>
          <p><strong>Registered Society:</strong> ${org.registrationNumber} &bull; Registered under the Societies Registration Act XXI of 1860</p>
          <p><strong>Tax Exemption Order:</strong> ${org.taxExemptionCode} under Section 80G(5)(vi) and Section 12AA</p>
          <p><strong>Headquarters:</strong> ${org.address}</p>
        </div>
      </div>
    `;
  },

  // --- 3. WILDLIFE PROJECTS ---
  renderProjects() {
    const projects = window.cwsaStore.getProjects();

    return `
      <div class="space-y-8 animate-fade-in">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold text-emerald-600 uppercase tracking-widest">Frontline Conservation</span>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1 font-serif-luxury">Active Wildlife Projects</h1>
            <p class="text-slate-600 text-xs sm:text-sm mt-1">Directly support verified field initiatives across India's key biodiversity corridors.</p>
          </div>
          <button onclick="app.navigate('become-donor')" class="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md transition uppercase tracking-wider">
            Donate to Any Project
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          ${projects.map(p => this.renderProjectCard(p)).join('')}
        </div>
      </div>
    `;
  },

  renderProjectCard(p) {
    const pct = Math.min(100, Math.round(((p.raisedAmount || 0) / p.targetAmount) * 100));

    return `
      <div class="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
        <div>
          <div class="h-56 relative overflow-hidden bg-slate-900">
            <img src="${p.imageUrl}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-700" loading="lazy"/>
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
              ${p.category}
            </span>
            <span class="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${p.urgency === 'Critical' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'}">
              ${p.urgency}
            </span>
            <div class="absolute bottom-3 left-4 text-white text-xs font-medium flex items-center gap-1.5">
              <span>📍</span> ${p.location}
            </div>
          </div>

          <div class="p-6 space-y-4">
            <div>
              <h3 class="font-bold text-slate-900 text-lg group-hover:text-emerald-700 transition line-clamp-1">${p.title}</h3>
              <p class="text-xs text-slate-500 italic mt-0.5">${p.species}</p>
            </div>

            <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed">
              ${p.summary}
            </p>

            <!-- Funding Bar -->
            <div class="space-y-1.5 pt-3 border-t border-slate-100">
              <div class="flex justify-between text-xs font-bold">
                <span class="text-emerald-800">₹${(p.raisedAmount || 0).toLocaleString()}</span>
                <span class="text-slate-400">Target ₹${p.targetAmount.toLocaleString()}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" style="width: ${pct}%"></div>
              </div>
              <div class="flex justify-between text-[11px] text-slate-500 font-medium">
                <span>${pct}% funded</span>
                <span class="text-emerald-700 font-semibold">Lead: ${p.leadBiologist.split(',')[0]}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 pt-0 flex gap-2">
          <button onclick="app.showProjectModal('${p.id}')" class="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition">
            Field Updates
          </button>
          <button onclick="app.quickDonateToProject('${p.id}')" class="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition">
            Support Project
          </button>
        </div>
      </div>
    `;
  },

  // --- 4. OUR IMPACT ---
  renderImpact() {
    const store = window.cwsaStore;
    const org = store.state.organization;
    const projects = store.getProjects();

    return `
      <div class="space-y-12 animate-fade-in max-w-5xl mx-auto">
        <div class="text-center space-y-3">
          <span class="px-4 py-1.5 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full uppercase tracking-widest">
            Measurable Conservation Biology
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 font-serif-luxury">
            Conservation Achievements & Verified Field Ledger
          </h1>
          <p class="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto">
            We hold ourselves accountable to nature and our donors. Below is our verified field track record across India's key biomes.
          </p>
        </div>

        <!-- Metric Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-4xl">🐅</span>
            <div class="text-3xl font-black text-slate-900 font-cinzel mt-2">142+</div>
            <p class="text-xs font-semibold text-slate-500 uppercase mt-1">Individual Tigers Tracked via AI Traps</p>
          </div>
          <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-4xl">🐘</span>
            <div class="text-3xl font-black text-slate-900 font-cinzel mt-2">18 km</div>
            <p class="text-xs font-semibold text-slate-500 uppercase mt-1">Corridor Bee-Fence Bio-Barriers Built</p>
          </div>
          <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-4xl">❄️</span>
            <div class="text-3xl font-black text-slate-900 font-cinzel mt-2">45</div>
            <p class="text-xs font-semibold text-slate-500 uppercase mt-1">Predator-Proof Mountain Corrals Built</p>
          </div>
          <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-4xl">🦏</span>
            <div class="text-3xl font-black text-slate-900 font-cinzel mt-2">Zero</div>
            <p class="text-xs font-semibold text-slate-500 uppercase mt-1">Rhino Losses in Monitored Sector</p>
          </div>
          <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-4xl">🛰️</span>
            <div class="text-3xl font-black text-slate-900 font-cinzel mt-2">12,400 km²</div>
            <p class="text-xs font-semibold text-slate-500 uppercase mt-1">Thermal Drone Fire Surveillance Area</p>
          </div>
          <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center">
            <span class="text-4xl">📜</span>
            <div class="text-3xl font-black text-slate-900 font-cinzel mt-2">100%</div>
            <p class="text-xs font-semibold text-slate-500 uppercase mt-1">80G Compliance & Audited Disclosures</p>
          </div>
        </div>

        <!-- Verified Dispatches Timeline -->
        <section class="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div class="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 class="text-xl font-bold text-slate-900 font-serif-luxury">Live Field Dispatches & Verified Logs</h2>
              <p class="text-xs text-slate-500">Certified by Forest Officers, Biologists, and GPS Camera Trap Stations</p>
            </div>
            <span class="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-200">
              Verified by GPS & Trap Logs
            </span>
          </div>

          <div class="space-y-6">
            ${projects.flatMap(p => (p.verifiedUpdates || []).map(u => ({ ...u, projectTitle: p.title }))).slice(0, 5).map(update => `
              <div class="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div class="text-emerald-700 text-2xl pt-1">✅</div>
                <div class="space-y-1.5 flex-1 text-xs">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="font-bold text-slate-900 text-sm">${update.title}</h3>
                    <span class="text-[11px] text-slate-500 font-mono">${update.date}</span>
                  </div>
                  <p class="text-emerald-800 font-bold">${update.projectTitle} &bull; ${update.author}</p>
                  <p class="text-slate-600 leading-relaxed">${update.content}</p>
                  <div class="text-[10px] text-slate-400 font-mono pt-1">
                    Certified Evidence Ref: ${update.evidenceUrl}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  },

  // --- 5. BECOME A DONOR ---
  renderBecomeDonor(preSelectedProjectId) {
    const store = window.cwsaStore;
    const projects = store.getProjects();

    return `
      <div class="max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div class="text-center space-y-2">
          <span class="px-4 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-widest">
            Support Wildlife Today
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 font-serif-luxury">
            Become a Wildlife Guardian
          </h1>
          <p class="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
            Your voluntary contribution entitles you to an immediate <strong>Section 80G Tax Exemption Receipt</strong> and real-time field progress tracking.
          </p>
        </div>

        <div class="bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-8 sm:p-12">
          <form id="become-donor-form" onsubmit="app.handleDonorRegistration(event)" class="space-y-10">
            
            <!-- SECTION 1: Personal Contact Info -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 border-b border-slate-100 pb-2">
                <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">1</span>
                <h2 class="font-bold text-slate-900 text-base">Basic Donor Information</h2>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name / Organisation Name *</label>
                  <input type="text" name="fullName" required placeholder="e.g. Vikramaditya Sharma" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address (for 80G Tax Receipt) *</label>
                  <input type="email" name="email" required placeholder="vikram@example.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Mobile / WhatsApp Number *</label>
                  <input type="tel" name="mobile" required placeholder="+91 98200-XXXXX" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">City and State *</label>
                  <input type="text" name="cityState" required placeholder="e.g. Dehradun, Uttarakhand" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Donor Category *</label>
                  <select name="donorType" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="Individual">Individual Donor</option>
                    <option value="Organisation">Non-Profit / Society / Trust</option>
                    <option value="Corporate">Corporate CSR Benefactor</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Preferred Language</label>
                  <select name="preferredLanguage" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="English">English</option>
                    <option value="Hindi">हिंदी (Hindi)</option>
                    <option value="Spanish">Español (Spanish)</option>
                    <option value="French">Français (French)</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- SECTION 2: Donation Particulars -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 border-b border-slate-100 pb-2">
                <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">2</span>
                <h2 class="font-bold text-slate-900 text-base">Contribution Amount & Project Target</h2>
              </div>

              <!-- Cadence -->
              <div class="flex gap-4">
                <label class="flex-1 p-4 border-2 rounded-2xl cursor-pointer flex items-center justify-between has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50/50">
                  <div class="flex items-center gap-2.5">
                    <input type="radio" name="donationType" value="one-time" checked class="text-emerald-600" onchange="document.getElementById('recurrence-block').classList.add('hidden')"/>
                    <span class="text-sm font-bold text-slate-900">One-Time Contribution</span>
                  </div>
                  <span class="text-xs text-slate-500">Single gift</span>
                </label>
                <label class="flex-1 p-4 border-2 rounded-2xl cursor-pointer flex items-center justify-between has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50/50">
                  <div class="flex items-center gap-2.5">
                    <input type="radio" name="donationType" value="recurring" class="text-emerald-600" onchange="document.getElementById('recurrence-block').classList.remove('hidden')"/>
                    <span class="text-sm font-bold text-slate-900">Recurring Guardian Pledge</span>
                  </div>
                  <span class="text-xs text-emerald-700 font-bold">Most Impactful 🌟</span>
                </label>
              </div>

              <div id="recurrence-block" class="hidden p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs flex items-center gap-4">
                <span class="font-bold text-emerald-950">Frequency:</span>
                <label class="flex items-center gap-1.5 cursor-pointer font-medium">
                  <input type="radio" name="recurrenceFrequency" value="Monthly" checked/> Monthly
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer font-medium">
                  <input type="radio" name="recurrenceFrequency" value="Quarterly"/> Quarterly
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer font-medium">
                  <input type="radio" name="recurrenceFrequency" value="Annual"/> Annual
                </label>
              </div>

              <!-- Amount selection -->
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-2">Select Donation Amount (INR) *</label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                  <button type="button" onclick="app.setDonationAmount(1)" class="amt-btn py-3 rounded-xl border border-emerald-600 font-bold text-sm text-slate-800 bg-emerald-50 hover:border-emerald-500 transition active-amt">₹1 (Test)</button>
                  <button type="button" onclick="app.setDonationAmount(2500)" class="amt-btn py-3 rounded-xl border border-slate-300 font-bold text-sm text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 transition">₹2,500</button>
                  <button type="button" onclick="app.setDonationAmount(5000)" class="amt-btn py-3 rounded-xl border border-slate-300 font-bold text-sm text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 transition">₹5,000</button>
                  <button type="button" onclick="app.setDonationAmount(15000)" class="amt-btn py-3 rounded-xl border border-slate-300 font-bold text-sm text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 transition">₹15,000</button>
                </div>
                <div class="relative">
                  <span class="absolute left-4 top-3 text-slate-400 font-bold text-sm">₹</span>
                  <input type="number" id="custom-donation-amount" name="amount" value="1" min="1" required class="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
                <p class="text-[11px] text-emerald-700 font-medium mt-1.5">✓ Minimum donation set to ₹1 for instant test verification.</p>
              </div>

              <!-- Project & Payment Method -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Target Conservation Project</label>
                  <select name="projectId" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    ${projects.map(p => `
                      <option value="${p.id}" ${preSelectedProjectId === p.id ? 'selected' : ''}>${p.title} (${p.category})</option>
                    `).join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Payment Method</label>
                  <select name="paymentMethod" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="UPI">UPI (Google Pay, PhonePe, Paytm, QR)</option>
                    <option value="Credit Card">Credit Card (Visa, MasterCard, RuPay)</option>
                    <option value="Net Banking">Net Banking (All Scheduled Banks)</option>
                    <option value="Cheque / Wire Transfer">Bank Wire Transfer / NEFT / RTGS</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- SECTION 3: Wildlife Interests Profile -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 border-b border-slate-100 pb-2">
                <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">3</span>
                <h2 class="font-bold text-slate-900 text-base">Your Wildlife Conservation Interests</h2>
              </div>
              <p class="text-xs text-slate-500">We customize your monthly camera trap dispatches and research updates based on your selections:</p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="interest_tiger" value="true" checked class="rounded text-emerald-600"/>
                  <span class="font-medium text-slate-800">🐅 Tiger Conservation (Corbett & Terai Arc)</span>
                </label>
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="interest_elephant" value="true" class="rounded text-emerald-600"/>
                  <span class="font-medium text-slate-800">🐘 Elephant Corridors (Western Ghats & Kaziranga)</span>
                </label>
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="interest_forest" value="true" checked class="rounded text-emerald-600"/>
                  <span class="font-medium text-slate-800">🌲 Forest Canopy & Wildfire Defense</span>
                </label>
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="interest_research" value="true" class="rounded text-emerald-600"/>
                  <span class="font-medium text-slate-800">🔬 Satellite Radio-Telemetry & Scat Genetics</span>
                </label>
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="interest_volunteer" value="true" class="rounded text-emerald-600"/>
                  <span class="font-medium text-slate-800">🤝 Interested in Field Volunteering</span>
                </label>
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="interest_updates" value="true" checked class="rounded text-emerald-600"/>
                  <span class="font-medium text-slate-800">📬 Receive Monthly Camera Trap Dispatches</span>
                </label>
              </div>
            </div>

            <!-- SECTION 4: Supporting KYC / Donor Document (Optional) -->
            <div class="space-y-4">
              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">4</span>
                  <h2 class="font-bold text-slate-900 text-base">Submit Supporting Documents (Optional)</h2>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold uppercase">
                  Synced to CWS Management
                </span>
              </div>
              <p class="text-xs text-slate-500">Provide your PAN Card (for 80G Form 10BE), Govt ID, CSR Board Resolution, or Payment Proof. All details are securely logged in CWS Management for verification.</p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Document Type</label>
                  <select name="documentType" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="">-- No document right now --</option>
                    <option value="PAN Card">PAN Card (80G Tax Exemption)</option>
                    <option value="Aadhaar / Govt ID">Aadhaar / Passport / Govt ID</option>
                    <option value="CSR Compliance / Board Resolution">CSR Compliance / Board Resolution</option>
                    <option value="Payment / Bank UTR Proof">Payment Screenshot / Bank UTR Proof</option>
                    <option value="MoU / Conservation Easement">MoU / Conservation Agreement</option>
                    <option value="Other Supporting Document">Other Supporting Document</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Document ID / Reference Number</label>
                  <input type="text" name="documentNumber" placeholder="e.g. ABCPV4821K or UTR Ref" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Attach File (PDF / Image)</label>
                  <input type="file" name="documentFile" accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.doc,.docx" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-emerald-800 hover:file:bg-emerald-100 cursor-pointer"/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Document Notes / Remarks</label>
                  <input type="text" name="documentNotes" placeholder="e.g. PAN copy for FY 2026-27 80G filing" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"/>
                </div>
              </div>
            </div>

            <!-- SECTION 5: Consent & Tax Acknowledgement -->
            <div class="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200/80 text-xs text-slate-600">
              <label class="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" name="consent_tax" required checked class="mt-0.5 rounded text-emerald-600"/>
                <span>I confirm that this contribution is voluntary and made from legitimate funds. Please issue an authenticated Section 80G tax receipt for Indian Income Tax filing.</span>
              </label>
              <label class="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" name="consent_marketing" checked class="mt-0.5 rounded text-emerald-600"/>
                <span>I consent to receive occasional project milestone emails, annual audited statements, and emergency field alerts.</span>
              </label>
            </div>

            <button type="submit" class="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl text-base shadow-xl shadow-emerald-600/30 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 uppercase tracking-wider">
              <span>Complete Donation & Download 80G Receipt</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </form>
        </div>
      </div>
    `;
  },

  // --- 6. CAMPAIGNS ---
  renderCampaigns() {
    const campaigns = window.cwsaStore.getCampaigns();

    return `
      <div class="space-y-8 animate-fade-in">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold text-amber-600 uppercase tracking-widest">Targeted Appeals</span>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1 font-serif-luxury">Current Fundraising Campaigns</h1>
            <p class="text-slate-600 text-xs sm:text-sm mt-1">Directly equip frontline field teams during seasonal emergency peaks.</p>
          </div>
          <button onclick="app.navigate('become-donor')" class="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow transition uppercase tracking-wider">
            General Wildlife Fund
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          ${campaigns.map(c => this.renderCampaignCard(c, false)).join('')}
        </div>
      </div>
    `;
  },

  renderCampaignCard(c, isDark = false) {
    const pct = Math.min(100, Math.round(((c.raisedAmount || 0) / c.targetAmount) * 100));

    return `
      <div class="${isDark ? 'bg-slate-900/90 border border-slate-800' : 'bg-white border border-slate-200/80'} p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
        <div class="space-y-3">
          <div class="flex justify-between items-start gap-2">
            <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase ${c.urgency === 'Urgent' ? 'bg-rose-500 text-white' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}">
              ${c.urgency} Appeal
            </span>
            <span class="text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}">Ends ${c.deadline}</span>
          </div>

          <h3 class="text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} font-serif-luxury">${c.title}</h3>
          <p class="text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'} leading-relaxed">${c.summary}</p>
        </div>

        <div class="space-y-4 pt-2">
          <div class="space-y-1.5">
            <div class="flex justify-between text-xs font-bold">
              <span class="${isDark ? 'text-emerald-400' : 'text-emerald-700'}">₹${(c.raisedAmount || 0).toLocaleString()} Raised</span>
              <span class="${isDark ? 'text-slate-400' : 'text-slate-500'}">Goal: ₹${c.targetAmount.toLocaleString()}</span>
            </div>
            <div class="w-full h-2.5 rounded-full ${isDark ? 'bg-slate-800' : 'bg-slate-100'} overflow-hidden">
              <div class="h-full bg-gradient-to-r from-amber-400 to-emerald-500 rounded-full" style="width: ${pct}%"></div>
            </div>
            <div class="flex justify-between text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}">
              <span>${pct}% achieved</span>
              <span>${c.donorCount} Guardians contributed</span>
            </div>
          </div>

          <button onclick="app.quickDonateToCampaign('${c.id}')" class="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition uppercase tracking-wider">
            Support This Appeal
          </button>
        </div>
      </div>
    `;
  },

  // --- 7. VOLUNTEER REGISTRATION ---
  renderVolunteer() {
    return `
      <div class="max-w-3xl mx-auto space-y-8 animate-fade-in">
        <div class="text-center space-y-2">
          <span class="px-4 py-1.5 bg-amber-100 text-amber-900 text-xs font-bold rounded-full uppercase tracking-widest">
            Join the Frontline Squads
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 font-serif-luxury">
            Volunteer in the Wild
          </h1>
          <p class="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
            Put your skills to work on the ground. We deploy technical, veterinary, GIS, drone, and educational volunteers to Indian national parks and bio-corridors.
          </p>
        </div>

        <div class="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-2xl">
          <form onsubmit="app.handleVolunteerRegistration(event)" class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name *</label>
                <input type="text" name="fullName" required placeholder="e.g. Aditi S. Nair" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address *</label>
                <input type="email" name="email" required placeholder="aditi@example.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Phone Number *</label>
                <input type="tel" name="phone" required placeholder="+91 99881-XXXXX" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Occupation / Background</label>
                <input type="text" name="occupation" placeholder="e.g. Biologist, GIS Specialist" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"/>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Preferred Field Region</label>
                <select name="preferredRegion" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option value="Jim Corbett / Terai Arc">Jim Corbett / Terai Arc (Tigers)</option>
                  <option value="Western Ghats / Nilgiris">Western Ghats / Nilgiris (Elephants)</option>
                  <option value="Hemis / Spiti Valley">Hemis / Spiti Valley (Snow Leopards)</option>
                  <option value="Kaziranga / Manas">Kaziranga / Manas (Rhinos & Floods)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Availability</label>
                <select name="availability" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option value="Weekends Only">Weekends Only</option>
                  <option value="Flexible (15 days/quarter)">Flexible (15 days/quarter)</option>
                  <option value="Full-time (Emergency response)">Full-time Deployment</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-2">Core Skills & Field Capabilities</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <label class="flex items-center gap-2 p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="skills" value="GIS Mapping" checked/> GIS & Satellite Mapping
                </label>
                <label class="flex items-center gap-2 p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="skills" value="Drone Piloting"/> Thermal Drone Piloting
                </label>
                <label class="flex items-center gap-2 p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="skills" value="Veterinary Care"/> Veterinary Care & First Aid
                </label>
                <label class="flex items-center gap-2 p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="skills" value="Field Photography"/> Wildlife Photography
                </label>
                <label class="flex items-center gap-2 p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="skills" value="Community Outreach"/> School & Village Outreach
                </label>
                <label class="flex items-center gap-2 p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" name="skills" value="Data Analytics"/> Bio-Statistics & AI Traps
                </label>
              </div>
            </div>

            <button type="submit" class="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-xl transition uppercase tracking-wider text-sm">
              Submit Volunteer Application
            </button>
          </form>
        </div>
      </div>
    `;
  },

  // --- 8. CONTACT US ---
  renderContact() {
    const org = window.cwsaStore.state.organization;

    return `
      <div class="max-w-4xl mx-auto space-y-10 animate-fade-in">
        <div class="text-center space-y-2">
          <span class="px-4 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-widest">
            Reach Out
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 font-serif-luxury">
            Contact CWSA Headquarters
          </h1>
          <p class="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">Have questions about donation receipts, corporate CSR grants, or wildlife reporting?</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <h2 class="font-bold text-slate-900 text-lg font-serif-luxury">Headquarters Information</h2>
            
            <div class="space-y-4 text-xs text-slate-600">
              <div class="flex items-start gap-3">
                <span class="text-xl">📍</span>
                <div>
                  <strong class="text-slate-800">Conservation Complex:</strong><br/>
                  ${org.address}
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="text-xl">✉️</span>
                <div>
                  <strong class="text-slate-800">Donor Support:</strong><br/>
                  ${org.email}
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="text-xl">📞</span>
                <div>
                  <strong class="text-slate-800">Directorate Lines:</strong><br/>
                  ${org.phone}
                </div>
              </div>

              <div class="flex items-start gap-3 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900">
                <span class="text-xl">🚨</span>
                <div>
                  <strong class="font-bold">24x7 Wildlife Emergency Helpline:</strong><br/>
                  ${org.emergencyHelpline} (Poaching & Animal Rescue)
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm">
            <h2 class="font-bold text-slate-900 text-lg mb-4 font-serif-luxury">Send a Message</h2>
            <form onsubmit="app.handleContactSubmit(event)" class="space-y-4 text-xs">
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Your Name *</label>
                <input type="text" required placeholder="Name" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
              </div>
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Email Address *</label>
                <input type="email" required placeholder="name@domain.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
              </div>
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Subject</label>
                <input type="text" placeholder="CSR Collaboration / Tax Receipt Inquiry" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
              </div>
              <div>
                <label class="block font-bold text-slate-700 uppercase mb-1">Message *</label>
                <textarea rows="4" required placeholder="How can we assist you?" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
              </div>
              <button type="submit" class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  // --- 9. FAQ ---
  renderFAQ() {
    const faqs = window.cwsaStore.state.faqs;

    return `
      <div class="max-w-3xl mx-auto space-y-8 animate-fade-in">
        <div class="text-center space-y-2">
          <span class="px-4 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 font-serif-luxury">
            Common Questions Answered
          </h1>
          <p class="text-slate-600 text-xs sm:text-sm">Everything you need to know about Section 80G tax deductions and verified conservation telemetry.</p>
        </div>

        <div class="space-y-4">
          ${faqs.map((faq, idx) => `
            <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-2 hover:border-emerald-500 transition">
              <span class="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">${faq.category}</span>
              <h3 class="font-bold text-slate-900 text-base font-serif-luxury">${faq.question}</h3>
              <p class="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">${faq.answer}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};

window.CWSA_PUBLIC = CWSA_PUBLIC_VIEWS;
