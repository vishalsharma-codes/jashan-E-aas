/**
 * Tier 2 (formats) and Tier 3 (sub-subcategories) generated from
 * "Jashn_E_Aas_Complete_4Tier_Taxonomy.xlsx" -> sheet "Master 4-Tier Hierarchy".
 * Put this file at src/lib/categoryFormats.ts
 *
 * formats           = Tier 2 names exactly as in the sheet
 * subSubcategories  = Tier 3 names, keyed by the exact Tier 2 string
 * Delete a key from subSubcategories to fall back to the (bracketed) variants in the Tier 2 name.
 */
export const EXCEL_FORMATS: Record<string, { formats: string[]; subSubcategories: Record<string, string[]> }> = {
  "CAT-01": {
    formats: [
      "Theme-Based Weddings (Beach, Garden, Vintage, Royal, Rustic, Bohemian)",
      "Culture-Based Weddings (Hindu, Muslim, Sikh, Christian, Jain, Buddhist, Parsi, Inter-faith)",
      "Destination Weddings (International, Hill Stations, Beach, Heritage Forts)",
      "Luxury & Royal Heritage Weddings",
      "Budget & Intimate Micro-Weddings",
      "Eco-Friendly & Sustainable Weddings",
      "Civil, Court, Elopement & Milestone Nuptials"
    ],
    subSubcategories: {
      "Theme-Based Weddings (Beach, Garden, Vintage, Royal, Rustic, Bohemian)": ["Pre-Wedding Theme Shoot & Welcome Soiree", "Theme Engagement & Ring Ceremony", "Theme Mehandi & Boho Carnival", "Theme Haldi & Floral Poolside Brunch", "Theme Sangeet & Musical Gala Night", "Theme Main Wedding Ceremony & Mandap Setup", "Theme Grand Reception & After-Party"],
      "Culture-Based Weddings (Hindu, Muslim, Sikh, Christian, Jain, Buddhist, Parsi, Inter-faith)": ["Engagement, Roka, Sagai, Tilak & Shagun Rituals", "Traditional Haldi, Mayian, Vatna & Pithi Ceremony", "Traditional Mehandi & Henna Function", "Cultural Sangeet, Ladies Sangeet & Folk/Qawwali Night", "Main Sacred Ceremony (Phera, Nikah, Anand Karaj, Church Mass)", "Bidaai, Rukhsati & Doli Farewell Ceremony", "Post-Wedding Rituals (Griha Pravesh, Mu Dikhai, Walima)"],
      "Destination Weddings (International, Hill Stations, Beach, Heritage Forts)": ["Airport Arrival, Hospitality Check-In & Welcome Lunch", "Sundowner Welcome Cocktail & Ice-Breaker Mixer", "Destination Poolside Haldi & Mehendi Carnival", "Destination Sangeet & Starry Gala Night", "Destination Main Wedding Ceremony & Baraat Procession", "Grand Destination Reception & After-Hours Lounge", "Farewell Brunch & Local Guest Excursion Day"],
      "Luxury & Royal Heritage Weddings": ["Grand Engagement & Designer Trousseau Unveiling", "Couture Bridal Shower & Bachelor / Bachelorette Soiree", "Royal High-Tea Mehandi & Artisan Bazaar", "Palace Sangeet & Celebrity Live Concert Night", "Royal Haldi, Chooda & Kalire Ceremonial Morning", "Heritage Fort / Palace Main Wedding & Vintage Baraat", "Black-Tie Grand Reception & Fireworks Finale"],
      "Budget & Intimate Micro-Weddings": ["Intimate Family Roka & Ring Exchange Dinner", "Home Courtyard Haldi & Morning Rituals", "Intimate Mehandi & Acoustic Folk Evening", "Compact Sangeet & Family Dance Night", "Micro-Wedding Daytime Main Ceremony", "Intimate Reception Feast & Family Photo Session", "Post-Wedding Family Blessing & Griha Pravesh"],
      "Eco-Friendly & Sustainable Weddings": ["Zero-Waste Engagement & Digital Invite Launch", "Organic Herbal Haldi & Natural Henna Function", "Unplugged Acoustic Garden Sangeet Night", "Daytime Natural-Light Main Wedding Ceremony", "Farm-to-Table Sustainable Reception Banquet", "Green Gift Hampers, Tree Plantation & Surplus Food Drive"],
      "Civil, Court, Elopement & Milestone Nuptials": ["Court / Civil Marriage Registration Ceremony", "Private Destination Elopement Ceremony & Shoot", "Bachelor / Bachelorette Party & Bridal Shower", "Post-Court Intimate Cocktail & Dinner Party", "Vow Renewal Ceremony & Family Gathering", "Milestone Wedding Anniversary Celebration"]
    },
  },
  "CAT-02": {
    formats: [
      "Conferences & Seminars",
      "Business Meetings (Board Meetings, Shareholder Meetings, AGMs)",
      "Product Launches & Brand Activations",
      "Corporate Trade Shows & Exhibitions",
      "Corporate Parties & Celebrations",
      "Team Building Activities",
      "Training & Workshops",
      "Incentive Programs & Rewards",
      "Corporate Networking Events",
      "Corporate Retreats & Offsites",
      "Corporate Sports Events",
      "Press Conferences & Media Events",
      "Virtual / Hybrid Corporate Events & Webinars",
      "Corporate Hackathons & Innovation Challenges",
      "Investor Meets & IPO Events"
    ],
    subSubcategories: {
      "Conferences & Seminars": ["Registration, Delegate Welcome & Networking Breakfast", "Opening Keynote & Leadership Plenary Session", "Industry Panel Discussions & Fireside Chats", "Breakout Tracks & Technical Deep-Dive Sessions", "Sponsor Exhibition Zone & Coffee Networking Breaks", "Closing Valedictory & Networking Cocktail Dinner"],
      "Business Meetings (Board Meetings, Shareholder Meetings, AGMs)": ["Annual General Meeting (AGM) & Shareholder Voting", "Quarterly Board of Directors Closed-Door Review", "Executive Strategy & Annual Operating Plan (AOP) Meet", "Town Hall & All-Hands Employee Address", "M&A Due Diligence & Partner Negotiation Summit", "Crisis Communication & Executive Briefing Session"],
      "Product Launches & Brand Activations": ["Teaser Media Preview & Influencer First-Look", "Main Stage Grand Product Reveal & Demo", "Interactive Experience Zone & Hands-On Trial Booths", "Live Q&A & Press Media Interaction", "VIP Client & Partner Launch Cocktail Party", "Multi-City Mall / Retail Brand Activation Roadshow"],
      "Corporate Trade Shows & Exhibitions": ["Dealer & Distributor Meet & Showcase", "B2B Pavilion Booth Setup & Branding Showcase", "Live Product Demo & Lead-Capture Kiosk Sessions", "Buyer-Seller Matchmaking & VIP Lounge Meetings", "Exhibitor Networking Evening & Awards", "Post-Show Dismantling & Lead Analytics Debrief"],
      "Corporate Parties & Celebrations": ["Company Anniversary & Milestone Gala Night", "Year-End & Holiday Theme Party", "New Office Inauguration & Ribbon Cutting", "Retirement & Executive Promotion Celebration", "Festive Office Celebrations (Diwali, Christmas, New Year)", "Family Day & Employee Appreciation Carnival"],
      "Team Building Activities": ["Outdoor Adventure & Rope-Course Challenge Day", "Indoor Escape Room & Problem-Solving Olympics", "Culinary Cook-Off & Creative Workshop Challenge", "Corporate CSR & Community Volunteering Drive", "Cross-Functional Innovation & Strategy War Games", "Evening Bonfire, Awards & Team Bonding Mixer"],
      "Training & Workshops": ["Leadership & Executive Coaching Program", "Technical Upskilling & Certification Bootcamp", "Sales Enablement & Pitch Mastery Workshop", "DEI, Compliance & Workplace Culture Seminar", "New-Hire Onboarding & Induction Orientation", "Interactive Case-Study Lab & Certification Ceremony"],
      "Incentive Programs & Rewards": ["President's Club & Top Achievers Gala Awards", "Channel Partner & Top Dealer Incentive Trip", "Sales Conference & Annual Quota Kickoff", "Long-Service & Star Performer Recognition Night", "Luxury Resort Incentive Retreat & Excursion", "Customer Appreciation & Loyalty VIP Evening"],
      "Corporate Networking Events": ["C-Suite Roundtable & Executive Dinner", "Industry Mixer & Speed-Networking Evening", "Chamber of Commerce & Trade Council Meet", "Startup Founder & VC Investor Mixer", "Women in Leadership Networking Brunch", "Post-Conference VIP Cocktail & Lounge Mixer"],
      "Corporate Retreats & Offsites": ["Executive Leadership Offsite & Vision Retreat", "Annual Department Strategy Offsite", "Wellness, Mindfulness & Burnout Recovery Retreat", "Resort Adventure & Team Bonding Offsite", "Remote/Distributed Team Annual In-Person Summit", "Offsite Gala Dinner, Talent Show & Closing Brunch"],
      "Corporate Sports Events": ["Inter-Department Cricket / Football League", "Corporate Marathon & Charity Run Day", "Executive Golf Invitational Tournament", "Indoor Badminton, Table Tennis & Chess Championship", "Corporate E-Sports & Gaming Showdown", "Sports Day Opening March-Past & Trophy Awards"],
      "Press Conferences & Media Events": ["Major Corporate Announcement & Press Briefing", "Product Media Preview & Journalist Hands-On", "Quarterly Earnings Media Interaction", "Crisis Management & Official Statement Press Meet", "Media Roundtable & 1-on-1 Executive Interviews", "Annual Media Appreciation Luncheon"],
      "Virtual / Hybrid Corporate Events & Webinars": ["Global Hybrid All-Hands & Town Hall", "B2B Thought-Leadership Webinar Series", "Virtual Product Showcase & Live Demo", "Hybrid Technology Summit with Remote Keynotes", "Virtual Recruitment & Employer Branding Fair", "Online Customer Advisory Board Roundtable"],
      "Corporate Hackathons & Innovation Challenges": ["Problem Statement Kickoff & Team Formation", "24-48 Hour Coding & Prototyping Sprint", "Mentor Office Hours & Tech Stack Check-Ins", "Midnight Fuel, Gaming Break & Wellness Recharge", "Final Demo Pitch & Jury Evaluation Session", "Winner Announcement, Prizes & Networking Mixer"],
      "Investor Meets & IPO Events": ["Pre-IPO Institutional Investor Roadshow", "Listing Day Bell-Ringing & Celebration Ceremony", "Annual Investor Day & Analyst Briefing", "Venture Capital Pitch Day & Demo Showcase", "Private Equity LP Annual General Meeting", "Post-Earnings Q&A Webcast & Institutional Dinner"]
    },
  },
  "CAT-03": {
    formats: [
      "Birthday Parties (Kids, Teens, Adults, Milestones)",
      "Anniversary Celebrations",
      "Baby Showers & Gender Reveals",
      "Naming Ceremonies (Namkaran)",
      "Cradle Ceremonies (Barasa / Palna)",
      "Housewarming Parties (Griha Pravesh)",
      "Reunion Parties (School, College, Family)",
      "Retirement Parties",
      "Farewell & Milestone Transition Parties",
      "Theme Parties (Costume, Decade-Themed, Movie-Themed)",
      "Pool Parties",
      "Garden & Picnic Parties",
      "Cocktail Parties & House Gatherings"
    ],
    subSubcategories: {
      "Birthday Parties (Kids, Teens, Adults, Milestones)": ["First Birthday Carnival & Cake Smash Celebration", "Kids Theme Birthday Party (Superheroes, Princess, Jungle)", "Sweet Sixteen & Quinceanera Gala", "Adult Milestone Birthday (25th, 30th, 40th, 50th, 60th)", "Surprise Birthday Party & Flash Celebration", "Intimate Home Birthday Dinner & Dessert Bar"],
      "Anniversary Celebrations": ["1st Paper Anniversary Romantic Dinner", "10th & 15th Milestone Family & Friends Bash", "25th Silver Jubilee Grand Gala", "50th Golden Jubilee Multi-Generational Celebration", "Vow Renewal & Intimate Garden Reception", "Surprise Anniversary Memory Video & Toast Night"],
      "Baby Showers & Gender Reveals": ["Traditional Godh Bharai / Seemantham Ceremony", "Modern Theme Baby Shower Brunch", "Gender Reveal Smoke / Balloon / Cake Pop Party", "Couples 'BaByQ' Backyard Celebration", "High-Tea Ladies Baby Shower Lounge", "Sip & See Newborn Welcome Gathering"],
      "Naming Ceremonies (Namkaran)": ["Sacred Morning Namkaran Puja & Havan", "Traditional Cradle Unveiling & Name Announcement", "Floral Welcome Lunch & Family Feast", "Keepsake Handprint / Footprint & Blessing Station", "Cultural Naming Ceremony (Aqiqah / Baptism / Naam Karan)", "Evening Celebration Dinner & Return Gift Distribution"],
      "Cradle Ceremonies (Barasa / Palna)": ["Decorated Swing / Palna Floral Installation & Ritual", "Folk Lullaby & Traditional Ladies Singing Session", "Kids & Cousins Play Corner & Magician Show", "Traditional Sweets & Regional Festive Buffet", "Family Portrait & Newborn Milestone Photoshoot", "Gift Unwrapping & Elders Blessing Ceremony"],
      "Housewarming Parties (Griha Pravesh)": ["Morning Griha Pravesh Puja, Vastu Shanti & Kalash Ritual", "Home Tour, Ribbon Cutting & Floral Entrance Welcome", "Traditional Festive Lunch for Relatives & Neighbors", "Evening Open-House Cocktail & Terrace Mixer", "Kids Activity Corner & Family Lawn Dinner", "Blessing Wall, Return Gifts & Post-Event Deep Clean"],
      "Reunion Parties (School, College, Family)": ["School Batch Silver / Golden Jubilee Reunion", "College Alumni Weekend Mixer & Nostalgia Night", "Multi-Generational Extended Family Reunion Picnic", "Memory Wall, Yearbook Slideshow & Trivia Quiz", "Retro Music DJ Night & Batch Awards Ceremony", "Farewell Sunday Brunch & Group Keepsake Photoshoot"],
      "Retirement Parties": ["Formal Tribute Dinner & Career Retrospective", "Memory Book, Video Messages & Roast/Toast Session", "Family & Colleagues Cocktail Evening", "Live Ghazal / Retro Band Musical Night", "Memento, Trophy & Gift Hamper Presentation", "Intimate Brunch & Next-Chapter Travel Send-Off"],
      "Farewell & Milestone Transition Parties": ["Going-Abroad / Relocation Send-Off Bash", "Graduation Party & Academic Achievement Toast", "Job Promotion & Career Milestone Celebration", "Coming of Age Ceremony (Thread / Bar Mitzvah / 18th)", "Neighborhood / Society Farewell Potluck & Games", "Intimate House Farewell Dinner & Memory Jar"],
      "Theme Parties (Costume, Decade-Themed, Movie-Themed)": ["Bollywood Retro (70s/80s/90s) Costume Bash", "Great Gatsby / Masquerade Black-Tie Night", "Halloween Costume & Haunted House Party", "Neon Glow-in-the-Dark UV Dance Party", "Hollywood / Cinema Red Carpet Theme Night", "Casino Royale / Murder Mystery Interactive Dinner"],
      "Pool Parties": ["Summer Tropical Cabana & Floatie Pool Bash", "Sundowner DJ & Poolside Mixology Session", "Kids Splash Pad, Foam Machine & Water Games Party", "Poolside BBQ, Live Grill & Mocktail Bar", "Neon Night Swim & LED Pool Lighting Party", "Private Resort Day-Pass & Poolside Brunch"],
      "Garden & Picnic Parties": ["Boho Luxury Picnic & Low-Seating Lawn Brunch", "English High-Tea & Floral Garden Soiree", "Outdoor Movie Screening Under the Stars", "Live Acoustic Unplugged Lawn Dinner", "Family Sunday Picnic & Lawn Sports Games", "Winter Bonfire, Barbeque & Folk Music Night"],
      "Cocktail Parties & House Gatherings": ["Signature Craft Mixology & Tapas Soiree", "Rooftop Sundowner & Deep-House DJ Lounge", "Wine, Cheese & Charcuterie Tasting Night", "Intimate House Party & Board Games Night", "New Year's Eve Private Penthouse Countdown", "Artisanal Gin / Whiskey Tasting & Cigar Lounge"]
    },
  },
  "CAT-04": {
    formats: [
      "College Fests & Cultural Events",
      "School Annual Days",
      "Convocation Ceremonies",
      "Freshers' & Farewell Parties",
      "Sports Days & Athletic Meets",
      "Inter-College Competitions (Tech, Literary, MUN, Hackathons)",
      "Alumni Meets & Homecoming",
      "Prize Distribution & Academic Felicitation Ceremonies",
      "Educational Seminars & Workshops",
      "Science Fairs & Art Exhibitions"
    ],
    subSubcategories: {
      "College Fests & Cultural Events": ["Inaugural Flash Mob, Parade & Opening Ceremony", "Inter-College Cultural Competitions (Dance, Drama, Theatre)", "College Fashion Show & Ramp Walk Night", "Star Night, Pro-Show & Celebrity Concert", "Food Flea Market, Sponsor Zone & Gaming Arcade", "Closing DJ Night & Fest Championship Awards"],
      "School Annual Days": ["Chief Guest Welcome, Lamp Lighting & Invocation", "Principal's Annual Report & School Showcase AV", "Junior & Senior Cultural Performances (Dance & Skits)", "Drama, Choir & Orchestra Theatrical Presentation", "Annual Academic & Co-Curricular Award Distribution", "Parent Refreshment Zone & Campus Art Display"],
      "Convocation Ceremonies": ["Graduands Registration, Regalia & Gown Distribution", "Academic Procession & Chancellor's Welcome", "Chief Guest Convocation Address & Oath Ceremony", "Degree Conferral & Gold Medalist Presentation", "Official Batch Portrait & Family Photo Booths", "Convocation High-Tea & Faculty-Parent Luncheon"],
      "Freshers' & Farewell Parties": ["Red Carpet Entry, Theme Photo Wall & Welcome Drinks", "Ice-Breaker Games & Talent Showcase Rounds", "Mr. & Ms. Fresher / Farewell Pageant & Ramp Walk", "Senior Tribute Video & Keepsake Title Awards", "DJ Dance Floor, Live Band & Club Lighting", "Theme Buffet Dinner & Midnight Photo Memories"],
      "Sports Days & Athletic Meets": ["Opening March-Past, Torch Relay & Oath Taking", "Track & Field Athletics (Sprints, Relays, Jumps)", "Inter-House Team Tournaments (Cricket, Football, Basketball)", "Fun Races, Parent/Teacher Relays & Drill Displays", "Live Commentary, Digital Scoreboard & Hydration Zone", "Closing Ceremony, House Cup & Medal Podium"],
      "Inter-College Competitions (Tech, Literary, MUN, Hackathons)": ["Technical Fest & Robotics / Coding Symposium", "Model United Nations (MUN) & Parliamentary Debate", "24-Hour Campus Hackathon & Ideathon", "National Quiz Competition & Buzzer Finals", "Literary Fest, Poetry Slam & Creative Writing", "Case-Study Challenge & B-Plan Pitch Finals"],
      "Alumni Meets & Homecoming": ["Alumni Registration, Campus Tour & Nostalgia Walk", "Keynote Alumni Panel & Student Mentorship Sessions", "Distinguished Alumni Awards & Endowment Felicitation", "Batch-Wise Reunion Lounges & Department Mixers", "Homecoming Gala Dinner & Live Cultural Night", "Sunday Alumni Cricket Match & Farewell Brunch"],
      "Prize Distribution & Academic Felicitation Ceremonies": ["Merit Scholars & Board Toppers Felicitation", "Olympiad, Debate & Arts Medal Distribution", "Scholarship & Fellowship Grant Ceremony", "Teachers' Day & Faculty Excellence Awards", "Investiture Ceremony & Student Council Oath", "Winner Photo Wall & Celebratory High-Tea"],
      "Educational Seminars & Workshops": ["Guest Lecture Series & Industry Expert Talks", "Hands-On STEM, AI & Robotics Lab Workshop", "Career Counseling & Study-Abroad Guidance Seminar", "Faculty Development Program (FDP) & Pedagogy Meet", "Research Paper Presentation & Academic Colloquium", "Interactive Q&A, Feedback & Certificate Distribution"],
      "Science Fairs & Art Exhibitions": ["Student Science Project & Working Model Showcase", "Campus Fine Arts, Photography & Sculpture Exhibition", "Innovation, Robotics & Drone Demonstration Arena", "Live Science Experiments & Planetarium Dome Show", "External Jury Inspection & Project Grading Rounds", "Public Open House & Best Exhibit Awards"]
    },
  },
  "CAT-05": {
    formats: [
      "Music Concerts (Classical, Bollywood, Rock, Pop, EDM, Indie)",
      "Stand-up Comedy Shows",
      "Theatre Performances & Plays",
      "Dance Shows (Classical, Contemporary, Folk)",
      "Celebrity Appearances & Meet-and-Greets",
      "Film Premieres & Entertainment Screenings",
      "Award Shows & Ceremonies",
      "Entertainment Fashion & Glamour Shows",
      "Talent Shows, Karaoke & Reality Recordings"
    ],
    subSubcategories: {
      "Music Concerts (Classical, Bollywood, Rock, Pop, EDM, Indie)": ["Solo Headline Artist Arena Concert", "Live Rock / Indie Band Tour Performance", "Classical Symphony & Orchestra Concert", "EDM Festival & International DJ Night", "Sufi, Ghazal & Qawwali Soulful Evening", "Multi-Stage Weekend Music Festival"],
      "Stand-up Comedy Shows": ["Headline Solo Comedy Tour Special", "Multi-Artist Comedy Festival & Lineup Show", "Open Mic & New Talent Trial Night", "Improv Comedy & Audience Interaction Show", "Recorded OTT / YouTube Comedy Special Tapings", "Corporate & Private Club Roast / Comedy Gala"],
      "Theatre Performances & Plays": ["Full-Length Proscenium Drama & Stage Play", "Broadway-Style Musical Theatre Production", "Experimental, Black-Box & Street Theatre", "Children's Puppetry & Interactive Storytelling Play", "Multi-Day National Theatre Festival", "Stage Rehearsal, Technical Cue-to-Cue & Opening Night"],
      "Dance Shows (Classical, Contemporary, Folk)": ["Indian Classical Dance Recital (Kathak, Bharatanatyam, Odissi)", "Contemporary, Ballet & Modern Dance Showcase", "Regional Folk Dance & Cultural Heritage Show", "Street Dance, Hip-Hop & Crew Battle Championship", "Aerial Acrobatics, Cirque & LED Illusion Show", "Dance Academy Annual Showcase & Gala"],
      "Celebrity Appearances & Meet-and-Greets": ["VIP Fan Meet-and-Greet & Autograph Session", "Brand Ambassador Store Launch & Ribbon Cutting", "Celebrity Fireside Chat & Live Q&A Evening", "Red Carpet Photo-Op & Media Bytes Session", "Private Club Appearance & Star Guest Entry", "Charity Celebrity Dinner & Memorabilia Signing"],
      "Film Premieres & Entertainment Screenings": ["Red Carpet Grand World Premiere", "VIP Cast & Crew Special Screening", "Open-Air Drive-In & Rooftop Cinema Night", "Documentary Premiere & Director Q&A", "Premiere After-Party & Media Lounge", "Fan First-Day-First-Show Celebration Event"],
      "Award Shows & Ceremonies": ["Red Carpet Arrivals & Paparazzi Media Walk", "Opening Musical Act & Host Monologue", "Category Nominations, Jury Citations & Trophy Presentations", "Star Entertainment Acts & Tribute Medleys", "Backstage Winner Press Room & Photo Wall", "Post-Awards VIP Winners Banquet & After-Party"],
      "Entertainment Fashion & Glamour Shows": ["Music-Meets-Fashion Glamour Runway Night", "Celebrity Showstopper Designer Showcase", "Entertainment Pageant & Talent Finale Night", "Backstage Glam Lounge, Fittings & Choreography", "Front-Row VIP & Media Photography Pit", "Glamour After-Party & DJ Lounge"],
      "Talent Shows, Karaoke & Reality Recordings": ["Multi-City Open Auditions & Screening Rounds", "Studio Live Audience Reality Show Recording", "Karaoke Championship & Sing-Along Nights", "Magic, Mentalism & Illusionist Live Show", "Semi-Final & Grand Finale Live Broadcast Gala", "Judges Panel Hospitality & Contestant Green Room"]
    },
  },
  "CAT-06": {
    formats: [
      "Hindu Devotional & Sacred Events",
      "Muslim Religious & Community Events",
      "Christian Church & Sacred Events",
      "Sikh Gurudwara & Khalsa Events",
      "Jain, Buddhist & Parsi Sacred Ceremonies",
      "Spiritual Retreats, Yoga & Meditation Camps",
      "Inter-Faith Dialogues & Spiritual Harmony Assemblies"
    ],
    subSubcategories: {
      "Hindu Devotional & Sacred Events": ["Satyanarayan Puja, Griha Pravesh & Home Havan", "Mata Ki Chowki, Jagran & Bhajan Sandhya", "7-Day Shrimad Bhagwat / Ramayan Katha Discourse", "Durga Puja, Ganeshotsav & Navratri Pandal Celebrations", "Maha Yagna, Rudrabhishek & Temple Prana Pratishtha", "Sacred Life Rituals (Mundan, Janeu/Upanayana, Annaprashan)"],
      "Muslim Religious & Community Events": ["Ramadan Community Iftar & Sehri Gathering", "Eid-ul-Fitr & Eid-ul-Adha Milan & Feast", "Milad-un-Nabi & Naat Khwani Spiritual Assembly", "Nikah Ceremony & Walima Banquet", "Aqiqah & Bismillah Child Blessing Ceremony", "Sufi Qawwali & Urs Devotional Night"],
      "Christian Church & Sacred Events": ["Christmas Midnight Mass & Festive Church Service", "Christmas Carol Concert & Choir Evening", "Easter Sunrise Service & Community Fellowship", "Infant Baptism & Christening Ceremony", "First Holy Communion & Confirmation Service", "Gospel Revival Meet & Prayer Convention"],
      "Sikh Gurudwara & Khalsa Events": ["Akhand Path & Bhog Ceremony", "Gurpurab Celebrations & Nagar Kirtan Procession", "Community Langar Seva & Chabeel Distribution", "Shabad Kirtan Darbar & Ragi Jatha Samagam", "Anand Karaj & Dastar Bandi (Turban Tying) Ceremony", "Baisakhi Khalsa Sajna Diwas Congregation"],
      "Jain, Buddhist & Parsi Sacred Ceremonies": ["Jain Paryushan Parva, Samvatsari & Pravachan", "Mahavir Jayanti Shobha Yatra & Ahimsa Meet", "Buddhist Buddha Purnima, Chanting & Peace Prayer", "Vipassana & Monastic Sangha Dana Gathering", "Parsi Navjote Initiation Ceremony & Jashan Prayer", "Parsi Pateti & Navroz Community Banquet"],
      "Spiritual Retreats, Yoga & Meditation Camps": ["Multi-Day Residential Ashram & Yoga Retreat", "Guided Mindfulness, Pranayama & Sound Healing Camp", "Silent Vipassana & Detox Meditation Immersion", "Spiritual Guru Satsang & Wisdom Discourse", "Kirtan Yoga, Mantra Chanting & Sacred Music Circle", "Solstice / Full-Moon Spiritual Wellness Gathering"],
      "Inter-Faith Dialogues & Spiritual Harmony Assemblies": ["Multi-Faith World Peace & Unity Prayer Meet", "Inter-Religious Harmony Symposium & Panel", "Community Humanitarian Seva & Charity Feast", "Sacred Music & Devotional Arts Festival", "Youth Spiritual Values & Ethics Conclave", "Candlelight Solidarity & Memorial Prayer Vigil"]
    },
  },
  "CAT-07": {
    formats: [
      "Industry Expos (Auto, Tech, Healthcare, Manufacturing)",
      "Art Exhibitions & Galleries",
      "Book Fairs & Literary Events",
      "Property & Real Estate Exhibitions",
      "Business Summits & Startup Expos",
      "Food & Beverage Expos",
      "Fashion & Lifestyle Exhibitions",
      "Wedding & Jewelry Expos",
      "Industrial Trade Fairs",
      "Education & Career Fairs"
    ],
    subSubcategories: {
      "Industry Expos (Auto, Tech, Healthcare, Manufacturing)": ["B2B International Pavilion & Trade Floor", "Live Machinery & Tech Innovation Demo Zone", "Buyer-Seller Matchmaking & Export Desk", "Industry Keynote Conference & Panel Track", "VIP Trade Delegation Walkthrough & Media Tour", "Exhibitor Excellence Awards & Closing Mixer"],
      "Art Exhibitions & Galleries": ["Curated Fine Art & Painting Gallery Showcase", "Sculpture, Installation & Mixed-Media Pavilion", "VIP Collectors Preview & Wine Opening Night", "Artist Talks, Live Painting & Printmaking Demos", "Art Auction, Appraisal & Sales Concierge Desk", "Public Gallery Days & Youth Art Workshops"],
      "Book Fairs & Literary Events": ["Publisher Stalls & Regional Literature Pavilions", "Author Book Launches & Signing Lounges", "Literary Panel Discussions & Poetry Reading Stage", "Children's Storytelling & Comic / Illustration Zone", "Rights Trading & International Publishers B2B Meet", "Rare Books Exhibition & Cultural Evening"],
      "Property & Real Estate Exhibitions": ["Developer Project Pavilions & 3D Scale Models", "Home Loan, Banking & Legal Advisory Desks", "VR Property Walkthrough & Smart-Home Demo Zone", "NRI & Institutional Investor Consultation Lounge", "Real Estate Market Outlook & RERA Seminars", "Spot-Booking Counter & Family Visitor Hospitality"],
      "Business Summits & Startup Expos": ["Startup Showcase Alley & Demo Pods", "Founder Pitch Arena & Investor Speed-Dating", "Enterprise SaaS & AI Solutions Pavilion", "Government Incubator & Grant Advisory Booths", "VC Roundtable, Mentorship & Deal-Room Lounge", "Startup Awards Night & Founder Networking Gala"],
      "Food & Beverage Expos": ["Gourmet Packaged Food & Organic Brand Stalls", "Live Celebrity Chef Demo & Tasting Theatre", "HORECA Equipment & Commercial Kitchen Pavilion", "Regional Spices, Artisanal Coffee & Beverage Zone", "B2B Retail Buyer & Distributor Tasting Lounge", "Culinary Innovation Awards & Street Food Carnival"],
      "Fashion & Lifestyle Exhibitions": ["Designer Pret & Ethnic Wear Pop-Up Stalls", "Home Decor, Handicrafts & Luxury Gifting Zone", "Beauty, Skincare & Fragrance Trial Counters", "Live Styling Workshops & Mini Runway Showcases", "Influencer & Blogger Preview Lounge", "Festive Shopping Carnival & VIP Checkout Concierge"],
      "Wedding & Jewelry Expos": ["Bridal Couture & Groom Wear Designer Pavilions", "Fine Gold, Diamond & Polki Jewelry Vault Stalls", "Wedding Planners, Venues & Decorators Showcase", "Bridal Makeup Trials & Mehandi Demo Lounge", "Invitation, Trousseau & Luxury Gifting Alley", "Bridal Fashion Walk & Couple Consultation Suites"],
      "Industrial Trade Fairs": ["Heavy Machinery & Automation Live Floor", "Raw Materials, Packaging & Supply Chain Hall", "Country Pavilions & International Trade Desks", "Technical Standards & Safety Compliance Workshops", "B2B Procurement & Factory Tour Scheduling", "Heavy Rigging Load-In/Out & Logistics Hub"],
      "Education & Career Fairs": ["Domestic & International University Admissions Booths", "Corporate Recruitment & On-Spot Interview Pods", "Study Abroad Visa, Loan & Scholarship Desks", "Resume Review, Mock Interview & Skill Clinics", "Career Guidance Seminars & EdTech Demo Zone", "Student Registration, Psychometric Testing & Helpdesk"]
    },
  },
  "CAT-08": {
    formats: [
      "Team & Racquet Tournaments (Cricket, Football, Tennis, Badminton)",
      "Marathons & Running Events (5K, 10K, Half, Full)",
      "Sports Leagues (Corporate, Amateur, Professional)",
      "Adventure Sports Events (Trekking, Rafting, Paragliding)",
      "Fitness Competitions (CrossFit, Bodybuilding, Yoga, Zumba)",
      "E-Sports & Gaming Championships",
      "Cycling & Swimming Events",
      "Motorsports & Rallies",
      "Youth, Paralympic & Institutional Sports Meets"
    ],
    subSubcategories: {
      "Team & Racquet Tournaments (Cricket, Football, Tennis, Badminton)": ["Team Registration, Draws & Captain's Briefing", "Opening Ceremony & Exhibition Kickoff Match", "Group Stage & League Qualifier Matches", "Quarter-Final & Semi-Final Knockout Rounds", "Grand Finale, Fan Zone & Live Broadcast", "Trophy Presentation, MVP Awards & Closing Party"],
      "Marathons & Running Events (5K, 10K, Half, Full)": ["Pre-Race Bib Expo, Timing Chip & Kit Distribution", "Warm-Up Zumba, Holding Area & Flag-Off Ceremony", "Full / Half Marathon Route Ops & Aid Stations", "5K / 10K Fun Run & Charity Cause Run", "Finish Line Arch, Finisher Medals & Recovery Zone", "Podium Ceremony, Age-Category Awards & Breakfast"],
      "Sports Leagues (Corporate, Amateur, Professional)": ["Player Auction, Draft & Jersey Launch Night", "Multi-Week Weekend League Fixtures", "Inter-Company Corporate Sports Meet", "Charity & Celebrity All-Star Exhibition Match", "Playoffs & Championship Final Night", "League Sports Award Ceremony & Gala Dinner"],
      "Adventure Sports Events (Trekking, Rafting, Paragliding)": ["Base Camp Registration, Gear Check & Safety Briefing", "Guided Mountain Trekking & Trail Challenge", "White-Water Rafting & Kayaking Competition", "Paragliding, Rock Climbing & Zip-Line Championship", "Obstacle Course Race (OCR) & Mud Run", "Base Camp Bonfire, Certificates & Recovery Feast"],
      "Fitness Competitions (CrossFit, Bodybuilding, Yoga, Zumba)": ["Athlete Weigh-In, Check-In & Division Briefing", "CrossFit & Functional Strength Throwdown", "Bodybuilding, Physique & Powerlifting Championship", "Competitive Yogasana & Artistic Yoga Finals", "Mass Zumba, Aerobics & Dance Fitness Party", "Supplement Expo, Podium Awards & Photo Shoot"],
      "E-Sports & Gaming Championships": ["Online Qualifiers & Bracket Seeding Stage", "LAN Arena Setup, Rig Testing & Player Check-In", "Group Stage & Live Caster Broadcast Matches", "Cosplay Showcase & Community Gaming Zone", "Grand Finals Main Stage Showdown", "Prize Pool Cheque Ceremony & Fan Meet"],
      "Cycling & Swimming Events": ["Cyclothon Route Marking, Bike Check & Flag-Off", "Endurance Road Cycling & MTB Trail Race", "Aquatic Center Competitive Swimming Heats", "Triathlon & Duathlon Multi-Sport Transition Ops", "Water Safety, Lifeguards & Bike Mechanics Support", "Finisher Podium, Timing Verification & Brunch"],
      "Motorsports & Rallies": ["Vehicle Scrutineering, Licensing & Driver Briefing", "Practice Laps & Qualifying Time Trials", "Circuit Racing / Go-Karting Championship Heats", "Cross-Country Off-Road & 4x4 Rally Stage", "Pit Lane Operations, Safety Car & Paddock Hospitality", "Champagne Podium, Trophies & Sponsor Showcase"],
      "Youth, Paralympic & Institutional Sports Meets": ["Age-Group District & State Athletics Meet", "Paralympic & Adaptive Inclusive Sports Games", "Opening March-Past & Torch Lighting Ceremony", "Multi-Discipline Track, Field & Court Finals", "Talent Scouting & Coaches Workshop Session", "Closing Ceremony, Medals & Institutional Shield"]
    },
  },
  "CAT-09": {
    formats: [
      "Political Rallies & Public Meetings",
      "Election Campaigns & Roadshows",
      "Government Inaugurations & Foundation Laying",
      "National Day Celebrations (15 Aug, 26 Jan, Constitution Day)",
      "State Functions & Official Ceremonies",
      "Public Awareness Campaigns",
      "Government Conferences & Policy Summits",
      "Diplomatic Events & State Visits",
      "Municipal Events & Citizen Town Halls",
      "Military Parades & Police Ceremonies"
    ],
    subSubcategories: {
      "Political Rallies & Public Meetings": ["Mega Public Address & Leadership Rally", "Constituency Workers Convention (Karyakarta Sammelan)", "Manifesto Release & Policy Announcement Rally", "Youth & Women Wing Mobilization Assembly", "Multi-Venue Live Broadcast Satellite Rally", "Post-Election Victory Procession & Thanks Meet"],
      "Election Campaigns & Roadshows": ["Candidate Nomination Filing & Procession", "Open-Top Vehicle Roadshow & Street Corner Meets", "Voter Awareness & SVEEP Registration Drive", "Digital War-Room & Live Media Briefing Center", "Town-Hall Candidate Debate & Citizen Q&A", "Polling Booth Volunteer Logistics & Counting Day Desk"],
      "Government Inaugurations & Foundation Laying": ["Infrastructure Project Foundation Stone (Bhoomi Pujan)", "Highway, Bridge, Metro & Airport Ribbon Cutting", "Hospital, University & Public Facility Dedication", "Flagship Government Scheme Launch Event", "Virtual / Remote Multi-Project E-Inauguration", "Beneficiary Interaction & Sanction Letter Handover"],
      "National Day Celebrations (15 Aug, 26 Jan, Constitution Day)": ["Flag Hoisting Ceremony & National Anthem Protocol", "Ceremonial March-Past & Cultural Tableaux Parade", "Constitution Day Pledge & Reading Assembly", "Martyrs Wreath-Laying & Guard of Honour Tribute", "At-Home Reception at Raj Bhavan / State House", "Heritage Monument Illumination & Drone / Laser Show"],
      "State Functions & Official Ceremonies": ["Oath-Taking & Swearing-In Ceremony", "National / State Civilian & Gallantry Award Ceremony", "Ministry Annual Review & Policy Release Function", "State Banquet Dinner for Visiting Dignitaries", "Judicial & Constitutional Milestone Commemoration", "State Funeral & Official Protocol Tribute"],
      "Public Awareness Campaigns": ["Swachh Bharat & Sanitation Mass Mobilization", "Public Health, Vaccination & Nutrition Drive", "Road Safety, Traffic & Cybercrime Awareness Week", "Financial Inclusion & Digital India Citizen Camp", "Environmental Conservation & Afforestation Drive", "Mobile Exhibition Van & Street Theatre Campaign"],
      "Government Conferences & Policy Summits": ["Inter-Ministerial Policy Conclave & Summit", "Global Investors Summit & State Business Conclave", "Smart Cities & Urban Development Expo", "Chief Ministers / Governors National Conference", "Public-Private Partnership (PPP) MoU Signing Meet", "Press Valedictory & White Paper Release"],
      "Diplomatic Events & State Visits": ["Ceremonial Airport Reception & Guard of Honour", "Bilateral Summit & Delegation-Level Talks", "Treaty / MoU Exchange & Joint Press Statement", "Embassy National Day Reception & Cultural Gala", "G20 / Multilateral Working Group Track Meetings", "State Banquet & Heritage Cultural Showcase"],
      "Municipal Events & Citizen Town Halls": ["Mayor's Citizen Grievance & Town Hall Meet", "Ward-Level Budget Consultation & Public Hearing", "Municipal Park, Water & Civic Utility Launch", "City Cleanliness Rankings & Civic Hero Awards", "Property Tax & E-Governance Citizen Facilitation Camp", "Disaster Preparedness & Civil Defence Mock Drill"],
      "Military Parades & Police Ceremonies": ["Passing Out Parade (POP) & Academy Commissioning", "Police Raising Day & Commemoration Parade", "Beating Retreat & Military Brass Band Concert", "Armed Forces Equipment & Aviation Display", "Medal Investiture & Gallantry Citation Ceremony", "Veterans Rally & Ex-Servicemen Welfare Meet"]
    },
  },
  "CAT-10": {
    formats: [
      "NGO Fundraisers & Crowdfunding Campaigns",
      "Charity Galas & HNI Dinners",
      "Donation & Distribution Drives",
      "Awareness Campaigns (Health, Environment, Education)",
      "Blood Donation & Medical Check-Up Camps",
      "Social Cause Walkathons & Cyclothons",
      "Charity Auctions (Art, Memorabilia, Experiences)",
      "Disaster Relief & Humanitarian Events"
    ],
    subSubcategories: {
      "NGO Fundraisers & Crowdfunding Campaigns": ["Annual NGO Impact Report & Donor Summit", "Live Crowdfunding Telethon & Digital Pledge Night", "Benefit Concert for Social Causes", "Corporate Payroll-Giving & CSR Partner Meet", "Grassroots Community Micro-Fundraising Fair", "Patron Thank-You Luncheon & Field Impact Screening"],
      "Charity Galas & HNI Dinners": ["Red Carpet Arrival & Donor Photo Wall", "Keynote Beneficiary Story & Impact Documentary", "Sit-Down Fine Dining & Celebrity Host Appeal", "Live Paddle-Raise Pledge & Matching Grant Round", "Cultural / Musical Benefit Performance", "80G Tax Receipt Desk & Donor Recognition Wall"],
      "Donation & Distribution Drives": ["Food & Nutrition Ration Distribution Drive", "Winter Blanket & Clothing Collection Camp", "School Books, Uniforms & Digital Device Drive", "Orphanage Celebration & Essential Supplies Day", "Old Age Home Support, Health & Companionship Day", "Corporate Office Drop-Off & Sorting Logistics Day"],
      "Awareness Campaigns (Health, Environment, Education)": ["Cancer, Diabetes & Mental Health Awareness Rally", "Climate Action, Anti-Plastic & Tree Plantation Day", "Girl Child Education & Literacy Advocacy Event", "Street Play (Nukkad Natak) & Public Pledge Wall", "Expert Panel, Media Briefing & School Outreach", "Candlelight Awareness Vigil & Community March"],
      "Blood Donation & Medical Check-Up Camps": ["Donor Registration, Hemoglobin & BP Screening", "Mobile Blood Bank Bus & Hygienic Donation Beds", "Free Eye, Dental & General Physician Check-Up Camp", "Post-Donation Refreshments & Donor Certificates", "Organ & Eye Donation Pledge Registration Drive", "Medical Waste Disposal & Cold-Chain Blood Dispatch"],
      "Social Cause Walkathons & Cyclothons": ["Participant T-Shirt, Bib & Cause Kit Distribution", "Flag-Off Ceremony with Celebrity Cause Ambassadors", "3K / 5K / 10K Cause Walk Route & Hydration Booths", "Peer-to-Peer Charity Fundraising Leaderboard", "Finish Line Medals, Healthy Breakfast & Music", "Cheque Handover Ceremony to Beneficiary NGOs"],
      "Charity Auctions (Art, Memorabilia, Experiences)": ["Art for Charity Curated Exhibition Preview", "Silent Auction Display & Mobile Bidding Setup", "Live Hammer Auction with Celebrity Auctioneer", "Sports & Cinema Memorabilia Bidding Showcase", "Luxury Experience & Travel Package Auction", "Winner Settlement, 80G Receipts & Insured Handover"],
      "Disaster Relief & Humanitarian Events": ["Emergency Relief Fundraiser & Rapid Pledge Drive", "Relief Kit Packing Marathon (Volunteers Hub)", "Emergency Medical Aid & Trauma Support Camp", "Temporary Shelter & Community Kitchen Setup", "Rehabilitation & Livelihood Support Distribution", "Transparency Audit & Relief Impact Report Meet"]
    },
  },
  "CAT-11": {
    formats: [
      "Fashion Shows (Designer, Bridal, Seasonal)",
      "Beauty Pageants",
      "Model Auditions & Casting Calls",
      "Designer Showcases & Atelier Previews",
      "Lifestyle & Luxury Wellness Expos",
      "Spa, Salon & Beauty Brand Launches",
      "Fashion Week Events",
      "Trunk Shows & Pop-Up Events"
    ],
    subSubcategories: {
      "Fashion Shows (Designer, Bridal, Seasonal)": ["Bridal Couture Grand Runway Show", "Haute Couture & Festive Collection Showcase", "Pret-a-Porter & Resort Wear Runway", "Kids & Plus-Size Inclusive Fashion Show", "Jewelry & Luxury Accessories Ramp Showcase", "Sustainable & Handloom Eco-Fashion Runway"],
      "Beauty Pageants": ["Regional Auditions & Contestant Shortlisting", "Grooming Boot Camp, Walk & Diction Training", "Sub-Contest Rounds (Talent, Fitness, National Costume)", "Preliminary Swimwear / Evening Gown Judging", "Grand Finale Q&A, Crowning & Sashing Ceremony", "Winners Press Conference & Celebratory After-Party"],
      "Model Auditions & Casting Calls": ["Open Model Walk-In Registration & Portfolio Intake", "Height, Measurements & Polaroid Digitals Shoot", "Ramp Walk & Posing Assessment Rounds", "Designer Fitting & Lookbook Selection Session", "Jury Panel Deliberation & Callback Shortlist", "Model Contract Briefing & Show Rehearsal Call"],
      "Designer Showcases & Atelier Previews": ["Private Couture Preview for HNI Clients", "Flagship Boutique / Atelier Grand Opening", "Designer Lookbook Launch & Fashion Film Screening", "Artisan Craft & Embroidery Live Demonstration", "Media & Stylist Showroom Press Day", "Designer Champagne Soiree & Custom Orders"],
      "Lifestyle & Luxury Wellness Expos": ["Curated Fashion, Decor & Luxury Brand Pavilions", "Beauty Masterclasses & Celebrity Stylist Talks", "Artisanal Perfumery, Skincare & Organic Living Zone", "VIP Personal Shopper & Concierge Lounge", "Influencer Meet-Up & Live Content Studio", "Lifestyle Awards & Sundowner Networking Mixer"],
      "Spa, Salon & Beauty Brand Launches": ["Luxury Salon / Flagship Spa Ribbon Cutting", "Live Hair, Makeup & Skincare Demo Experience", "Influencer Pamper Session & Trial Goodie Bars", "Cosmetic Line / Fragrance Product Unveiling", "Dermatologist & Beauty Expert Fireside Chat", "Glam Cocktail Reception & Press Gift Hampers"],
      "Fashion Week Events": ["Opening Gala & Curtain-Raiser Designer Show", "Multi-Day Main Runway Schedule & Backstage Ops", "Emerging / Gen-Next Designer Showcase", "B2B Buyer-Designer Showroom & Order Writing", "Fashion Panels, Sustainability Talks & Press Center", "Grand Finale Showstopper & Official After-Party"],
      "Trunk Shows & Pop-Up Events": ["Multi-City Designer Bridal Trunk Show", "Weekend Luxury Pop-Up Concept Store", "Private Stylist 1-on-1 Appointments & Fittings", "Festive & Diwali Luxury Gifting Pop-Up", "Collaborations & Limited-Edition Drop Launch", "High-Tea Sip-and-Shop VIP Client Preview"]
    },
  },
  "CAT-12": {
    formats: [
      "Virtual Conferences & Global Summits",
      "Webinars & Online Workshops",
      "Digital Product Launches & Metaverse Reveals",
      "Virtual Trade Shows & Online Expos",
      "Virtual Networking & Community Events",
      "Hybrid Conferences (Physical + Virtual)",
      "Virtual Award Ceremonies",
      "Virtual Concerts, Gaming & Online Festivals"
    ],
    subSubcategories: {
      "Virtual Conferences & Global Summits": ["Virtual Lobby, Registration & Agenda Builder", "Global Keynote Broadcast & Speaker Green Room", "Parallel Breakout Tracks & Panel Webcasts", "Sponsor Virtual Lounges & Resource Hubs", "Live Polling, Gamified Leaderboard & Q&A", "On-Demand Replay Portal & Attendee Analytics"],
      "Webinars & Online Workshops": ["Thought-Leadership Expert Webinar Series", "Hands-On Interactive Virtual Masterclass", "Product Onboarding & Customer Training Webinar", "Breakout Room Group Exercises & Whiteboarding", "Live Certification Quiz & E-Certificate Dispatch", "Automated Follow-Up, Replay & Lead Scoring"],
      "Digital Product Launches & Metaverse Reveals": ["XR / Green-Screen Keynote Product Reveal", "3D Interactive AR/VR Product Exploration Room", "Metaverse Brand Experience & Avatar World", "Influencer Unboxings & Synchronized Swag Delivery", "Live Developer / Engineer Feature Demo & AMA", "Global Press Kit Portal & Media Web Briefing"],
      "Virtual Trade Shows & Online Expos": ["3D Virtual Exhibition Hall & Custom Brand Booths", "Live Video Chat & Instant Meeting Scheduler", "Digital Brochure Vault & Product Demo Videos", "Virtual Job Fair & Video Interview Rooms", "Virtual Property / Campus 360-Degree Tours", "Real-Time Visitor Lead Capture & CRM Sync"],
      "Virtual Networking & Community Events": ["AI-Matched Speed Networking & 1-on-1 Video Tables", "Virtual Executive Roundtable & Fireside Chat", "Remote Team Trivia, Mixology & Escape Room", "Online Alumni / Community Lounge Mixer", "Virtual Coffee Roulette & Interest-Group Rooms", "Digital Swag Kit & Post-Event Community Hub"],
      "Hybrid Conferences (Physical + Virtual)": ["Dual-Audience Main Stage Keynote Broadcast", "Physical Check-In + Remote Attendee App Sync", "Remote Speaker Hologram / LED Wall Live Patch-In", "Unified Live Q&A Bridging In-Room & Online Audiences", "Hybrid Exhibition Floor with Virtual Booth Twins", "Hybrid VIP Studio Interviews & Highlight Reels"],
      "Virtual Award Ceremonies": ["Digital Red Carpet & Social Photo Frame Wall", "Pre-Shipped Winner Trophy & Celebration Kit", "Live Studio Host & Remote Nominee Split-Screen", "Animated Nominee Reels & Instant Winner Reaction", "Virtual Winner Press Room & Acceptance Speeches", "Online After-Party DJ Stream & Celebratory Toast"],
      "Virtual Concerts, Gaming & Online Festivals": ["Multi-Camera Studio Live-Streamed Music Concert", "Virtual Reality (VR) Immersive Festival Stage", "Online Gaming & Streaming Creator Tournament", "Interactive Virtual Cultural & Film Festival", "Pay-Per-View Ticketing & Digital Tip Jar Setup", "VIP Zoom Backstage Meet-and-Greet with Artists"]
    },
  },
  "CAT-13": {
    formats: [
      "Religious Festivals (Diwali, Holi, Durga Puja, Eid, Christmas, Gurpurab)",
      "Harvest Festivals (Pongal, Onam, Baisakhi, Bihu, Lohri)",
      "New Year & Year-End Celebrations",
      "Seasonal Melas & Carnivals",
      "Food & Music Festivals",
      "Arts, Crafts & Cultural Film Festivals",
      "Beach, Desert & Regional Tourism Festivals"
    ],
    subSubcategories: {
      "Religious Festivals (Diwali, Holi, Durga Puja, Eid, Christmas, Gurpurab)": ["Community Durga Puja Pandal & Cultural Sandhya", "Navratri Garba & Dandiya Nine-Night Arena", "Diwali Shopping Mela, Card Party & Lamp Lighting", "Holi Rain-Dance, Organic Colors & Thandai Festival", "Christmas Winter Carnival, Market & Santa Parade", "Eid Milan & Gurpurab Festive Community Fair"],
      "Harvest Festivals (Pongal, Onam, Baisakhi, Bihu, Lohri)": ["Lohri Bonfire, Folk Dhol & Bhangra Celebration", "Pongal / Makar Sankranti Kite Flying & Harvest Feast", "Onam Pookalam Floral Contest & Sadya Banquet", "Baisakhi Folk Mela & Cultural Stage Showcase", "Rongali Bihu Traditional Dance & Music Festival", "Regional Farmers Harvest Market & Craft Bazaar"],
      "New Year & Year-End Celebrations": ["Hotel Gala Countdown & Midnight Fireworks Show", "Open-Air EDM / Live Band New Year Eve Arena", "Family-Friendly New Year Carnival & Kids Zone", "Winter Wonderland Rooftop Lounge & DJ Night", "Luxury Glamping & Resort New Year Weekend", "New Year Day Hangover Brunch & Acoustic Session"],
      "Seasonal Melas & Carnivals": ["Spring Flower Show & Garden Carnival", "Summer Mango / Ice-Cream Festival & Kids Fair", "Monsoon Flea Market & Chai-Pakora Carnival", "Winter Wonderland Amusement Fair & Rides", "Heritage Surajkund-Style Handicrafts Mela", "Weekend Night Bazaar & Live Busker Carnival"],
      "Food & Music Festivals": ["Regional Street Food & Chaat Festival", "Indie Music, Craft Beer & Gourmet Food Fest", "Multi-Cuisine Grub Fest & Celebrity Chef Arena", "Coffee, Chocolate & Artisanal Bakery Festival", "Live Acoustic & Folk Fusion Food Carnival", "Zero-Waste Farm-to-Fork Organic Festival"],
      "Arts, Crafts & Cultural Film Festivals": ["Traditional Handloom, Pottery & Artisan Fair", "Open-Air Independent & Documentary Film Festival", "Literature, Storytelling & Performing Arts Fest", "Street Art, Mural Painting & Urban Culture Fest", "Classical Music & Heritage Dance Festival", "Photography & Visual Arts Outdoor Biennale"],
      "Beach, Desert & Regional Tourism Festivals": ["Desert Cultural Festival (Rann Utsav / Pushkar Style)", "Coastal Beach Music, Surf & Seafood Carnival", "Hill-Station Autumn / Snow Cultural Festival", "Royal Heritage Fort Illumination & Folk Gala", "Luxury Tent City Glamping & Camel/Boat Parade", "International Tourist Cultural Exchange Night"]
    },
  },
  "CAT-14": {
    formats: [
      "Hotel Openings & Resort Launches",
      "Restaurant, Bar & Cafe Launches",
      "Food Tasting & Gourmet Festivals",
      "Wine, Spirits & Fine Dine Evenings",
      "Chef's Table & Interactive Culinary Experiences",
      "Culinary & Mixology Competitions",
      "Tourism Promotion & Destination Roadshows",
      "Travel Expos & Hospitality Trade Fairs"
    ],
    subSubcategories: {
      "Hotel Openings & Resort Launches": ["Soft Launch VIP Preview & Property Walkthrough", "Grand Ribbon Cutting & Dignitary Inauguration", "Media, Travel Trade & Corporate Booker Fam-Trip", "Poolside / Ballroom Gala Opening Night", "Signature Spa & Culinary Outlets Showcase", "Press Conference & Launch Gift Hamper Dispatch"],
      "Restaurant, Bar & Cafe Launches": ["Friends, Family & Soft-Opening Trial Dinner", "Food Critics & Culinary Media Tasting Preview", "Influencer Launch Party & Mixology Showcase", "Pop-Up Restaurant & Kitchen Takeover Night", "Live Music Opening Weekend Celebration", "Ribbon Cutting & Neighborhood Community Tasting"],
      "Food Tasting & Gourmet Festivals": ["Seasonal New Menu Launch & Curated Tasting", "Food Truck Rally & Street Gourmet Festival", "Artisanal Cheese, Olive Oil & Chocolate Tasting", "Regional Heritage Cuisine Showcase Week", "Specialty Coffee, Tea & Matcha Cupping Event", "Blind Taste-Test & Consumer Sensory Panel"],
      "Wine, Spirits & Fine Dine Evenings": ["Vineyard Sommelier-Led Wine Pairing Dinner", "Single Malt Whiskey & Craft Gin Tasting Masterclass", "Craft Beer, Cider & Oktoberfest Tasting Festival", "Black-Tie Champagne & Caviar Soiree", "Mixology Battle & Bartender Showcase Night", "Winemaker's Table & Cellar Reserve Auction"],
      "Chef's Table & Interactive Culinary Experiences": ["7-Course Bespoke Tasting Menu with Executive Chef", "Celebrity Guest Chef Collaboration Pop-Up", "Live Molecular Gastronomy & Open-Kitchen Theatre", "Farm-to-Table Estate Harvest Dinner", "Hands-On Masterclass & Interactive Cooking Workshop", "Private Dining Room (PDR) Luxury Milestone Dinner"],
      "Culinary & Mixology Competitions": ["Live Mystery-Box Professional Chef Challenge", "National Pastry, Baking & Cake Art Showdown", "Bartender Flair & Signature Cocktail Championship", "Barista Latte Art & Brewing Competition", "Home Chef & Amateur Cooking Face-Off", "Jury Tasting, Culinary Medals & Winners Gala"],
      "Tourism Promotion & Destination Roadshows": ["International Tourism Board City Roadshow", "B2B Travel Agent & Tour Operator Networking Meet", "Cultural Showcase, Folk Performance & Destination Cuisine", "Luxury Cruise, Airline & Rail Route Launch", "Travel Blogger & Media Familiarization Dinner", "Eco-Tourism & Adventure Destination Summit"],
      "Travel Expos & Hospitality Trade Fairs": ["Country & State Tourism Pavilions Showcase", "Hotel Chain & Resort B2B Contracting Desks", "Holiday Package & Honeymoon Consumer Fair", "Hospitality Tech, Booking & Travel Panel Talks", "VR Destination Experience & Flight Simulator Zone", "Travel Excellence Awards & Industry Mixer"]
    },
  },
  "CAT-15": {
    formats: [
      "Film Premieres & Red Carpets",
      "Movie Screenings & Film Festivals",
      "Film & Television Award Ceremonies",
      "Press Conferences & Media Meets",
      "Trailer & Music Launch Events",
      "Web Series & OTT Platform Launches",
      "Fan Conventions, Meet-and-Greets & Wrap Parties"
    ],
    subSubcategories: {
      "Film Premieres & Red Carpets": ["Grand World Premiere Red Carpet Arrivals", "Celebrity Cast & Crew VIP Screening", "International Gala Premiere & Media Junket", "Critic & Film Industry Special Preview", "Post-Screening Cast Stage Q&A & Standing Ovation", "Premiere After-Party & Champagne Lounge"],
      "Movie Screenings & Film Festivals": ["International Film Festival Opening Night Gala", "Independent & Regional Cinema Screening Tracks", "Short Film & Student Cinema Competition", "Documentary & Non-Fiction Showcase + Director Talk", "Masterclasses with Cinematographers & Screenwriters", "Film Market, Co-Production Forum & Jury Awards"],
      "Film & Television Award Ceremonies": ["Nomination Announcement & Curtain-Raiser Party", "Star-Studded Red Carpet & Fashion Paparazzi Walk", "Main Broadcast Ceremony & Live Star Performances", "Technical & Craft Guild Awards Night", "Backstage Winner Media Room & Trophy Portraits", "Post-Awards Winners Gala & Celebrity After-Party"],
      "Press Conferences & Media Meets": ["Movie Announcement & First-Look Poster Reveal", "Pre-Release Multi-City Media Junket & Interviews", "Roundtable Interviews with Entertainment Journalists", "Broadcast / Podcast Studio Live Promotional Tour", "Controversy / Industry Guild Official Press Meet", "Success Press Conference & Box-Office Celebration"],
      "Trailer & Music Launch Events": ["Theatrical Trailer Launch on Giant Multiplex Screen", "Live Music Album Launch & Playback Singer Concert", "Title Track / Song Reveal with Live Choreography", "Mall Atrium Public Trailer Launch & Fan Rally", "Simultaneous Multi-City Digital Trailer Premiere", "Media Q&A & Cast Interaction Post-Launch"],
      "Web Series & OTT Platform Launches": ["OTT Original Slate Announcement Annual Event", "Web Series Episode-1 Blue Carpet Premiere", "Showrunner & Cast Panel Discussion + Teaser Drop", "Immersive Set-Recreation Experience Zone for Fans", "Binge-Watch Screening Party with Creators", "OTT Creator & Influencer Collaboration Mixer"],
      "Fan Conventions, Meet-and-Greets & Wrap Parties": ["Film Wrap-Up & Production Completion Party", "Comic-Con / Pop-Culture Fan Convention Panel", "Cast Fan Meet-and-Greet & Autograph Signing", "Success Party & 100-Crore / Milestone Bash", "Behind-the-Scenes Documentary & Crew Tribute Night", "Merchandise Pop-Up & Interactive Photo Experience"]
    },
  },
  "CAT-16": {
    formats: [
      "Tech Conferences & Summits",
      "Hackathons (24-48 Hours) & Code Sprints",
      "Product Launches (Software, Apps, Hardware)",
      "Startup Pitch Events & Demo Days",
      "Developer Conferences & Tech Meetups",
      "Gaming Conventions & LAN Parties",
      "AI, Robotics & Cybersecurity Summits"
    ],
    subSubcategories: {
      "Tech Conferences & Summits": ["Visionary Opening Keynote & Future Tech Showcase", "Multi-Track Engineering & Cloud Architecture Sessions", "Sponsor Tech Expo & Live SaaS Demo Booths", "CTO / CIO Executive Roundtable & Closed Panels", "VR/AR Experience Zone & Innovation Playground", "Tech Community Meetup & After-Hours Mixer"],
      "Hackathons (24-48 Hours) & Code Sprints": ["Theme Announcement, API Orientation & Team Formation", "24-48 Hour Non-Stop Coding & Hardware Prototyping", "Bug Bounty & Capture-The-Flag (CTF) Security Sprint", "Mentor Check-Ins, Cloud Credits & Tech Workshops", "Midnight Pizza, Sleeping Pods & Wellness Breaks", "Live Prototype Demos, Jury Grading & Prize Distribution"],
      "Product Launches (Software, Apps, Hardware)": ["Keynote Hardware / App Reveal & Live Stage Demo", "Hands-On Press & Tech YouTuber Testing Lounge", "Developer SDK / API Release Briefing", "Interactive Feature Sandbox & Benchmark Stations", "Global Live Stream & Social Launch Countdown", "Early-Adopter Community Party & Swag Drop"],
      "Startup Pitch Events & Demo Days": ["Accelerator Cohort Demo Day Pitch Showcase", "Seed / Series-A Founder 5-Minute Pitch Battle", "VC Investor 1-on-1 Speed-Dating & Deal Rooms", "Startup Exhibition Pods & Product Trial Floor", "Founder Fireside Chat & Term-Sheet Masterclass", "Winner Grants, Cloud Credits & Investor Cocktail"],
      "Developer Conferences & Tech Meetups": ["Platform Keynote & New Framework Release", "Hands-On Code Labs & Live Debugging Clinics", "Open-Source Contributor Summit & Sprint", "Monthly Local Tech Meetup & Lightning Talks", "Architecture Review & Ask-The-Engineers Bar", "Developer Community Awards & Swag Exchange"],
      "Gaming Conventions & LAN Parties": ["BYOC (Bring Your Own Computer) 48-Hour LAN Arena", "Indie Game Developer Playtest & Expo Floor", "VR Gaming Arena & Racing Simulator Zone", "Hardware Overclocking, PC Modding & GPU Showcase", "Streamer Meet-and-Greet & Live Broadcast Stage", "Cosplay Contest, Finals & Gaming Swag Giveaway"],
      "AI, Robotics & Cybersecurity Summits": ["Generative AI & LLM Research Keynote Summit", "Autonomous Robotics & Drone Live Arena Demo", "Cybersecurity Red-Team / Blue-Team Cyber Range", "AI Ethics, Policy & Governance Panel Forum", "Enterprise AI Deployment Case-Study Workshops", "Deep-Tech Startup Showcase & Research Posters"]
    },
  },
  "CAT-17": {
    formats: [
      "Health Camps & Diagnostic Medical Check-Ups",
      "Yoga Retreats & Workshops",
      "Meditation & Mindfulness Sessions",
      "Fitness Challenges, Zumba & Wellness Marathons",
      "Mental Health Awareness & Emotional Wellness Events",
      "Wellness, Nutrition & Alternative Medicine Expos",
      "Medical Conferences & CME (Continuing Medical Education)",
      "Blood, Plasma & Organ Donation Drives"
    ],
    subSubcategories: {
      "Health Camps & Diagnostic Medical Check-Ups": ["Multi-Specialty Free Community Health Camp", "Preventive Diagnostic Screening (Cardiac, Diabetes, Thyroid)", "Eye Care, Cataract Screening & Spectacle Distribution", "Dental Hygiene & Pediatric Wellness Camp", "Women's Health, Mammography & Maternal Care Camp", "Corporate Office Annual Preventive Health Check-Up"],
      "Yoga Retreats & Workshops": ["International Yoga Day Mass Morning Session", "Multi-Day Residential Himalayan / Beach Yoga Retreat", "Therapeutic Yoga for Back Pain & Lifestyle Disorders", "Aerial, Acro & Power Vinyasa Specialty Workshop", "Prenatal & Senior Citizen Gentle Yoga Camp", "Yoga Teacher Immersion & Ayurvedic Meal Circle"],
      "Meditation & Mindfulness Sessions": ["Guided Mindfulness & Stress-Reduction Workshop", "Tibetan Singing Bowl & Sound Bath Healing Session", "Breathwork, Pranayama & Cold-Plunge Recovery", "Corporate Workplace Mindfulness & Focus Program", "Sunrise Park Meditation & Gratitude Circle", "Digital Detox & Silent Nature Walk Retreat"],
      "Fitness Challenges, Zumba & Wellness Marathons": ["Outdoor Mass Zumba & Dance Fitness Fiesta", "30-Day Transformation Kickoff & Body Composition Camp", "Corporate Step-Challenge & Wellness Walkathon", "Pilates, Mobility & Core Strength Bootcamp", "Family Fitness Carnival & Kids Active Play Zone", "Post-Workout Recovery, Ice-Bath & Nutrition Bar"],
      "Mental Health Awareness & Emotional Wellness Events": ["Psychologist-Led Stress & Burnout Seminar", "Youth & Campus Mental Health Safe-Space Circle", "Art Therapy, Journaling & Expressive Healing Workshop", "Corporate EAP & Leadership Empathy Conclave", "Suicide Prevention & Helpline Awareness Walk", "Confidential 1-on-1 Counseling & Resource Booths"],
      "Wellness, Nutrition & Alternative Medicine Expos": ["Ayurveda, Homeopathy & Naturopathy Expo", "Organic Food, Superfoods & Supplements Fair", "Holistic Spa, Aromatherapy & Self-Care Showcase", "Health-Tech Wearables & Sleep Science Pavilion", "Clinical Nutritionist Live Cooking & Diet Talks", "Wellness Brand Sampling & Consultation Lounge"],
      "Medical Conferences & CME (Continuing Medical Education)": ["Specialist Clinical Symposium & Keynote Lectures", "Live Surgical / Clinical Procedure Broadcast Workshop", "Medical Research Paper & Poster Presentation", "Pharma & Medical Device Exhibition Hall", "CME Credit Registration & Medical Ethics Panel", "Doctors Networking Gala & Lifetime Achievement Awards"],
      "Blood, Plasma & Organ Donation Drives": ["Corporate Campus Voluntary Blood Donation Drive", "Residential Community Mega Blood Camp", "Donor Pre-Screening, Vitals & Safe Collection Bays", "Platelet, Plasma & Stem-Cell Registry Camp", "Donor Recovery Lounge, Nutrition & Appreciation Badges", "Blood Bank Cold-Chain Logistics & Impact Reporting"]
    },
  },
  "CAT-18": {
    formats: [
      "Housing Society Events & Annual Days",
      "Neighborhood & Society Festivals",
      "Community Gatherings & Social Mixers",
      "Resident Welfare Association (RWA) Events",
      "Clean-Up, Eco & Tree Plantation Drives",
      "Local Talent Shows & Cultural Competitions",
      "Flea Markets, Garage Sales & Block Parties"
    ],
    subSubcategories: {
      "Housing Society Events & Annual Days": ["Annual Society Foundation Day Cultural Night", "Children's Day Carnival & Fun Fair", "Senior Citizen Appreciation & Musical Evening", "Women's Day Celebration, Workshops & Awards", "Inter-Tower Sports, Cricket & Indoor Games Day", "Annual Community Gala Dinner & Tambola Night"],
      "Neighborhood & Society Festivals": ["Independence Day (15 Aug) & Republic Day Flag Hoisting", "Society Diwali Mela, Stalls & Cultural Evening", "Community Holi Pool, Music & Festive Lunch", "Navratri Garba & Dandiya Society Courtyard Night", "Christmas Tree Lighting & Kids Carol Evening", "Lohri Bonfire & Makar Sankranti Kite Festival"],
      "Community Gatherings & Social Mixers": ["New Residents Welcome Brunch & Clubhouse Mixer", "Weekend Open-Air Movie Screening on Society Lawn", "Neighborhood Potluck Dinner & Cultural Exchange", "Book Club, Hobby Circle & Weekend Chess Meet", "Pet-Friendly Community Walk & Adoption Day", "Community Blood Donation & Free Health Check Camp"],
      "Resident Welfare Association (RWA) Events": ["Annual General Body Meeting (AGM) & Elections", "Resident Town Hall & Maintenance Grievance Forum", "Fire Safety, Earthquake & Emergency Mock Drill", "Security Staff & Housekeeping Appreciation Day", "Civic Officials & Local Police Interaction Meet", "Clubhouse / Park Renovation Inauguration"],
      "Clean-Up, Eco & Tree Plantation Drives": ["Neighborhood Park & Street Plog-Run Clean-Up", "Monsoon Community Tree Plantation Drive", "Zero-Waste Composting & Waste Segregation Workshop", "E-Waste & Plastic Recycling Collection Camp", "Rainwater Harvesting & Solar Awareness Session", "Eco-Warriors Kids Poster Contest & Refreshments"],
      "Local Talent Shows & Cultural Competitions": ["Kids & Teens Singing, Dancing & Instrument Showcase", "Neighborhood Fancy Dress & Drama Competition", "Community Cooking, Rangoli & Painting Contest", "Open-Mic Poetry, Stand-Up & Karaoke Evening", "Local Band Battle & Cultural Folk Night", "Jury Evaluation, Medals & Community Talent Awards"],
      "Flea Markets, Garage Sales & Block Parties": ["Home-Entrepreneurs & Artisans Weekend Flea Market", "Neighborhood Garage Sale & Thrift Swap Meet", "Street Block Party with Live BBQ & Food Carts", "Organic Farmers & Home-Bakers Sunday Market", "Kids Lemonade Stand & Young Entrepreneurs Fair", "Acoustic Music Corner & Evening Fairy-Light Bazaar"]
    },
  },
  "CAT-19": {
    formats: [
      "Agricultural Fairs (Krishi Melas)",
      "Farmers' Markets & Produce Festivals",
      "Livestock Shows & Rural Competitions",
      "Agricultural Training & Extension Workshops",
      "Organic & Natural Farming Events",
      "Agricultural Equipment & Machinery Expos",
      "Dairy, Poultry & Fisheries Expos"
    ],
    subSubcategories: {
      "Agricultural Fairs (Krishi Melas)": ["Kisan Diwas Inaugural Ceremony & Progressive Farmer Awards", "Seed, Fertilizer & Crop Protection Exhibition Zone", "Live Crop Plot Demonstrations & Soil Testing Labs", "Kisan Gosthi (Farmer-Scientist Interactive Q&A)", "Government Subsidy, KCC Banking & Crop Insurance Desks", "Rural Traditional Crafts Fair & Folk Cultural Evening"],
      "Farmers' Markets & Produce Festivals": ["Direct Farm-to-Consumer Weekly Haat / Mandi", "Seasonal Regional Produce Festival (Mango, Millet, Spice)", "FPO (Farmer Producer Organization) Buyer-Seller Meet", "Value-Added Rural Food & Pickles / Honey Showcase", "Cold-Chain, Grading & Packaging Demo Booths", "Weighing, Digital UPI Payment & Logistics Hub"],
      "Livestock Shows & Rural Competitions": ["Indigenous Cattle, Buffalo & Horse Breed Showcase", "Milk Yield & Best Livestock Championship", "Veterinary Health Check-Up & Vaccination Camp", "Animal Nutrition, Fodder & Silage Tech Stalls", "Traditional Rural Sports & Bullock / Camel Parade", "Breeders Jury Judging, Ribbons & Prize Ceremony"],
      "Agricultural Training & Extension Workshops": ["Precision Farming, Drip Irrigation & Polyhouse Training", "Integrated Pest Management & Soil Health Clinic", "Agri-Drone Spraying & Smart Sensor Field Workshop", "Women Farmers Self-Help Group (SHG) Livelihood Workshop", "Post-Harvest Storage & Export Quality Seminar", "Field Visit Demo, Vernacular Manuals & Certificates"],
      "Organic & Natural Farming Events": ["Zero-Budget Natural Farming & Composting Conclave", "Organic Certification & PGS Registration Camp", "Heirloom Seed Exchange & Biodiversity Fair", "Organic Produce Farmers Market & Millet Food Fest", "Bio-Fertilizer, Vermicompost & Neem Input Expo", "Urban-Rural Organic Buyer Networking Meet"],
      "Agricultural Equipment & Machinery Expos": ["Tractor, Harvester & Tiller Live Field Demonstrations", "Solar Water Pumps & Micro-Irrigation Pavilion", "Agri-Drone & Autonomous Farm Robotics Arena", "Dealer Financing, Tractor Loan & Subsidy Desks", "Spare Parts, Maintenance & Mechanic Training Zone", "New Machinery Launch & Heavy Load-In Logistics"],
      "Dairy, Poultry & Fisheries Expos": ["Automated Milking & Dairy Processing Machinery Hall", "Poultry Farming, Hatchery & Bio-Security Showcase", "Aquaculture, Biofloc & Inland Fisheries Pavilion", "Veterinary Pharma, Feed & Cold-Chain Expo", "Dairy Cooperative & Processing Plant Buyer Meet", "Animal Welfare Seminar & Sector Excellence Awards"]
    },
  },
  "CAT-20": {
    formats: [
      "Auto Expos & Motor Shows",
      "New Vehicle Launches",
      "Test Drive & Experiential Driving Events",
      "Car & Bike Rallies",
      "Racing & Track Days",
      "Vintage, Classic & Custom Car Shows",
      "Electric Vehicle (EV) & Future Mobility Expos",
      "Auto Parts, Aftermarket & Accessories Expos"
    ],
    subSubcategories: {
      "Auto Expos & Motor Shows": ["OEM Brand Pavilions & Concept Vehicle Floor", "Press Preview Days & Back-to-Back Media Unveilings", "Supercars, Custom & Modified Car Showcase", "Outdoor Live Stunt, Drift & Test-Track Arena", "Automotive Tech Conference & Mobility Leadership Summit", "Public Visitor Days, Merchandise & Family Zone"],
      "New Vehicle Launches": ["Teaser Media Embargo Preview & Static Walkaround", "Main Stage Silk-Drop Reveal & Pricing Announcement", "Dealer Principal & National Network Launch Meet", "National Media First-Drive Experience (2-Day)", "Showroom Simultaneous Customer Reveal Gala", "VIP Pre-Booking Lounge & First-Delivery Ceremony"],
      "Test Drive & Experiential Driving Events": ["Driver License Verification, Indemnity & Briefing Desk", "City Slalom, Braking & Handling Dynamics Track", "4x4 Off-Road Articulation & Mud-Pit Obstacle Course", "ADAS, Autonomous Parking & Safety Tech Demo Zone", "Luxury Brand Private Client Track & Hospitality Day", "Lead Capture, Trade-In Valuation & Sales Concierge"],
      "Car & Bike Rallies": ["Flag-Off Ceremony, Route Stickers & GPS Check", "Scenic Highway Breakfast Drive & Superbike Ride", "Off-Road 4x4 Overland & Desert Expedition Rally", "TSD (Time-Speed-Distance) Navigation Rally", "Mid-Route Pit Stop, Recovery Support & Mechanics", "Finish Arch, Rally Awards & Club Gala Dinner"],
      "Racing & Track Days": ["Scrutineering, Safety Gear Check & Pit Allocation", "Track Driving Workshop & Pro-Instructor Hot Laps", "Time-Attack Qualifying & Lap-Timing Telemetry", "Touring Car / Superbike Championship Race Heats", "VIP Paddock Club Hospitality & Pit-Wall Tours", "Podium Champagne Celebration & Telemetry Debrief"],
      "Vintage, Classic & Custom Car Shows": ["Concours d'Elegance Heritage Vehicle Exhibition", "Classic Car Restoration & Collector Judging Rounds", "Vintage City Heritage Drive & Ceremonial Parade", "Custom Car, Hot-Rod & Bike Builder Showcase", "Collector Memorabilia, Art & Classic Auction", "Heritage Awards, High-Tea & Live Jazz Band"],
      "Electric Vehicle (EV) & Future Mobility Expos": ["EV 2-Wheeler, 4-Wheeler & Commercial Fleet Showcase", "Battery Swapping, Fast Charging & Grid Tech Zone", "Silent EV Indoor Test-Ride & Acceleration Track", "EV Policy, FAME Subsidies & Sustainability Summit", "Autonomous, Connected Car & Telematics Demo", "Fleet Operator B2B Matchmaking & Green Awards"],
      "Auto Parts, Aftermarket & Accessories Expos": ["OEM Component Manufacturers & Tier-1 Suppliers Hall", "Performance Tuning, Exhaust & Wrap Live Demos", "Car Audio, Detailing & Ceramic Coating Arena", "Garage Equipment, Diagnostics & EV Repair Tools", "B2B Distributor & Export Buyer Contracting Lounge", "Installer Competitions & Aftermarket Innovation Awards"]
    },
  }
};
