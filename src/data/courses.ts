export interface Course {
  title: string;
  subject: string;
  level: 'Undergraduate' | 'Masters' | 'PhD';
  university: string;
  country: string;
  duration: string;
  fee: string;
}

// Sample course data for the finder — replace with real listings before launch.
export const courses: Course[] = [
  { title: 'MSc Data Science', subject: 'Computer Science', level: 'Masters', university: 'University of Leeds', country: 'United Kingdom', duration: '1 year', fee: '£28,750 / year' },
  { title: 'BSc Computer Science', subject: 'Computer Science', level: 'Undergraduate', university: 'University of Westminster', country: 'United Kingdom', duration: '3 years', fee: '£17,000 / year' },
  { title: 'MSc Artificial Intelligence', subject: 'Computer Science', level: 'Masters', university: 'TU Munich', country: 'Germany', duration: '2 years', fee: '€0 tuition (public)' },
  { title: 'Master of Data Science', subject: 'Computer Science', level: 'Masters', university: 'University of Sydney', country: 'Australia', duration: '2 years', fee: 'AUD 52,000 / year' },
  { title: 'MEng Computer Engineering', subject: 'Engineering', level: 'Masters', university: 'University of Toronto', country: 'Canada', duration: '2 years', fee: 'CAD 62,000 / year' },
  { title: 'BEng Civil Engineering', subject: 'Engineering', level: 'Undergraduate', university: 'RMIT University', country: 'Australia', duration: '4 years', fee: 'AUD 44,000 / year' },
  { title: 'MBA Global', subject: 'Business', level: 'Masters', university: 'Audencia Business School', country: 'France', duration: '1 year', fee: '€24,500 total' },
  { title: 'BBA International Business', subject: 'Business', level: 'Undergraduate', university: 'NHL Stenden', country: 'Netherlands', duration: '4 years', fee: '€9,800 / year' },
  { title: 'MSc Finance', subject: 'Business', level: 'Masters', university: 'Trinity College Dublin', country: 'Ireland', duration: '1 year', fee: '€24,000 / year' },
  { title: 'BSc Nursing', subject: 'Health', level: 'Undergraduate', university: 'University of Auckland', country: 'New Zealand', duration: '3 years', fee: 'NZD 41,000 / year' },
  { title: 'Master of Public Health', subject: 'Health', level: 'Masters', university: 'Johns Hopkins University', country: 'United States', duration: '1 year', fee: '$58,000 total' },
  { title: 'LLM International Law', subject: 'Law', level: 'Masters', university: 'University of York', country: 'United Kingdom', duration: '1 year', fee: '£24,500 / year' },
  { title: 'LLB Law', subject: 'Law', level: 'Undergraduate', university: 'University of Birmingham Dubai', country: 'Dubai (UAE)', duration: '3 years', fee: 'AED 79,000 / year' },
  { title: 'MSc Biotechnology', subject: 'Science', level: 'Masters', university: 'National University of Singapore', country: 'Singapore', duration: '2 years', fee: 'SGD 38,000 / year' },
  { title: 'BSc Biotechnology', subject: 'Science', level: 'Undergraduate', university: 'Asia Pacific University', country: 'Malaysia', duration: '3 years', fee: 'MYR 32,000 / year' },
  { title: 'PhD Computer Science', subject: 'Computer Science', level: 'PhD', university: 'University of Oxford', country: 'United Kingdom', duration: '3–4 years', fee: '£31,000 / year' },
  { title: 'PhD Electrical Engineering', subject: 'Engineering', level: 'PhD', university: 'Tsinghua University', country: 'China', duration: '4 years', fee: 'CNY 40,000 / year' },
  { title: 'MA Architecture', subject: 'Design', level: 'Masters', university: 'Politecnico di Milano', country: 'Italy', duration: '2 years', fee: '€3,900 / year' },
];
