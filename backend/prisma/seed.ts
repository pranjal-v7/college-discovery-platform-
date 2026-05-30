/// <reference types="node" />
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const colleges = [
  {
    name: 'Indian Institute of Technology Bombay (IITB)',
    location: 'Mumbai, Maharashtra',
    fees: 220000,
    rating: 4.9,
    overview: 'Indian Institute of Technology Bombay is a public research university and technical institute in Powai, Mumbai, India. Established in 1958, IIT Bombay is globally renowned for its world-class engineering, sciences, and research programs.',
    courses: [
      'Computer Science & Engineering',
      'Electrical Engineering',
      'Mechanical Engineering',
      'Aerospace Engineering',
      'Chemical Engineering'
    ],
    placementStats: {
      averagePackage: 2180000,
      highestPackage: 16800000,
      placementPercentage: 96,
      topRecruiters: ['Google', 'Microsoft', 'Uber', 'Apple', 'Rubrik', 'Intel']
    },
    imageUrl: '/images/colleges/iitb.jpg'
  },
  {
    name: 'Birla Institute of Technology and Science (BITS Pilani)',
    location: 'Pilani, Rajasthan',
    fees: 475000,
    rating: 4.7,
    overview: 'BITS Pilani is a premier private deemed university for higher education and research in engineering and sciences. It is renowned for its zero-attendance policy, strong alumni network, and vibrant startup and entrepreneurial culture.',
    courses: [
      'Computer Science & Engineering',
      'Electronics & Instrumentation',
      'Mechanical Engineering',
      'Chemical Engineering',
      'M.Sc. Economics'
    ],
    placementStats: {
      averagePackage: 1850000,
      highestPackage: 6070000,
      placementPercentage: 94,
      topRecruiters: ['Amazon', 'Cisco', 'Nvidia', 'Oracle', 'Goldman Sachs', 'J.P. Morgan']
    },
    imageUrl: '/images/colleges/bits.jpg'
  },
  {
    name: 'Indian Institute of Technology Madras (IITM)',
    location: 'Chennai, Tamil Nadu',
    fees: 215000,
    rating: 4.8,
    overview: 'IIT Madras is known for its excellent research facilities and is consistently ranked as the top engineering institute by NIRF.',
    courses: ['Computer Science', 'Aerospace Engineering', 'Electrical Engineering'],
    placementStats: {
      averagePackage: 2050000,
      highestPackage: 12000000,
      placementPercentage: 95,
      topRecruiters: ['Microsoft', 'Google', 'Cisco', 'Texas Instruments']
    },
    imageUrl: '/images/colleges/iitm.jpg'
  },
  {
    name: 'Delhi Technological University (DTU)',
    location: 'New Delhi, Delhi',
    fees: 219000,
    rating: 4.5,
    overview: 'Delhi Technological University, formerly known as Delhi College of Engineering, is a premier state university in New Delhi, India. It is one of India\'s oldest and most prestigious engineering institutions, producing leaders in tech and business.',
    courses: [
      'Software Engineering',
      'Computer Engineering',
      'Information Technology',
      'Mathematics & Computing',
      'Mechanical Engineering'
    ],
    placementStats: {
      averagePackage: 1510000,
      highestPackage: 6400000,
      placementPercentage: 91,
      topRecruiters: ['Microsoft', 'Atlassian', 'Adobe', 'Qualcomm', 'TCS', 'Paytm']
    },
    imageUrl: '/images/colleges/dtu.jpg'
  },
  {
    name: 'National Institute of Technology Tiruchirappalli (NITT)',
    location: 'Trichy, Tamil Nadu',
    fees: 145000,
    rating: 4.6,
    overview: 'NIT Tiruchirappalli is a public technical and research university. Established in 1964, it is consistently ranked as the top National Institute of Technology (NIT) in India, outstanding in research and placement metrics.',
    courses: [
      'Computer Science & Engineering',
      'Electronics & Communication',
      'Electrical & Electronics',
      'Mechanical Engineering',
      'Production Engineering'
    ],
    placementStats: {
      averagePackage: 1620000,
      highestPackage: 5280000,
      placementPercentage: 93,
      topRecruiters: ['Intel', 'Texas Instruments', 'Qualcomm', 'Siemens', 'Google', 'Ford']
    },
    imageUrl: '/images/colleges/nitt.jpg'
  },
  {
    name: 'Vellore Institute of Technology (VIT)',
    location: 'Vellore, Tamil Nadu',
    fees: 198000,
    rating: 4.2,
    overview: 'Vellore Institute of Technology is a private deemed university located in Vellore, Tamil Nadu. Founded in 1984, it has emerged as a major hub for undergraduate engineering programs, offering advanced research labs and green campuses.',
    courses: [
      'Computer Science & Engineering',
      'Information Technology',
      'Bio-Medical Engineering',
      'Civil Engineering',
      'Electronics & Communication'
    ],
    placementStats: {
      averagePackage: 920000,
      highestPackage: 4400000,
      placementPercentage: 88,
      topRecruiters: ['Microsoft', 'Cognizant', 'Wipro', 'Infosys', 'Deloitte', 'PwC']
    },
    imageUrl: '/images/colleges/vit.jpg'
  },
  {
    name: 'Manipal Institute of Technology (MIT)',
    location: 'Manipal, Karnataka',
    fees: 425000,
    rating: 4.3,
    overview: 'Manipal Institute of Technology is a constituent institution of Manipal Academy of Higher Education. It offers top-tier student life, state-of-the-art campus infrastructure, and diverse engineering and sciences programs.',
    courses: [
      'Computer Science & Engineering',
      'Aeronautical Engineering',
      'Data Science & Engineering',
      'Mechatronics Engineering',
      'Biotechnology'
    ],
    placementStats: {
      averagePackage: 1250000,
      highestPackage: 5420000,
      placementPercentage: 89,
      topRecruiters: ['Microsoft', 'Dell', 'Capgemini', 'Accenture', 'Schneider Electric', 'HP']
    },
    imageUrl: '/images/colleges/mit.jpg'
  }
];

async function main() {
  console.log('Seeding colleges database...');
  for (const college of colleges) {
    const existing = await prisma.college.findFirst({
      where: { name: college.name }
    });

    if (!existing) {
      await prisma.college.create({
        data: {
          name: college.name,
          location: college.location,
          fees: college.fees,
          rating: college.rating,
          overview: college.overview,
          courses: college.courses,
          placementStats: college.placementStats,
          imageUrl: college.imageUrl
        }
      });
      console.log(`Created college: ${college.name}`);
    } else {
      console.log(`College already exists: ${college.name}`);
    }
  }
  console.log('Seeding finished successfully.');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
