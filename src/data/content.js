export const technology = [
  {
    icon: 'cpu',
    label: 'Silicon',
    title: 'Powerful Processors',
    description:
      'Our in-house SAGAR X1 and A-series silicon pair 3 nm efficiency with a dedicated neural engine for effortless multitasking and on-device AI.',
    stat: '3 nm',
    statLabel: 'SAGAR X1 architecture',
  },
  {
    icon: 'camera',
    label: 'Optics',
    title: 'Professional Cameras',
    description:
      'Precision-ground lenses, sensor-shift OIS and computational colour science turn low light and fast motion into frame-worthy photographs.',
    stat: '50 MP',
    statLabel: 'Quad OIS array',
  },
  {
    icon: 'battery',
    label: 'Endurance',
    title: 'Long-Lasting Batteries',
    description:
      'High-density silicon-carbon cells and adaptive refresh management deliver two-day stamina without compromising on thinness.',
    stat: '6000 mAh',
    statLabel: 'Up to 2 days of use',
  },
  {
    icon: 'display',
    label: 'Visuals',
    title: 'Stunning Displays',
    description:
      'LTPO AMOLED panels with 1–144 Hz adaptation, 3000-nit peak brightness and factory-calibrated colour for true-to-life detail.',
    stat: '2K',
    statLabel: '144 Hz LTPO AMOLED',
  },
  {
    icon: 'zap',
    label: 'Energy',
    title: 'Fast Charging',
    description:
      '100W GaN SuperCharge and 80W magnetic wireless charging take you from empty to ready before your coffee cools.',
    stat: '0–60%',
    statLabel: 'In just 18 minutes',
  },
  {
    icon: 'shield',
    label: 'Privacy',
    title: 'Advanced Security',
    description:
      'Ultrasonic biometrics, an isolated hardware Secure Vault and seven years of encrypted OS updates keep your world yours.',
    stat: '7 yrs',
    statLabel: 'Secure OS updates',
  },
]

// Clearly labelled sample testimonials until verified customer reviews are connected.
export const testimonials = [
  {
    name: 'Aarav Mehta',
    location: 'Mumbai, Maharashtra',
    device: 'SAGAR Ultra',
    rating: 5,
    initials: 'AM',
    avatarGradient: 'linear-gradient(135deg, #246BFD, #8055FF)',
    quote:
      'The camera system genuinely rivals dedicated gear. Low-light shots come out clean and the display is the best I have ever used in sunlight.',
  },
  {
    name: 'Priya Nair',
    location: 'Bengaluru, Karnataka',
    device: 'SAGAR S1 Pro',
    rating: 5,
    initials: 'PN',
    avatarGradient: 'linear-gradient(135deg, #8055FF, #E06BBF)',
    quote:
      'Two days of heavy use on a single charge, and SagarOS feels remarkably clean. The titanium finish looks and feels like a much pricier phone.',
  },
  {
    name: 'Rohan Kapoor',
    location: 'New Delhi, Delhi',
    device: 'SAGAR S1',
    rating: 5,
    initials: 'RK',
    avatarGradient: 'linear-gradient(135deg, #1E90FF, #00C2A8)',
    quote:
      'Everything about the S1 feels considered — the weight, the 120 Hz scroll, the fast charging. Easily the most polished phone in its segment.',
  },
  {
    name: 'Ananya Iyer',
    location: 'Chennai, Tamil Nadu',
    device: 'SAGAR Neo',
    rating: 4,
    initials: 'AI',
    avatarGradient: 'linear-gradient(135deg, #FF8A5B, #8055FF)',
    quote:
      'The Neo gives you a flagship-feeling display and a battery that just refuses to quit. Fantastic value for students and creators alike.',
  },
  {
    name: 'Kabir Sharma',
    location: 'Pune, Maharashtra',
    device: 'SAGAR Ultra',
    rating: 5,
    initials: 'KS',
    avatarGradient: 'linear-gradient(135deg, #246BFD, #00C2A8)',
    quote:
      'From unboxing to daily performance, SAGAR feels like a brand that sweats the details. The circular camera module is an instant conversation starter.',
  },
]

export const sampleReviewsByProduct = {
  'sagar-s1': [
    { author: 'Devansh R.', rating: 5, date: '12 Nov 2026', title: 'Superb all-rounder', body: 'Smooth 120 Hz display, reliable battery and a clean interface. Great value at this price.', verified: false },
    { author: 'Meera S.', rating: 5, date: '28 Oct 2026', title: 'Feels premium', body: 'The matte finish resists fingerprints and the camera captures crisp daylight shots.', verified: false },
    { author: 'Arjun P.', rating: 4, date: '09 Oct 2026', title: 'Fast and dependable', body: 'Charges quickly and stays cool during gaming. Would love more colour options.', verified: false },
  ],
  'sagar-s1-pro': [
    { author: 'Nikhil V.', rating: 5, date: '02 Dec 2026', title: 'Creator dream', body: 'The 3× telephoto lens is genuinely useful and colour consistency across lenses is impressive.', verified: false },
    { author: 'Sana K.', rating: 5, date: '19 Nov 2026', title: 'Best display I have owned', body: 'Bright, sharp and effortless on the eyes. Battery easily lasts a full day of heavy use.', verified: false },
  ],
  'sagar-ultra': [
    { author: 'Vikram A.', rating: 5, date: '15 Dec 2026', title: 'True flagship', body: 'Build quality, camera depth and sustained performance are top tier. Worth every rupee.', verified: false },
    { author: 'Ishita G.', rating: 5, date: '30 Nov 2026', title: 'Photography upgraded', body: 'Low light and portraits look extraordinary straight out of the camera.', verified: false },
  ],
  'sagar-neo': [
    { author: 'Riya T.', rating: 5, date: '08 Dec 2026', title: 'Battery monster', body: 'Easily two days on one charge and the screen is vibrant. Perfect first 5G phone.', verified: false },
    { author: 'Harsh M.', rating: 4, date: '21 Nov 2026', title: 'Great value', body: 'Clean software and snappy performance for the price.', verified: false },
  ],
}
