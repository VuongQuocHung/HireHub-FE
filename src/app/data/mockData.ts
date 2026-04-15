export const mockCompanies = [
  {
    id: '1',
    name: 'LG Electronics Development Vietnam (LGEDV)',
    image: '/assets/images/demo-cong-ty-1.png',
    city: 'Ho Chi Minh',
    jobs: 5,
  },
  {
    id: '2',
    name: 'FPT Software',
    image: '/assets/images/demo-cong-ty-1.png',
    city: 'Ha Noi',
    jobs: 12,
  },
  {
    id: '3',
    name: 'VNPT',
    image: '/assets/images/demo-cong-ty-1.png',
    city: 'Ha Noi',
    jobs: 3,
  },
];

export const mockJobs = [
  {
    id: '1',
    title: 'Frontend Engineer (ReactJS)',
    company: 'LG CNS Việt Nam',
    salary: '1.000$ - 1.500$',
    level: 'Fresher',
    workingForm: 'Tại văn phòng',
    location: 'Ha Noi',
    image: '/assets/images/card-bg.svg',
    tags: ['ReactJS', 'NextJS', 'Javascript'],
  },
  {
    id: '2',
    title: 'Backend Engineer (NodeJS)',
    company: 'FPT Software',
    salary: '1.500$ - 2.000$',
    level: 'Junior',
    workingForm: 'Tại văn phòng',
    location: 'Ho Chi Minh',
    image: '/assets/images/card-bg.svg',
    tags: ['NodeJS', 'Express', 'MongoDB'],
  },
];

export const mockCVs = [
  {
    id: '1',
    name: 'Lê Văn A',
    email: 'levana@gmail.com',
    phone: '0123456789',
    jobTitle: 'Frontend Engineer (ReactJS)',
    expectedSalary: '1.000$ - 1.500$',
    status: 'Chưa duyệt',
    pdf: '/assets/pdf/bai-53.pdf',
  },
];

export default { mockCompanies, mockJobs, mockCVs };
