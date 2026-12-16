export interface Destination {
  slug: string;
  name: string;
  region: string;
  image: string;
  tagline: string;
  intro: string;
  whyStudy: string[];
  topUniversities: string[];
  intakes: string;
  tuition: string;
  work: string;
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const destinations: Destination[] = [
  {
    slug: 'uk',
    name: 'United Kingdom',
    region: 'Europe',
    image: img('photo-1513635269975-59663e0ac1ad'),
    tagline: 'One-year masters, two-year work visa',
    intro:
      'The UK packs world-class universities into shorter degrees — most masters take just one year, and the Graduate Route lets you stay and work for two years after you finish.',
    whyStudy: [
      'Masters degrees in just 1 year — lower total cost',
      '2-year Graduate Route work visa after graduation',
      '4 of the world\'s top 10 universities',
      'Huge Nepali student community in London and beyond',
    ],
    topUniversities: ['University of Oxford', 'University of Cambridge', 'Imperial College London', 'University of Leeds'],
    intakes: 'September & January',
    tuition: '£14,000–£38,000 / year',
    work: '20 hrs/week in term, full-time in holidays',
  },
  {
    slug: 'usa',
    name: 'United States',
    region: 'Americas',
    image: img('photo-1496442226666-8d4d0e62e6e9'),
    tagline: 'The widest choice on Earth',
    intro:
      'Over 4,000 universities, unmatched research funding and the flexibility to shape your own degree. If you can dream a subject, an American campus teaches it.',
    whyStudy: [
      'Largest number of top-ranked universities anywhere',
      'Generous merit scholarships for strong profiles',
      'OPT work experience up to 3 years for STEM graduates',
      'Flexible curriculum — change majors as you grow',
    ],
    topUniversities: ['MIT', 'Stanford University', 'Johns Hopkins University', 'University of Massachusetts Amherst'],
    intakes: 'August & January',
    tuition: '$20,000–$60,000 / year',
    work: 'On-campus 20 hrs/week; OPT after graduation',
  },
  {
    slug: 'canada',
    name: 'Canada',
    region: 'Americas',
    image: img('photo-1517935706615-2717063c2225'),
    tagline: 'Study, work, and a path to PR',
    intro:
      'Welcoming cities, respected universities and one of the clearest routes from student visa to permanent residency anywhere in the world.',
    whyStudy: [
      'Post-graduation work permit up to 3 years',
      'Clear pathways to permanent residency',
      'Safe, multicultural cities with big Nepali communities',
      'Co-op programs that pay while you learn',
    ],
    topUniversities: ['University of Toronto', 'University of British Columbia', 'University of Alberta', 'Toronto Metropolitan University'],
    intakes: 'September, January & May',
    tuition: 'CAD 18,000–40,000 / year',
    work: '24 hrs/week off-campus during term',
  },
  {
    slug: 'australia',
    name: 'Australia',
    region: 'Australia & NZ',
    image: img('photo-1506973035872-a4ec16b8e8d9'),
    tagline: 'Sunshine, salaries and top-100 unis',
    intro:
      'Nine universities in the global top 100, the world\'s highest student wages, and a lifestyle students write home about.',
    whyStudy: [
      'Post-study work visa of 2–4 years',
      'Highest minimum wage for student jobs',
      'February & July intakes fit Nepali academic calendars',
      'Warm climate and outdoor lifestyle year-round',
    ],
    topUniversities: ['University of Sydney', 'Australian National University', 'RMIT University', 'University of Melbourne'],
    intakes: 'February & July',
    tuition: 'AUD 28,000–50,000 / year',
    work: '48 hrs/fortnight during term',
  },
  {
    slug: 'ireland',
    name: 'Ireland',
    region: 'Europe',
    image: img('photo-1590089415225-401ed6f9db8e'),
    tagline: 'Europe\'s tech capital speaks English',
    intro:
      'Google, Meta and Apple run their European headquarters from Dublin. Study in English, graduate into a tech hub, stay two years on the post-study visa.',
    whyStudy: [
      'English-speaking EU country',
      '2-year post-study work visa for masters graduates',
      'European HQ of the world\'s biggest tech companies',
      'Friendly, compact cities — lower living costs than London',
    ],
    topUniversities: ['Trinity College Dublin', 'University College Dublin', 'University of Galway', 'Dublin City University'],
    intakes: 'September & January',
    tuition: '€12,000–€28,000 / year',
    work: '20 hrs/week in term',
  },
  {
    slug: 'germany',
    name: 'Germany',
    region: 'Europe',
    image: img('photo-1560969184-10fe8719e047'),
    tagline: 'World-class engineering, tiny fees',
    intro:
      'Public universities charge little to no tuition, engineering degrees are legendary, and graduates get 18 months to find work.',
    whyStudy: [
      'Public universities with near-zero tuition fees',
      'Engineering and automotive industry on your doorstep',
      '18-month post-study job-seeking visa',
      'Thousands of English-taught masters programs',
    ],
    topUniversities: ['TU Munich', 'RWTH Aachen', 'FH Aachen', 'Berlin School of Business'],
    intakes: 'October & April',
    tuition: '€0–€3,000 / year (public)',
    work: '120 full days / year',
  },
  {
    slug: 'france',
    name: 'France',
    region: 'Europe',
    image: img('photo-1502602898657-3e91760cbb34'),
    tagline: 'Business schools with global pull',
    intro:
      'Home to some of the world\'s best business schools, generous government scholarships, and a two-year post-study visa for masters graduates.',
    whyStudy: [
      'Top-ranked business schools (HEC, ESSEC, Audencia)',
      'Eiffel Excellence scholarships for top students',
      '2-year post-study work authorisation',
      'Affordable public university fees',
    ],
    topUniversities: ['HEC Paris', 'Audencia Business School', 'Burgundy School of Business', 'American Business School Paris'],
    intakes: 'September & January',
    tuition: '€3,000–€25,000 / year',
    work: '964 hrs / year',
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    region: 'Europe',
    image: img('photo-1534351590666-13e3e96b5017'),
    tagline: 'English-taught, innovation-obsessed',
    intro:
      'More English-taught programs than any non-English country in Europe, plus a one-year orientation visa to launch your career.',
    whyStudy: [
      '2,000+ programs taught fully in English',
      '1-year orientation year visa after graduation',
      'Innovation hubs in tech, logistics and design',
      'Everyone speaks English — easy landing',
    ],
    topUniversities: ['University of Amsterdam', 'TU Delft', 'University of Twente', 'NHL Stenden'],
    intakes: 'September & February',
    tuition: '€9,000–€20,000 / year',
    work: '16 hrs/week with permit',
  },
  {
    slug: 'italy',
    name: 'Italy',
    region: 'Europe',
    image: img('photo-1552832230-c0197dd311b5'),
    tagline: 'Design, fashion and affordable fees',
    intro:
      'Centuries of art and design heritage, regional scholarships that can cover your living costs, and some of Europe\'s lowest tuition fees.',
    whyStudy: [
      'Regional scholarships covering fees + living costs',
      'World capital of design, fashion and architecture',
      'Low tuition at public universities',
      'English-taught masters growing every year',
    ],
    topUniversities: ['Politecnico di Milano', 'Sapienza University of Rome', 'University of Bologna', 'Bocconi University'],
    intakes: 'September & February',
    tuition: '€1,000–€8,000 / year',
    work: '20 hrs/week',
  },
  {
    slug: 'malta',
    name: 'Malta',
    region: 'Europe',
    image: img('photo-1673660739548-4fef3f8ce8b5'),
    tagline: 'English-taught study and Mediterranean life',
    intro:
      'Malta offers English-language education in the heart of the Mediterranean. Entry requirements vary by institution and course: some providers may consider lower GPAs or study gaps, and alternatives to IELTS or PTE may be available.',
    whyStudy: [
      'Study in English in a Mediterranean, EU setting',
      'Some institutions assess lower GPAs or study gaps case by case',
      'IELTS/PTE alternatives or waivers may be available by course',
      'Tuition and program options vary across institutions',
    ],
    topUniversities: ['University of Malta', 'Malta College of Arts, Science and Technology (MCAST)', 'American University of Malta', 'Global College Malta'],
    intakes: 'September & February (varies by institution)',
    tuition: 'Varies by program and institution',
    work: 'Up to 20 hrs/week where eligible; Jobsplus permit required',
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    region: 'Australia & NZ',
    image: img('photo-1507699622108-4be3abd695ad'),
    tagline: 'Safe, stunning, student-friendly',
    intro:
      'All eight universities rank in the global top 3%, the landscapes are unreal, and the post-study work visa runs up to three years.',
    whyStudy: [
      'Every university in the world\'s top 3%',
      'Post-study work visa up to 3 years',
      'One of the safest countries on Earth',
      'PhD students pay domestic tuition fees',
    ],
    topUniversities: ['University of Auckland', 'University of Otago', 'Massey University', 'Victoria University of Wellington'],
    intakes: 'February & July',
    tuition: 'NZD 26,000–45,000 / year',
    work: '20 hrs/week in term',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    region: 'Asia',
    image: img('photo-1525625293386-3f8f99389edd'),
    tagline: 'Asia\'s innovation island',
    intro:
      'NUS and NTU sit in the global top 15, degrees connect straight into Asia\'s finance and tech industries, and home is a short flight away.',
    whyStudy: [
      'Two universities in the global top 15',
      'Asia\'s finance and tech headquarters',
      'Close to Nepal — 5-hour flight home',
      'Safe, clean, English-speaking city-state',
    ],
    topUniversities: ['National University of Singapore', 'Nanyang Technological University', 'Singapore Management University', 'Curtin Singapore'],
    intakes: 'August & January',
    tuition: 'SGD 20,000–45,000 / year',
    work: '16 hrs/week during term',
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    region: 'Asia',
    image: img('photo-1596422846543-75c6fc197f07'),
    tagline: 'UK & Australian degrees, Asian prices',
    intro:
      'Branch campuses of British and Australian universities at a fraction of the cost, in a country where Nepali students feel at home fast.',
    whyStudy: [
      'UK/Australian degrees at 40–60% lower cost',
      'Low living costs, familiar food and culture',
      'Transfer pathways to the home campus',
      'Fast, straightforward visa process',
    ],
    topUniversities: ['Asia Pacific University', 'Curtin University Malaysia', 'SEGi University', 'University of Malaya'],
    intakes: 'Multiple intakes yearly',
    tuition: 'MYR 25,000–55,000 / year',
    work: '20 hrs/week during breaks',
  },
  {
    slug: 'china',
    name: 'China',
    region: 'Asia',
    image: img('photo-1508804185872-d7badad00f7d'),
    tagline: 'Full scholarships, rising superpower',
    intro:
      'Chinese Government Scholarships can cover tuition, housing and a monthly stipend — while you study in the world\'s second-largest economy.',
    whyStudy: [
      'CSC scholarships: full tuition + housing + stipend',
      'Tsinghua & Peking in the global top 20',
      'Learn Mandarin — a career superpower',
      'Very low living costs outside tier-1 cities',
    ],
    topUniversities: ['Tsinghua University', 'Peking University', 'Zhejiang University', 'Shanghai Jiao Tong University'],
    intakes: 'September & March',
    tuition: 'CNY 20,000–50,000 / year',
    work: 'Internships with university approval',
  },
  {
    slug: 'dubai',
    name: 'Dubai (UAE)',
    region: 'Middle East',
    image: img('photo-1512453979798-5ea266f8880c'),
    tagline: 'Global degrees in a global city',
    intro:
      'Branch campuses of UK, Australian and American universities, tax-free part-time work, and a five-hour flight from Kathmandu.',
    whyStudy: [
      'UK/US/Australian degrees, closer to home',
      'Part-time work in a tax-free economy',
      'Golden Visa pathways for top graduates',
      'Multicultural city with a huge Nepali community',
    ],
    topUniversities: ['University of Birmingham Dubai', 'Heriot-Watt Dubai', 'Amity University Dubai', 'Curtin University Dubai'],
    intakes: 'September, January & May',
    tuition: 'AED 45,000–90,000 / year',
    work: 'Part-time with student work permit',
  },
];
