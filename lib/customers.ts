import { Customer, CustomerStats } from '@/types';

export const customers: Customer[] = [
  {
    id: 'c1',
    name: 'Kasun Perera',
    phone: '+94 77 123 4567',
    email: 'kasun.perera@gmail.com',
    purchaseDate: '2026-05-12',
    phoneModel: 'iPhone 15 Pro',
    amount: 345000,
    status: 'Delivered',
    district: 'Colombo 3'
  },
  {
    id: 'c2',
    name: 'Nilakshi Fernando',
    phone: '+94 71 854 3912',
    email: 'nilakshi.f@yahoo.com',
    purchaseDate: '2026-06-02',
    phoneModel: 'Galaxy S24 Ultra',
    amount: 385000,
    status: 'Delivered',
    district: 'Colombo 7'
  },
  {
    id: 'c3',
    name: 'Dilani Silva',
    phone: '+94 76 998 1234',
    email: 'dilani.silva94@gmail.com',
    purchaseDate: '2026-06-14',
    phoneModel: 'Xiaomi 14',
    amount: 245000,
    status: 'Processing',
    district: 'Mount Lavinia'
  },
  {
    id: 'c4',
    name: 'Chamara Jayasinghe',
    phone: '+94 72 445 6678',
    email: 'chamara.j@hotmail.com',
    purchaseDate: '2026-06-16',
    phoneModel: 'Galaxy A55 5G',
    amount: 138000,
    status: 'Pending',
    district: 'Nugegoda'
  },
  {
    id: 'c5',
    name: 'Ruvini Alwis',
    phone: '+94 77 232 4545',
    email: 'ruvini.alwis@gmail.com',
    purchaseDate: '2026-04-20',
    phoneModel: 'iPhone 14',
    amount: 225000,
    status: 'Delivered',
    district: 'Moratuwa'
  },
  {
    id: 'c6',
    name: 'Roshan Gunawardena',
    phone: '+94 70 332 1190',
    email: 'roshan.gun@gmail.com',
    purchaseDate: '2026-05-18',
    phoneModel: '12 Pro+ 5G',
    amount: 125000,
    status: 'Delivered',
    district: 'Dehiwala'
  },
  {
    id: 'c7',
    name: 'Priyantha Bandara',
    phone: '+94 77 778 8899',
    email: 'priyantha.bandara@gmail.com',
    purchaseDate: '2026-05-28',
    phoneModel: 'Redmi Note 13 Pro 5G',
    amount: 98000,
    status: 'Delivered',
    district: 'Battaramulla'
  },
  {
    id: 'c8',
    name: 'Suresh Kumar',
    phone: '+94 75 432 9876',
    email: 'sureshkumar@gmail.com',
    purchaseDate: '2026-06-10',
    phoneModel: 'iPhone 15 Pro',
    amount: 345000,
    status: 'Processing',
    district: 'Wellawatte'
  },
  {
    id: 'c9',
    name: 'Fathima Rizan',
    phone: '+94 77 567 1234',
    email: 'fathima.rizan@outlook.com',
    purchaseDate: '2026-06-11',
    phoneModel: 'Reno 11 Pro',
    amount: 155000,
    status: 'Delivered',
    district: 'Colombo 10'
  },
  {
    id: 'c10',
    name: 'Thilina Herath',
    phone: '+94 71 223 3445',
    email: 'thilina.herath90@gmail.com',
    purchaseDate: '2026-03-15',
    phoneModel: 'Galaxy S24 Ultra',
    amount: 385000,
    status: 'Delivered',
    district: 'Kottawa'
  },
  {
    id: 'c11',
    name: 'Imesha Wickramasinghe',
    phone: '+94 76 112 2334',
    email: 'imesha.wick@gmail.com',
    purchaseDate: '2026-04-05',
    phoneModel: 'Xiaomi 14',
    amount: 245000,
    status: 'Delivered',
    district: 'Rajagiriya'
  },
  {
    id: 'c12',
    name: 'Sandun Senanayake',
    phone: '+94 77 889 9001',
    email: 's.senanayake@yahoo.com',
    purchaseDate: '2026-06-05',
    phoneModel: 'Galaxy A55 5G',
    amount: 138000,
    status: 'Delivered',
    district: 'Colombo 5'
  },
  {
    id: 'c13',
    name: 'Dinuka de Silva',
    phone: '+94 72 334 4556',
    email: 'dinukads@gmail.com',
    purchaseDate: '2026-06-15',
    phoneModel: 'Redmi Note 13 Pro 5G',
    amount: 98000,
    status: 'Pending',
    district: 'Panadura'
  },
  {
    id: 'c14',
    name: 'Anura Ranasinghe',
    phone: '+94 77 445 5667',
    email: 'anura.ranasinghe@hotmail.com',
    purchaseDate: '2026-05-01',
    phoneModel: 'iPhone 14',
    amount: 225000,
    status: 'Delivered',
    district: 'Colombo 4'
  },
  {
    id: 'c15',
    name: 'Chathurika Jayawardena',
    phone: '+94 71 998 8776',
    email: 'chathurika.j@gmail.com',
    purchaseDate: '2026-05-22',
    phoneModel: '12 Pro+ 5G',
    amount: 125000,
    status: 'Delivered',
    district: 'Kelaniya'
  },
  {
    id: 'c16',
    name: 'Mohamed Aslam',
    phone: '+94 77 665 4321',
    email: 'aslam.med@gmail.com',
    purchaseDate: '2026-06-12',
    phoneModel: 'iPhone 15 Pro',
    amount: 345000,
    status: 'Delivered',
    district: 'Colombo 12'
  },
  {
    id: 'c17',
    name: 'Sajith Premachandra',
    phone: '+94 70 445 1212',
    email: 'sajith.p@outlook.com',
    purchaseDate: '2026-04-14',
    phoneModel: 'Reno 11 Pro',
    amount: 155000,
    status: 'Delivered',
    district: 'Malabe'
  },
  {
    id: 'c18',
    name: 'Nadeesha Karunaratne',
    phone: '+94 76 889 1234',
    email: 'nadeesha.k@gmail.com',
    purchaseDate: '2026-05-09',
    phoneModel: 'Galaxy A55 5G',
    amount: 138000,
    status: 'Delivered',
    district: 'Maharagama'
  },
  {
    id: 'c19',
    name: 'Udaya Gammanpila',
    phone: '+94 77 111 2223',
    email: 'udaya.gamp@gmail.com',
    purchaseDate: '2026-06-08',
    phoneModel: 'Galaxy S24 Ultra',
    amount: 385000,
    status: 'Processing',
    district: 'Colombo 7'
  },
  {
    id: 'c20',
    name: 'Harsha de Silva',
    phone: '+94 77 333 4445',
    email: 'harsha.desilva@parliament.lk',
    purchaseDate: '2026-06-13',
    phoneModel: 'Xiaomi 14',
    amount: 245000,
    status: 'Delivered',
    district: 'Kotte'
  },
  {
    id: 'c21',
    name: 'Kavindi Weerasinghe',
    phone: '+94 71 555 6667',
    email: 'kavindi.weera@gmail.com',
    purchaseDate: '2026-05-05',
    phoneModel: 'iPhone 14',
    amount: 225000,
    status: 'Delivered',
    district: 'Narahenpita'
  },
  {
    id: 'c22',
    name: 'Manuka Wijesinghe',
    phone: '+94 72 777 8889',
    email: 'manuka.wije@gmail.com',
    purchaseDate: '2026-06-01',
    phoneModel: 'Redmi Note 13 Pro 5G',
    amount: 98000,
    status: 'Delivered',
    district: 'Kirulapone'
  },
  {
    id: 'c23',
    name: 'Shankar Krishnakumar',
    phone: '+94 75 888 9990',
    email: 'shankar.k@live.com',
    purchaseDate: '2026-06-04',
    phoneModel: 'Galaxy S24 Ultra',
    amount: 385000,
    status: 'Delivered',
    district: 'Wellawatte'
  },
  {
    id: 'c24',
    name: 'Mahela Jayawardene',
    phone: '+94 77 242 4242',
    email: 'mahela.j@cricket.lk',
    purchaseDate: '2026-06-16',
    phoneModel: 'iPhone 15 Pro',
    amount: 345000,
    status: 'Processing',
    district: 'Colombo 7'
  },
  {
    id: 'c25',
    name: 'Kumar Sangakkara',
    phone: '+94 77 151 5151',
    email: 'kumar.sanga@lords.world',
    purchaseDate: '2026-06-15',
    phoneModel: 'Galaxy S24 Ultra',
    amount: 385000,
    status: 'Delivered',
    district: 'Colombo 3'
  }
];

export function getCustomerStats(): CustomerStats {
  const totalCustomers = customers.length;
  // Let's assume current month is June (2026-06)
  const activeThisMonth = customers.filter(c => c.purchaseDate.startsWith('2026-06')).length;
  const totalRevenue = customers.reduce((acc, curr) => acc + curr.amount, 0);
  const averageOrderValue = Math.round(totalRevenue / totalCustomers);

  return {
    totalCustomers,
    activeThisMonth,
    totalRevenue,
    averageOrderValue
  };
}

export function searchCustomers(query: string): Customer[] {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) {
    return customers;
  }
  return customers.filter(c => 
    c.name.toLowerCase().includes(normalizedQuery) ||
    c.phoneModel.toLowerCase().includes(normalizedQuery) ||
    c.email.toLowerCase().includes(normalizedQuery) ||
    c.phone.includes(normalizedQuery) ||
    c.district.toLowerCase().includes(normalizedQuery)
  );
}
