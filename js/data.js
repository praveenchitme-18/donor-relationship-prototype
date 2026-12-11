/**
 * CWSA - Conservation Wildlife Sanctuary Association
 * Initial Mock Database & Domain Entities
 */

const CWSA_INITIAL_DATA = {
  organization: {
    name: "Conservation Wildlife Sanctuary Association (CWSA)",
    tagline: "Protecting Endangered Wildlife & Restoring Vital Ecosystems",
    established: 2012,
    registrationNumber: "CWSA-NGO-IND-2012-8849",
    taxExemptionCode: "80G/12AA-REG-2014-9901",
    email: "support@cwsa-wildlife.org",
    phone: "+91 (11) 2894-0199",
    emergencyHelpline: "+91 98100-WILD-911",
    merchantUpiId: "cwsa.wildlife@okhdfcbank",
    beneficiaryName: "CWSA Wildlife Sanctuary",
    address: "Wildlife Conservation Complex, Sanctuary Road, Dehradun, Uttarakhand - 248001, India",
    impactStats: {
      acresProtected: "485,000+",
      patrolHoursLogged: "128,400+",
      speciesTracked: "42",
      antiPoachingArrestsAssisted: "84",
      communitiesTrained: "120+",
      survivalRateImprovement: "+34%"
    }
  },

  projects: [
    {
      id: "PROJ-TIGER-01",
      title: "Project Panthera: Corbett Tiger Corridor Guardian",
      species: "Bengal Tiger (Panthera tigris)",
      category: "Tiger Conservation",
      location: "Jim Corbett National Park & Terai Arc, Uttarakhand",
      leadBiologist: "Dr. Ananya Roy, Ph.D. (Carnivore Ecology)",
      targetAmount: 2500000,
      raisedAmount: 1980000,
      status: "active",
      urgency: "High",
      summary: "Equipping 40 anti-poaching forest rangers with thermal night-vision gear, camera traps, and rapid drone response systems across 120km of critical tiger migration corridors.",
      description: "Human-tiger conflicts and poaching networks along peripheral tiger reserves threaten young dispersing tigers. This initiative sustains full-time community patrol units, solar-powered water holes, and AI camera trap arrays that detect unauthorized human intrusions in real-time.",
      imageUrl: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80",
      milestones: [
        { name: "30 AI-enabled camera traps deployed", status: "Completed", date: "2026-02-15" },
        { name: "Night-vision thermal scopes supplied to 4 ranger teams", status: "Completed", date: "2026-05-10" },
        { name: "Revival of 4 natural freshwater wetlands in core buffer", status: "In Progress", date: "2026-08-30" },
        { name: "Winter corridor acoustic monitoring installation", status: "Planned", date: "2026-12-15" }
      ],
      verifiedUpdates: [
        {
          id: "UPD-T-101",
          date: "2026-11-10",
          title: "Breeding Tigress 'CT-08' Recorded with 3 Healthy Cubs",
          author: "Field Officer R. S. Negi",
          verified: true,
          verificationBadge: "Verified by Forest Department & GPS Tag",
          content: "Camera trap station #14 captured tigress CT-08 escorting three healthy 4-month-old cubs into the Ramganga riverbed corridor. All cubs appear well-nourished with zero evidence of snare injuries.",
          evidenceUrl: "Camera Trap Record #CT-CORB-2026-904"
        },
        {
          id: "UPD-T-102",
          date: "2026-09-22",
          title: "Poaching Snare Sweep Neutralizes 14 Wire Traps",
          author: "Rapid Anti-Poaching Task Force Beta",
          verified: true,
          verificationBadge: "Official Law Enforcement Dispatch",
          content: "Ranger patrol teams completed an intensive 48-hour sweep along the southeastern forest boundary. Fourteen illegal wire foot snares were located and safely dismantled before any wildlife was harmed.",
          evidenceUrl: "Patrol Logbook #AP-882-UTK"
        }
      ]
    },
    {
      id: "PROJ-ELEPHANT-02",
      title: "Western Ghats & Kaziranga Asian Elephant Corridors",
      species: "Asian Elephant (Elephas maximus)",
      category: "Elephant Conservation",
      location: "Kaziranga Basin, Assam & Nilgiris, Tamil Nadu",
      leadBiologist: "Dr. K. Ramanathan (Wildlife Biologist)",
      targetAmount: 3500000,
      raisedAmount: 2840000,
      status: "active",
      urgency: "Critical",
      summary: "Securing right-of-passage elephant migratory paths, mitigating railway collisions through early-warning seismic detectors, and training local rapid response teams.",
      description: "Fragmentation of ancient matriarchal migration routes causes catastrophic human-elephant conflict and crop raiding. We build bee-fence ecological barriers, install solar infrared motion alarms along railway tracks, and secure privately owned tea-garden bottlenecks.",
      imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80",
      milestones: [
        { name: "Seismic infrasound elephant detector along railway track", status: "Completed", date: "2026-03-01" },
        { name: "18 km community honeybee bio-fencing erected", status: "Completed", date: "2026-07-12" },
        { name: "Emergency elephant rescue mobile clinic operationalized", status: "In Progress", date: "2026-10-05" },
        { name: "Village grain store elephant-proof reinforcements", status: "Planned", date: "2027-01-20" }
      ],
      verifiedUpdates: [
        {
          id: "UPD-E-201",
          date: "2026-11-04",
          title: "Zero Train Elephant Strikes Recorded in Monitored Sector (6 Months)",
          author: "Kaziranga Railway Safety Cell",
          verified: true,
          verificationBadge: "Verified by Regional Railway Division",
          content: "The automated optical and seismic sensor grid detected 17 herd crossings at midnight, allowing locomotive engineers to slow down and avoid accidents entirely.",
          evidenceUrl: "Sensor Log #KAZ-RR-2026-NOV"
        }
      ]
    },
    {
      id: "PROJ-LEOPARD-03",
      title: "High-Altitude Snow Leopard Research & Radio-Telemetry",
      species: "Snow Leopard (Panthera uncia)",
      category: "Wildlife Research",
      location: "Hemis National Park & Spiti Valley, Ladakh / HP",
      leadBiologist: "Tenzin Dorjee & Dr. Sarah Jenkins",
      targetAmount: 1800000,
      raisedAmount: 1420000,
      status: "active",
      urgency: "Medium",
      summary: "Equipping research teams with satellite GPS telemetry collars, community predator-proof corral construction, and non-invasive genetic scat analysis.",
      description: "Known as the 'Ghost of the Mountains', snow leopards face retaliatory killings by pastoralist herders and climate shifts affecting mountain ungulates (Blue Sheep and Ibex). CWSA partners with local monasteries and pastoralists.",
      imageUrl: "https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=800&q=80",
      milestones: [
        { name: "Satellite GPS collaring of 3 adult snow leopards", status: "Completed", date: "2026-04-18" },
        { name: "45 reinforced predator-proof livestock corrals built", status: "Completed", date: "2026-08-14" },
        { name: "Genetic mapping of Spiti Valley population", status: "In Progress", date: "2026-11-01" }
      ],
      verifiedUpdates: [
        {
          id: "UPD-L-301",
          date: "2026-10-18",
          title: "Satellite Collar #SL-04 Reveals 2,100 sq km Trans-Boundary Territory",
          author: "Ladakh Snow Leopard Research Team",
          verified: true,
          verificationBadge: "Satellite GPS Telemetry Verified",
          content: "Male snow leopard tagged in Hemis traveled through high ridges at 4,900m altitude. Data proves critical linkage between Indian and Tibetan buffer zones.",
          evidenceUrl: "Argos Satellite Stream #LEO-IND-492"
        }
      ]
    },
    {
      id: "PROJ-FOREST-04",
      title: "Ancient Forest Canopy Preservation & Fire Rapid Response",
      species: "Western Ghats Biodiversity Hotspot",
      category: "Forest Protection",
      location: "Anamalai & Silent Valley Rainforest Reserves",
      leadBiologist: "Meera Subramanian (Forestry Specialist)",
      targetAmount: 2000000,
      raisedAmount: 1650000,
      status: "active",
      urgency: "High",
      summary: "Establishing solar fire-watch towers, aerial drone thermal patrols for early wildfire detection, and native tree seed-ball dispersal campaigns.",
      description: "Tropical evergreen forests harbor thousands of endemic flora, hornbills, and endangered lion-tailed macaques. Rapid dry-season wildfires can devastate thousands of pristine hectares within hours.",
      imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
      milestones: [
        { name: "Installation of 2 solar-powered infrared fire towers", status: "Completed", date: "2026-01-30" },
        { name: "Distribution of 50,000 indigenous seed balls", status: "Completed", date: "2026-06-15" },
        { name: "Drone thermal patrol network for dry season", status: "In Progress", date: "2026-11-20" }
      ],
      verifiedUpdates: [
        {
          id: "UPD-F-401",
          date: "2026-11-15",
          title: "Early Drone Detection Extinguishes Lightning Forest Fire in 45 Minutes",
          author: "Western Ghats Fire Patrol Cell",
          verified: true,
          verificationBadge: "Forest Dept Fire Dispatch #WG-FIRE-2026",
          content: "Thermal drone spotted a lightning strike fire in remote Shola grasslands. Rapid ground crews reached and subdued the blaze before canopy transition.",
          evidenceUrl: "Thermal Geo-tag Log #DRONE-WG-09"
        }
      ]
    },
    {
      id: "PROJ-RHINO-05",
      title: "Greater One-Horned Rhino Anti-Poaching Armour",
      species: "Greater One-Horned Rhinoceros (Rhinoceros unicornis)",
      category: "Wildlife Research",
      location: "Manas National Park & Kaziranga, Assam",
      leadBiologist: "Pranjal Barua (Senior Conservation Biologist)",
      targetAmount: 2200000,
      raisedAmount: 2150000,
      status: "active",
      urgency: "Critical",
      summary: "Boats for river patrol during monsoon floods, K9 anti-poaching dog squads, and veterinary treatment for orphaned rhino calves.",
      description: "Annual monsoon deluges force rhinos out of highland shelters toward human-dominated highways. Our patrol boats and K9 tracker units ensure round-the-clock safety.",
      imageUrl: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80",
      milestones: [
        { name: "2 speedboats procured for Brahmaputra flood patrols", status: "Completed", date: "2026-05-02" },
        { name: "K9 Tracker Dog 'Bruno' completes scent tracking course", status: "Completed", date: "2026-07-20" },
        { name: "Emergency orphan rhino foster paddock upgraded", status: "Completed", date: "2026-10-10" }
      ],
      verifiedUpdates: [
        {
          id: "UPD-R-501",
          date: "2026-10-29",
          title: "Orphaned Calf 'Brahma' Released Successfully into Manas Core",
          author: "Veterinary Rescue Team Assam",
          verified: true,
          verificationBadge: "CWSA Wildlife Rescue Center Certification",
          content: "After 18 months of intensive rehabilitation, female calf Brahma was returned to the wild. She is currently grazing peacefully with a resident wild sub-adult group.",
          evidenceUrl: "Rehab Case File #RH-ASSAM-2025-02"
        }
      ]
    }
  ],

  campaigns: [
    {
      id: "CAMP-2026-01",
      title: "Monsoon Emergency Anti-Poaching Fund",
      category: "Emergency Appeal",
      targetAmount: 1500000,
      raisedAmount: 1220000,
      donorCount: 142,
      deadline: "2026-12-31",
      status: "Active",
      urgency: "Urgent",
      summary: "Equip frontline anti-poaching forest guards with waterproof satellite radios, solar charging hubs, and emergency rations during heavy monsoon inundations.",
      relatedProjectId: "PROJ-TIGER-01"
    },
    {
      id: "CAMP-2026-02",
      title: "Save the Nilgiri Elephant Corridor Bottleneck",
      category: "Land & Habitat",
      targetAmount: 3000000,
      raisedAmount: 2350000,
      donorCount: 210,
      deadline: "2027-03-31",
      status: "Active",
      urgency: "High",
      summary: "Acquiring conservation easements and installing community bio-fencing to bridge an 8-kilometer fragmented corridor used by 800+ wild elephants.",
      relatedProjectId: "PROJ-ELEPHANT-02"
    },
    {
      id: "CAMP-2026-03",
      title: "Snow Leopard Satellite Collar & Genetic Census",
      category: "Scientific Research",
      targetAmount: 1000000,
      raisedAmount: 780000,
      donorCount: 95,
      deadline: "2027-01-15",
      status: "Active",
      urgency: "Normal",
      summary: "Funding 5 cutting-edge Iridium satellite telemetry collars and DNA scat processing kits for Ladakh's harsh winter research expedition.",
      relatedProjectId: "PROJ-LEOPARD-03"
    },
    {
      id: "CAMP-2026-04",
      title: "Wildfire Drone Early-Warning Patrols",
      category: "Forest Protection",
      targetAmount: 1200000,
      raisedAmount: 1150000,
      donorCount: 130,
      deadline: "2026-12-15",
      status: "Active",
      urgency: "High",
      summary: "Deploying high-altitude thermal surveillance drones to spot and extinguish illegal slash-and-burn and accidental lightning fires in Western Ghats.",
      relatedProjectId: "PROJ-FOREST-04"
    }
  ],

  donors: [
    {
      id: "DNR-1001",
      fullName: "Vikramaditya Sharma",
      email: "vikram.sharma@example.com",
      mobile: "+91 98201-44589",
      city: "Mumbai",
      state: "Maharashtra",
      donorType: "Individual",
      preferredLanguage: "English",
      createdAt: "2025-03-12",
      interests: {
        species: ["Bengal Tiger", "Forest Protection"],
        tigerConservation: true,
        elephantConservation: false,
        forestProtection: true,
        wildlifeResearch: true,
        volunteerInterest: true,
        receiveProjectUpdates: true
      },
      relationship: {
        lastCommunicationDate: "2026-11-12",
        totalContribution: 65000,
        donationCount: 6,
        preferredContactMethod: "Email",
        engagementStatus: "Highly Engaged",
        followUpDate: "2026-12-01",
        consentMarketing: true,
        consentDataSharing: false,
        notes: "Very interested in camera trap footage from Corbett. Inquired about sponsoring ranger thermal vision kit."
      }
    },
    {
      id: "DNR-1002",
      fullName: "Pooja V. Iyer",
      email: "pooja.iyer@naturemail.org",
      mobile: "+91 94441-23901",
      city: "Bengaluru",
      state: "Karnataka",
      donorType: "Individual",
      preferredLanguage: "English",
      createdAt: "2025-06-20",
      interests: {
        species: ["Asian Elephant", "Forest Protection"],
        tigerConservation: false,
        elephantConservation: true,
        forestProtection: true,
        wildlifeResearch: false,
        volunteerInterest: true,
        receiveProjectUpdates: true
      },
      relationship: {
        lastCommunicationDate: "2026-10-25",
        totalContribution: 38000,
        donationCount: 4,
        preferredContactMethod: "WhatsApp",
        engagementStatus: "Regular",
        followUpDate: "2026-12-10",
        consentMarketing: true,
        consentDataSharing: false,
        notes: "Active participant in Western Ghats corridor awareness webinar. Donates quarterly."
      }
    },
    {
      id: "DNR-1003",
      fullName: "Apex Global CSR Foundation (Rep: Rahul Mehta)",
      email: "csr-director@apexcorp.in",
      mobile: "+91 98112-99882",
      city: "New Delhi",
      state: "Delhi NCR",
      donorType: "Corporate",
      preferredLanguage: "English",
      createdAt: "2024-11-15",
      interests: {
        species: ["Bengal Tiger", "Asian Elephant", "Wildlife Research"],
        tigerConservation: true,
        elephantConservation: true,
        forestProtection: true,
        wildlifeResearch: true,
        volunteerInterest: false,
        receiveProjectUpdates: true
      },
      relationship: {
        lastCommunicationDate: "2026-11-05",
        totalContribution: 550000,
        donationCount: 3,
        preferredContactMethod: "Email",
        engagementStatus: "Highly Engaged",
        followUpDate: "2026-11-28",
        consentMarketing: true,
        consentDataSharing: true,
        notes: "Major CSR partner. Requires formal audited 80G utilisation certificates and quarterly camera trap reports for board presentation."
      }
    },
    {
      id: "DNR-1004",
      fullName: "Dr. Sunita Deshmukh",
      email: "sunita.d@puneuniv.edu",
      mobile: "+91 98500-11234",
      city: "Pune",
      state: "Maharashtra",
      donorType: "Individual",
      preferredLanguage: "Hindi",
      createdAt: "2025-01-08",
      interests: {
        species: ["Snow Leopard", "Wildlife Research"],
        tigerConservation: false,
        elephantConservation: false,
        forestProtection: false,
        wildlifeResearch: true,
        volunteerInterest: true,
        receiveProjectUpdates: true
      },
      relationship: {
        lastCommunicationDate: "2026-08-14",
        totalContribution: 22000,
        donationCount: 2,
        preferredContactMethod: "Email",
        engagementStatus: "Occasional",
        followUpDate: "2026-11-25",
        consentMarketing: true,
        consentDataSharing: false,
        notes: "Interested in genetics of snow leopards in Spiti. Needs follow-up regarding upcoming research summary."
      }
    },
    {
      id: "DNR-1005",
      fullName: "Anand R. Verma",
      email: "anand.verma77@gmail.com",
      mobile: "+91 97118-44211",
      city: "Jaipur",
      state: "Rajasthan",
      donorType: "Individual",
      preferredLanguage: "Hindi",
      createdAt: "2024-04-10",
      interests: {
        species: ["Forest Protection"],
        tigerConservation: false,
        elephantConservation: false,
        forestProtection: true,
        wildlifeResearch: false,
        volunteerInterest: false,
        receiveProjectUpdates: false
      },
      relationship: {
        lastCommunicationDate: "2026-03-12",
        totalContribution: 10000,
        donationCount: 1,
        preferredContactMethod: "Mobile",
        engagementStatus: "At Risk / Lapsed",
        followUpDate: "2026-11-20",
        consentMarketing: false,
        consentDataSharing: false,
        notes: "Has not contributed in 8+ months. Send friendly re-engagement letter with forest fire prevention achievements."
      }
    },
    {
      id: "DNR-1006",
      fullName: "Himachal Ecocare Society",
      email: "contact@himecocare.org",
      mobile: "+91 94180-88221",
      city: "Shimla",
      state: "Himachal Pradesh",
      donorType: "Organisation",
      preferredLanguage: "English",
      createdAt: "2025-08-01",
      interests: {
        species: ["Snow Leopard", "Forest Protection"],
        tigerConservation: false,
        elephantConservation: false,
        forestProtection: true,
        wildlifeResearch: true,
        volunteerInterest: true,
        receiveProjectUpdates: true
      },
      relationship: {
        lastCommunicationDate: "2026-10-10",
        totalContribution: 45000,
        donationCount: 3,
        preferredContactMethod: "Email",
        engagementStatus: "Regular",
        followUpDate: "2026-12-15",
        consentMarketing: true,
        consentDataSharing: false,
        notes: "Co-hosts school outreach programs in Spiti valley. Enthusiastic supporter."
      }
    }
  ],

  donations: [
    {
      id: "TXN-2026-8801",
      donorId: "DNR-1001",
      donorName: "Vikramaditya Sharma",
      donorEmail: "vikram.sharma@example.com",
      amount: 15000,
      currency: "INR",
      donationDate: "2026-11-08",
      paymentMethod: "UPI",
      donationPurpose: "Thermal Night-Vision Scope for Corbett Tiger Rangers",
      projectId: "PROJ-TIGER-01",
      campaignId: "CAMP-2026-01",
      isRecurring: true,
      recurrenceFrequency: "Monthly",
      receiptNumber: "CWSA-80G-2026-99120",
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    },
    {
      id: "TXN-2026-8745",
      donorId: "DNR-1002",
      donorName: "Pooja V. Iyer",
      donorEmail: "pooja.iyer@naturemail.org",
      amount: 10000,
      currency: "INR",
      donationDate: "2026-10-24",
      paymentMethod: "Credit Card",
      donationPurpose: "Bee-Fencing Installation in Nilgiri Elephant Corridor",
      projectId: "PROJ-ELEPHANT-02",
      campaignId: "CAMP-2026-02",
      isRecurring: true,
      recurrenceFrequency: "Quarterly",
      receiptNumber: "CWSA-80G-2026-98845",
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    },
    {
      id: "TXN-2026-8600",
      donorId: "DNR-1003",
      donorName: "Apex Global CSR Foundation",
      donorEmail: "csr-director@apexcorp.in",
      amount: 250000,
      currency: "INR",
      donationDate: "2026-09-15",
      paymentMethod: "Cheque / Wire Transfer",
      donationPurpose: "Annual Grant for Tiger Anti-Poaching Task Force & Drones",
      projectId: "PROJ-TIGER-01",
      campaignId: "CAMP-2026-01",
      isRecurring: false,
      recurrenceFrequency: "One-time",
      receiptNumber: "CWSA-80G-2026-98102",
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    },
    {
      id: "TXN-2026-8512",
      donorId: "DNR-1004",
      donorName: "Dr. Sunita Deshmukh",
      donorEmail: "sunita.d@puneuniv.edu",
      amount: 12000,
      currency: "INR",
      donationDate: "2026-08-12",
      paymentMethod: "Net Banking",
      donationPurpose: "Snow Leopard Satellite GPS Collar Tagging Expedition",
      projectId: "PROJ-LEOPARD-03",
      campaignId: "CAMP-2026-03",
      isRecurring: false,
      recurrenceFrequency: "One-time",
      receiptNumber: "CWSA-80G-2026-97640",
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    },
    {
      id: "TXN-2026-8409",
      donorId: "DNR-1001",
      donorName: "Vikramaditya Sharma",
      donorEmail: "vikram.sharma@example.com",
      amount: 15000,
      currency: "INR",
      donationDate: "2026-10-08",
      paymentMethod: "UPI",
      donationPurpose: "Thermal Night-Vision Scope for Corbett Tiger Rangers",
      projectId: "PROJ-TIGER-01",
      campaignId: "CAMP-2026-01",
      isRecurring: true,
      recurrenceFrequency: "Monthly",
      receiptNumber: "CWSA-80G-2026-97420",
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    },
    {
      id: "TXN-2026-8290",
      donorId: "DNR-1006",
      donorName: "Himachal Ecocare Society",
      donorEmail: "contact@himecocare.org",
      amount: 20000,
      currency: "INR",
      donationDate: "2026-07-28",
      paymentMethod: "Net Banking",
      donationPurpose: "Predator-Proof Corral Construction for Mountain Pastoralists",
      projectId: "PROJ-LEOPARD-03",
      campaignId: "CAMP-2026-03",
      isRecurring: false,
      recurrenceFrequency: "One-time",
      receiptNumber: "CWSA-80G-2026-96991",
      taxExemptionNumber: "CWSA/80G/AAATC1298/2026",
      status: "Completed"
    }
  ],

  volunteers: [
    {
      id: "VOL-2026-01",
      fullName: "Aditi S. Nair",
      email: "aditi.nair@biotech.ac.in",
      phone: "+91 99881-22334",
      city: "Kochi",
      state: "Kerala",
      occupation: "Ecologist / GIS Researcher",
      skills: ["GIS Mapping", "Field Photography", "Wildlife Census"],
      preferredRegion: "Western Ghats / Anamalai",
      availability: "Flexible (15 days/quarter)",
      status: "Approved",
      assignedProject: "PROJ-FOREST-04",
      appliedDate: "2026-03-10"
    },
    {
      id: "VOL-2026-02",
      fullName: "Rohan Kapoor",
      email: "rohan.k@techforge.io",
      phone: "+91 98199-55667",
      city: "Gurugram",
      state: "Haryana",
      occupation: "Software Engineer / Drone Pilot",
      skills: ["Drone Piloting", "Thermal Imaging Data", "IT Infrastructure"],
      preferredRegion: "Jim Corbett / Terai Arc",
      availability: "Weekends Only",
      status: "Approved",
      assignedProject: "PROJ-TIGER-01",
      appliedDate: "2026-05-18"
    },
    {
      id: "VOL-2026-03",
      fullName: "Deepa N. Sengupta",
      email: "deepa.sengupta@kolkatavets.org",
      phone: "+91 98300-77112",
      city: "Kolkata",
      state: "West Bengal",
      occupation: "Wildlife Veterinarian",
      skills: ["Veterinary Care", "Orphan Rehabilitation", "Field First Aid"],
      preferredRegion: "Kaziranga / Northeast India",
      availability: "Full-time (Emergency response)",
      status: "Approved",
      assignedProject: "PROJ-RHINO-05",
      appliedDate: "2026-07-22"
    },
    {
      id: "VOL-2026-04",
      fullName: "Sanjay B. Rathore",
      email: "sanjay.rathore@jaipurarts.in",
      phone: "+91 94140-66778",
      city: "Jaipur",
      state: "Rajasthan",
      occupation: "School Educator & Naturalist",
      skills: ["Community Outreach", "Public Speaking", "Wildlife Photography"],
      preferredRegion: "Ranthambore / Thar Grasslands",
      availability: "Weekends Only",
      status: "Under Review",
      assignedProject: "PROJ-TIGER-01",
      appliedDate: "2026-11-02"
    }
  ],

  feedback: [
    {
      id: "FDB-2026-01",
      donorId: "DNR-1001",
      donorName: "Vikramaditya Sharma",
      date: "2026-11-12",
      communicationSatisfaction: 5,
      impactUnderstanding: 5,
      suggestedImprovements: "The camera trap photos in the monthly dispatch are magnificent. Would love to have a short 30-second video clip if bandwidth allows.",
      wouldSupportAnotherProject: true,
      rawComments: "Very transparent reporting. Seeing tigress CT-08 and her cubs makes me proud to contribute monthly.",
      category: "Positive Feedback",
      sentiment: "Positive",
      staffResolutionStatus: "Reviewed & Noted"
    },
    {
      id: "FDB-2026-02",
      donorId: "DNR-1002",
      donorName: "Pooja V. Iyer",
      date: "2026-10-25",
      communicationSatisfaction: 4,
      impactUnderstanding: 4,
      suggestedImprovements: "Please send WhatsApp updates only once a month instead of fortnightly, as I travel frequently.",
      wouldSupportAnotherProject: true,
      rawComments: "Great project in Nilgiris! The bee-fencing approach is humane and sustainable. Just refine the message frequency.",
      category: "Suggestions",
      sentiment: "Neutral",
      staffResolutionStatus: "Actioned - Cadence Adjusted"
    },
    {
      id: "FDB-2026-03",
      donorId: "DNR-1004",
      donorName: "Dr. Sunita Deshmukh",
      date: "2026-08-20",
      communicationSatisfaction: 3,
      impactUnderstanding: 4,
      suggestedImprovements: "My 80G tax receipt was initially sent with an extra zero in the PIN code, but the accounts team corrected it within 48 hours.",
      wouldSupportAnotherProject: true,
      rawComments: "Good research in Spiti, but please double check donor address formatting on automated receipt generation.",
      category: "Donation-related Problems",
      sentiment: "Neutral",
      staffResolutionStatus: "Resolved & Fixed"
    },
    {
      id: "FDB-2026-04",
      donorId: "DNR-1005",
      donorName: "Anand R. Verma",
      date: "2026-04-02",
      communicationSatisfaction: 2,
      impactUnderstanding: 2,
      suggestedImprovements: "I received three follow-up calls in two days from different volunteers asking for extra donations. It felt overwhelming.",
      wouldSupportAnotherProject: false,
      rawComments: "Please coordinate your calling team. I only wanted to give a one-time grant for the forest reserve.",
      category: "Communication Problems",
      sentiment: "Negative",
      staffResolutionStatus: "Flagged - Do Not Call List"
    },
    {
      id: "FDB-2026-05",
      donorId: "DNR-1003",
      donorName: "Apex Global CSR Foundation",
      date: "2026-09-20",
      communicationSatisfaction: 5,
      impactUnderstanding: 5,
      suggestedImprovements: "Our corporate CSR audit committee requests automated quarterly consolidated fund utilization certificates.",
      wouldSupportAnotherProject: true,
      rawComments: "Exceptional field accountability. The anti-poaching ranger telemetry logs provided solid compliance for our Board ESG review.",
      category: "Positive Feedback",
      sentiment: "Positive",
      staffResolutionStatus: "Reviewed & Noted"
    }
  ],

  emailTemplates: [
    {
      id: "TMPL-01",
      code: "WELCOME_DONOR",
      name: "New Donor Welcome & Wildlife Guardianship Kit",
      subject: "Welcome to the Wildlife Guardian Family, {{donor_name}}!",
      body: "Dear {{donor_name}},\n\nThank you for standing with India's most endangered wildlife. Your support empowers frontline anti-poaching rangers, secures migratory corridors, and equips scientific field teams.\n\nYour 80G Tax Exemption Certificate and Guardian Badge are ready in your donor portal.\n\nWarm regards,\nCWSA Conservation Directorate",
      category: "Onboarding"
    },
    {
      id: "TMPL-02",
      code: "TAX_RECEIPT_80G",
      name: "80G Official Tax Exemption Receipt & Acknowledgment",
      subject: "Your Official 80G Tax Exemption Receipt #{{receipt_number}}",
      body: "Dear {{donor_name}},\n\nWe acknowledge with gratitude your contribution of {{amount}} towards '{{project_name}}'. Under Section 80G of the Income Tax Act, this donation qualifies for deduction.\n\nReceipt Number: {{receipt_number}}\nDate: {{donation_date}}\n\nPlease download your authenticated digital certificate from your portal.\n\nCWSA Accounts Cell",
      category: "Donation"
    },
    {
      id: "TMPL-03",
      code: "FIELD_DISPATCH",
      name: "Verified Field Impact Dispatch (Camera Trap & Ranger Logs)",
      subject: "Field Dispatch: Verified Impact from {{project_name}}",
      body: "Dear {{donor_name}},\n\nHere is your verified field update from the ground: {{update_title}}.\n\nThanks to your contributions, our teams on the ground have completed key safety sweeps and corridor preservation. See the camera trap footage and biological logs inside your dashboard.\n\nCWSA Field Operations",
      category: "Impact"
    },
    {
      id: "TMPL-04",
      code: "RECURRING_REMINDER",
      name: "Monthly / Annual Guardian Renewal Reminder",
      subject: "Your Ongoing Wildlife Guardian Contribution - Impact Summary",
      body: "Dear {{donor_name}},\n\nYour recurring support of {{amount}} is scheduled for processing. Your continuous backing provides anti-poaching teams with uninterrupted rations, satellite telemetry, and solar waterhole power.\n\nThank you for being their constant guardian.\n\nCWSA Directorate",
      category: "Retention"
    }
  ],

  emailLogs: [
    {
      id: "LOG-EM-901",
      to: "vikram.sharma@example.com",
      recipientName: "Vikramaditya Sharma",
      subject: "Your Official 80G Tax Exemption Receipt #CWSA-80G-2026-99120",
      templateCode: "TAX_RECEIPT_80G",
      sentAt: "2026-11-08 10:15 AM",
      status: "Delivered & Opened",
      openRate: "Opened 3x"
    },
    {
      id: "LOG-EM-902",
      to: "pooja.iyer@naturemail.org",
      recipientName: "Pooja V. Iyer",
      subject: "Field Dispatch: Verified Impact from Western Ghats Elephant Corridors",
      templateCode: "FIELD_DISPATCH",
      sentAt: "2026-11-05 02:40 PM",
      status: "Delivered & Clicked",
      openRate: "Opened & Clicked link"
    },
    {
      id: "LOG-EM-903",
      to: "csr-director@apexcorp.in",
      recipientName: "Apex Global CSR Foundation",
      subject: "Official 80G Tax Exemption Receipt #CWSA-80G-2026-98102 & ESG Audit Log",
      templateCode: "TAX_RECEIPT_80G",
      sentAt: "2026-09-15 11:00 AM",
      status: "Delivered & Downloaded",
      openRate: "Downloaded PDF"
    }
  ],

  users: [
    {
      id: "USR-001",
      name: "Dr. Rajeshwar Sen",
      email: "director@cwsa-wildlife.org",
      role: "Administrator",
      title: "Executive Director & Chief Conservator",
      permissions: ["ALL_ACCESS", "MANAGE_DONORS", "MANAGE_DOCUMENTS", "MANAGE_FINANCE", "USER_MANAGEMENT", "SYSTEM_SETTINGS"]
    },
    {
      id: "USR-002",
      name: "Shalini Murthy",
      email: "donors@cwsa-wildlife.org",
      role: "Regular Staff",
      title: "Donor Relations & Communications Lead",
      permissions: ["VIEW_DONORS", "EDIT_DONORS", "MANAGE_DOCUMENTS", "SEND_COMMUNICATIONS", "VIEW_PROJECTS", "VIEW_REPORTS"]
    },
    {
      id: "USR-003",
      name: "Captain Devraj Singh",
      email: "patrol@cwsa-wildlife.org",
      role: "Regular Staff",
      title: "Field Operations & Volunteer Coordinator",
      permissions: ["VIEW_VOLUNTEERS", "EDIT_VOLUNTEERS", "VIEW_DOCUMENTS", "POST_FIELD_UPDATES", "VIEW_PROJECTS"]
    }
  ],

  donorDocuments: [
    {
      id: "DOC-2026-101",
      donorId: "DNR-1001",
      donorName: "Vikramaditya Sharma",
      donorEmail: "vikram.sharma@example.com",
      donorType: "Individual",
      documentType: "PAN Card",
      documentTitle: "PAN Card for Section 80G Form 10BE Filing",
      documentNumber: "ABCPV4821K",
      fileName: "vikram_sharma_pan_kyc.pdf",
      fileSize: "184 KB",
      fileType: "application/pdf",
      fileDataUrl: null,
      submittedAt: "2026-11-08",
      source: "Donor Portal",
      status: "Verified",
      reviewedBy: "Shalini Murthy",
      reviewedAt: "2026-11-09",
      notes: "Submitted for FY 2026-27 consolidated 80G tax filing.",
      staffRemarks: "PAN verified against Income Tax 10BE format. Ready for annual tax certificate."
    },
    {
      id: "DOC-2026-102",
      donorId: "DNR-1003",
      donorName: "Apex Global CSR Foundation (Rep: Rahul Mehta)",
      donorEmail: "csr-director@apexcorp.in",
      donorType: "Corporate",
      documentType: "CSR Compliance / Board Resolution",
      documentTitle: "FY 2026-27 CSR Grant Approval & Form CSR-1",
      documentNumber: "CSR-APEX-2026-884",
      fileName: "apex_board_resolution_csr1.pdf",
      fileSize: "412 KB",
      fileType: "application/pdf",
      fileDataUrl: null,
      submittedAt: "2026-09-14",
      source: "Staff Logged",
      status: "Verified",
      reviewedBy: "Dr. Rajeshwar Sen",
      reviewedAt: "2026-09-15",
      notes: "Signed corporate CSR board resolution for ₹2,50,000 Corbett Tiger Patrol grant.",
      staffRemarks: "Audited CSR-1 and PAN verified. Utilization certificate schedule linked."
    },
    {
      id: "DOC-2026-103",
      donorId: "DNR-1002",
      donorName: "Pooja V. Iyer",
      donorEmail: "pooja.iyer@naturemail.org",
      donorType: "Individual",
      documentType: "Aadhaar / Govt ID",
      documentTitle: "Address & Identity Proof (Masked Aadhaar)",
      documentNumber: "XXXX-XXXX-7419",
      fileName: "pooja_iyer_masked_id.jpg",
      fileSize: "240 KB",
      fileType: "image/jpeg",
      fileDataUrl: null,
      submittedAt: "2026-11-18",
      source: "Donor Portal",
      status: "Pending Review",
      reviewedBy: null,
      reviewedAt: null,
      notes: "Uploaded for field sanctuary visitor pass & Nilgiri corridor volunteer clearance.",
      staffRemarks: ""
    },
    {
      id: "DOC-2026-104",
      donorId: "DNR-1004",
      donorName: "Dr. Sunita Deshmukh",
      donorEmail: "sunita.d@puneuniv.edu",
      donorType: "Individual",
      documentType: "Payment / Bank UTR Proof",
      documentTitle: "NEFT Transaction Acknowledgement & Corrected PIN Address",
      documentNumber: "UTR-HDFC2622499104",
      fileName: "neft_receipt_pune_sunita.png",
      fileSize: "156 KB",
      fileType: "image/png",
      fileDataUrl: null,
      submittedAt: "2026-08-21",
      source: "Donation Form",
      status: "Needs Correction",
      reviewedBy: "Shalini Murthy",
      reviewedAt: "2026-08-22",
      notes: "Bank transfer screenshot with updated Pune PIN code 411007.",
      staffRemarks: "Receipt PIN updated to 411007, please upload PAN copy if 80G Form 10BE is required."
    }
  ],

  faqs: [
    {
      category: "Donations & Tax Exemption",
      question: "Are donations to CWSA eligible for tax deduction under Section 80G?",
      answer: "Yes, 100% of your voluntary donations to CWSA are eligible for a 50% tax deduction under Section 80G of the Indian Income Tax Act. A digitally verified 80G receipt and appreciation certificate are automatically generated and made available for instant download in your Donor Dashboard."
    },
    {
      category: "Donation Transparency",
      question: "How do I know where and how my donation is being used?",
      answer: "CWSA operates on verified field tracking. When you donate to a specific project (e.g. Corbett Tiger Anti-Poaching or Elephant Corridor Bio-Fencing), your contribution is mapped directly to that project's operational budget. You receive periodic field dispatches containing GPS-verified camera trap records, ranger patrol sweeps, and biological census logs."
    },
    {
      category: "Donor Engagement",
      question: "What is the Donor Engagement Score in my profile?",
      answer: "The Donor Engagement Score is an internal metric that reflects how actively a supporter interacts with our conservation mission (donation frequency, webinar attendance, feedback submissions, and volunteer activities). It helps our conservation team personalize updates and acknowledge our most dedicated wildlife champions."
    },
    {
      category: "Volunteering",
      question: "Can I participate directly in wildlife conservation activities in the field?",
      answer: "Yes! Individuals with passion or skills in veterinary science, GIS mapping, thermal drone piloting, photography, or community education can register via our Volunteer Registration portal. Approved volunteers are deployed alongside field biologists and ranger teams."
    },
    {
      category: "Payment Methods",
      question: "Which payment options are supported for one-time and recurring donations?",
      answer: "We support UPI (Google Pay, PhonePe, Paytm), Visa/Mastercard/RuPay Credit and Debit Cards, Net Banking across all major scheduled banks, and direct Wire Transfer / NEFT / RTGS for institutional and corporate donors."
    }
  ]
};
