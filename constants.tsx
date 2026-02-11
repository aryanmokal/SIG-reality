
import { Course, Review, FAQItem, EventItem } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'AR/VR Development Fundamentals',
    description: 'Master the basics of immersive technology, from spatial computing to interaction design.',
    category: 'AR/VR',
    duration: '8 Weeks',
    outcomes: ['Unity basics', 'C# scripting', 'Spatial UI/UX'],
    mode: 'Hybrid'
  },
  {
    id: '2',
    title: 'Unity & 3D Basics',
    description: 'A deep dive into the world of 3D modeling, texturing, and game engine logic.',
    category: 'Development',
    duration: '6 Weeks',
    outcomes: ['Asset creation', 'Lighting & Rendering', 'Animation'],
    mode: 'Offline'
  },
  {
    id: '3',
    title: 'Linux & System Administration',
    description: 'Inspired by VIT technical rigor, learn to manage servers and automate workflows.',
    category: 'Infrastructure',
    duration: '4 Weeks',
    outcomes: ['Shell scripting', 'User management', 'Networking'],
    mode: 'Online'
  },
  {
    id: '4',
    title: 'Virtualization & Cloud Foundations',
    description: 'Explore the backbone of modern tech: Docker, Kubernetes, and Cloud services.',
    category: 'Infrastructure',
    duration: '10 Weeks',
    outcomes: ['Containerization', 'AWS Basics', 'DevOps'],
    mode: 'Hybrid'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Sameer Kulkarni',
    rating: 5,
    comment: 'The SIG Reality workshops are truly transformative. The hands-on approach helped me land an internship!',
    date: 'Oct 2024',
    isFiveStar: true
  },
  {
    id: '2',
    name: 'Ananya Joshi',
    rating: 5,
    comment: 'Excellent technical depth. The curriculum feels just as rigorous as VIT Pune academics.',
    date: 'Nov 2024',
    isFiveStar: true
  },
  {
    id: '3',
    name: 'Rahul V.',
    rating: 4,
    comment: 'Great community. Wish there were more offline events in Mumbai, but the Pune ones are top-notch.',
    date: 'Dec 2024',
    isFiveStar: false
  },
  {
    id: '4',
    name: 'Priya Mehra',
    rating: 5,
    comment: 'Arjun and the team are incredibly supportive. The VR projects are industry-level.',
    date: 'Jan 2025',
    isFiveStar: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: '1',
    question: 'What is SIG Reality Spectra?',
    answer: 'It is a student-driven community focused on AR/VR innovation, research, and skill development, providing a bridge between academic learning and industry standards.'
  },
  {
    id: '2',
    question: 'Who can join?',
    answer: 'Any student or enthusiast with a passion for emerging technologies. We welcome beginners and experts alike.'
  },
  {
    id: '3',
    question: 'Are courses paid?',
    answer: 'Most community workshops are free for SIG members. Advanced certification courses may have a nominal fee for resources.'
  },
  {
    id: '4',
    question: 'Do you provide certificates?',
    answer: 'Yes, all successfully completed technical tracks and workshops come with industry-recognized certificates.'
  }
];

export const EVENTS: EventItem[] = [
  {
    id: '1',
    title: 'VR Hackathon 2025',
    date: 'March 15-17, 2025',
    description: '48 hours of building the future of spatial education.'
  },
  {
    id: '2',
    title: 'Metaverse Speaker Session',
    date: 'April 05, 2025',
    description: 'Industry experts from Reality-BIT discuss the commercial future of XR.'
  }
];
