export interface EventItem {
  title: string;
  type: 'Fair' | 'Webinar' | 'Open Day' | 'Workshop';
  date: string;
  time: string;
  location: string;
  description: string;
}

// Sample events — replace with real dates before launch.
export const events: EventItem[] = [
  {
    title: 'UK Universities Fair — Kathmandu',
    type: 'Fair',
    date: 'Sat 24 Jan 2027',
    time: '10:00am – 4:00pm',
    location: 'Kathmandu Head Office, Putalisadak',
    description: 'Meet representatives from 20+ UK universities, get on-the-spot profile assessments and scholarship advice. Free entry.',
  },
  {
    title: 'Scholarship Masterclass Webinar',
    type: 'Webinar',
    date: 'Wed 28 Jan 2027',
    time: '6:00pm – 7:30pm NPT',
    location: 'Online (Zoom)',
    description: 'Chevening, Fulbright and Australia Awards explained by past winners — timelines, essays and what selectors really look for.',
  },
  {
    title: 'Australia & New Zealand Open Day',
    type: 'Open Day',
    date: 'Sat 7 Feb 2027',
    time: '11:00am – 3:00pm',
    location: 'Pokhara Branch, Chipledhunga',
    description: 'February and July intakes, post-study work visas and regional campus benefits — with counsellors from both countries.',
  },
  {
    title: 'IELTS & PTE Strategy Workshop',
    type: 'Workshop',
    date: 'Sun 15 Feb 2027',
    time: '9:00am – 12:00pm',
    location: 'Kumaripati Branch, Lalitpur',
    description: 'Which test should you take? Band-score strategies, mock speaking practice and a free diagnostic test.',
  },
  {
    title: 'Canada PR Pathways Webinar',
    type: 'Webinar',
    date: 'Thu 19 Feb 2027',
    time: '6:30pm – 8:00pm NPT',
    location: 'Online (Zoom)',
    description: 'Study permits, PGWP and Express Entry — the honest route from Nepali classroom to Canadian residency.',
  },
  {
    title: 'Europe Study Fair — Butwal & Itahari',
    type: 'Fair',
    date: 'Sat 28 Feb 2027',
    time: '10:00am – 4:00pm',
    location: 'Butwal & Itahari Branches',
    description: 'Germany, France, Netherlands and Italy — low-fee degrees, English-taught programs and regional scholarships.',
  },
];
