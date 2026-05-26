import { EventModel, OrganizerModel, ActivityModel, ModeratorProfile } from './types';

export const CURRENT_MODERATOR: ModeratorProfile = {
  id: 'MOD-8829-X',
  name: 'Alice',
  fullName: 'Moderator Alice',
  dob: '1994-08-12',
  email: 'alice@eventhub.local',
  phone: '+1 (555) 019-3821',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
  role: 'Sr. Moderator'
};

export const INITIAL_EVENTS: EventModel[] = [
  {
    id: '#EV-1001',
    title: 'Neon Night Music Festival',
    organizer: 'Sungha Company',
    startTime: '19:00',
    dateFormatted: 'Oct 24, 2026',
    status: 'PENDING',
    category: 'Live Music',
    interestedCount: '2.4k',
    detailDescription: 'Experience the ultimate nocturnal soundscape at the Neon Night Music Festival. This year, we\'re transforming the industrial docks into a sprawling neon-lit playground for electronic music enthusiasts. Featuring a hand-picked lineup of international synth-wave artists and underground techno masters.\n\nExpect state-of-the-art spatial audio, interactive light installations, and an atmosphere that blurs the line between digital reality and pure sonic energy. This is a 21+ event. IDs will be checked at the entrance.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUaAxu7oyMkLbu-DydF8DebK-vMPVKfepytE3QxLjguKcTxEnQaQqj90szLOFPF0fabuexUbi_6TBvTvUxlAb8d2_VmoEtIu2Qi3DxNBv-0taeKE3tRt6BbLHocuNEz4iQkGKRz3PLrRPmChUc2OTzkMhB5_zFNAvtrQD2dvAfegIn4VrJDCe55CC6tw8CxYciO_cpeExMZy2pKVNLhjD9SP4wywUqEtqpJYEjby9Ai5FVQHehZuob7eLkfWxem8syKKg8Cpazt4s',
    doorsOpen: '18:00',
    duration: '8 Hours',
    venueName: 'Cyber Docklands',
    venueAddress: '404 Neon Blvd, District 9, Metropolis',
    venueMaxCapacity: '5,000 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'VIP EXPERIENCE',
        description: 'Access to Neon Lounge + Free Drinks',
        price: 149,
        leftCount: '250 Left'
      },
      {
        tierName: 'STANDARD ENTRY',
        description: 'General Admission access',
        price: 59,
        leftCount: 'Unlimited'
      }
    ]
  },
  {
    id: '#EV-1002',
    title: 'Cyber Beats Expo',
    organizer: 'TechNoir Ent',
    startTime: '22:00',
    dateFormatted: 'Oct 30, 2026',
    status: 'APPROVED',
    category: 'Exhibition',
    interestedCount: '1.2k',
    detailDescription: 'A sophisticated electronic dance music expo featuring sleek, minimalist technology booths with glowing edge-lit panels. The lighting is a deep midnight blue with sharp fuchsia accents. The environment is futuristic and professional, capturing a corporate yet high-energy tech expo aesthetic. Cinematic lighting creates long shadows and highlights metallic textures.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1Ao87SXheBKx1Y4N_wlPds2-8-yPBKJg6YxVunsB5t5vSrv4TTM0tHeVYYEuhzBGy24MyDPW6r52qDcjAGo3jauXgLimCNNnj0hgJnFgZ15KECr_TnKsnwNCDyO5lafqPSmRTl3fZdgFXZa6wNomaSPUwSTvAaW1AIpw_zzl7XFzOYwE0hmXXPB8Y3IxnmuLTAwNiiGmYEEVPEri5kk70fKQbKAel75z3o0KO4oHLey9UFd_O9pGqowRuh9N2m9iGAi7be-fpVn0',
    doorsOpen: '21:00',
    duration: '6 Hours',
    venueName: 'Neo Arena',
    venueAddress: '101 Cyber Expressway, sector 4',
    venueMaxCapacity: '3,500 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'EXPO PASS',
        description: 'Complete floor access',
        price: 35,
        leftCount: 'Unlimited'
      },
      {
        tierName: 'VIP ROUNDTABLE',
        description: 'Panels & speaker meetups',
        price: 120,
        leftCount: '45 Left'
      }
    ]
  },
  {
    id: '#EV-1005',
    title: 'Skyline Echoes Session',
    organizer: 'Lumina Events',
    startTime: '21:30',
    dateFormatted: 'Nov 05, 2026',
    status: 'REJECTED',
    category: 'Rooftop Lounge',
    interestedCount: '850',
    detailDescription: 'A moody rooftop party at sunset overlooking a futuristic cityscape. The sky is a deep purple and orange, reflecting off glass surfaces. People are socializing around a glowing bar with neon fuchsia lighting. The overall mood is upscale, exclusive, and technologically advanced, with a heavy emphasis on atmospheric depth and nocturnal elegance.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBaPcz4hP_LknDI-rHECX_XruTBg_kkjxjIJSuQgpOUmVFim9LWuLiP8AdLbzRrrkS4PIYRMWFFQu0dP2-vN2ogqP68PZ6LneaWawBhONjFwrj5b1WdXpOdcFQthNc6Qmum_1HUG4sww0C9cPF4HV5SI7KV0bmgqVdihaoGrgfRBQlNZOjMdZVu6oTKcVmLZMcc7NaNmZb-ZoxjVgSy9XI7c9dEMQqoX5KKxfH3mcIB2CBWwvApdzJ4im707gFLLYVG7-rRD0pDCc',
    doorsOpen: '20:30',
    duration: '5 Hours',
    venueName: 'Lumina Sky Terrace',
    venueAddress: '99 Cloud Ninth Ave, Penthouse',
    venueMaxCapacity: '800 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'SILVER COUCH',
        description: 'Standard Entry + 1 Cocktail',
        price: 45,
        leftCount: '12 Left'
      },
      {
        tierName: 'GOLD TAB',
        description: 'Premium Table Reservation',
        price: 250,
        leftCount: '4 Left'
      }
    ]
  },
  {
    id: '#EV-1009',
    title: 'Basement Bass Collective',
    organizer: 'Underground Ltd',
    startTime: '23:00',
    dateFormatted: 'Nov 12, 2026',
    status: 'PENDING',
    category: 'Club Event',
    interestedCount: '1.8k',
    detailDescription: 'Close-up of high-tech DJ decks in a dark studio illuminated by rhythmic fuchsia and purple LED strips. The aesthetic is extremely modern and clean, with a focus on tactile buttons and glowing interfaces. The lighting is soft but vibrant, creating a professional yet energetic atmosphere associated with high-end music production and event management.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpbLRQrv1gzbWpLllOJIlA7iRqx0Cy_23Dly7k7hWGeBrMZpmfGccdGLnwvMjbNo6_eOAGXl00TJXWdp9vwk6qnUyPorKMi5yh5ASFDM4A3e7DUPuSyRZl6XrJjiOZfEq23kWpMPCLBfuxkl_cMv1yrs5r9tUuUXAsikxIJviFSTg_jx_DdQENcEUFpG-oe1hyA_PiJYw15iW2o2hEkzuSYqrxCBDRRLVo1dh0CbiTM4S54CRuALGf67GaY1RSkZlDRhnsNyozlAs',
    doorsOpen: '22:30',
    duration: '7 Hours',
    venueName: 'The Sub-Level Void',
    venueAddress: 'Subbasement B3, 12 Tech Alley',
    venueMaxCapacity: '1,200 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'VOID PASS',
        description: 'General Admission',
        price: 50,
        leftCount: 'Unlimited'
      }
    ]
  },
  {
    id: '#EV-1012',
    title: 'Neon Nights Rave: Tokyo Edition',
    organizer: 'CyberPulse Ent.',
    startTime: '20:00',
    dateFormatted: 'Nov 18, 2026',
    status: 'PENDING',
    category: 'Rave Music',
    interestedCount: '3.1k',
    detailDescription: 'A high-energy, vibrant night-time music festival shot from a distance, featuring massive neon light structures, laser beams cutting through a dark sky, and a dense, silhouetted crowd. The colors are dominated by electric purples and hot pinks, creating a cinematic and atmospheric vibe for an event listing.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeZNLB0MO869JWCP27fwizrOynkhghxL4k0SeRM2lg2K5twTOVol5oWs8mt4j7xU8etcv6F8T-Xo-zH3KGRfN32cu_ORcnW40eyzIv2uCooAO9gEhLSWlofTK5DXT0mXnw00RYnX0ZfvPw89a9oBq4vPLjM7hUB-1MzQa3njXa9TXnV3UVYQ_rPZkVnT2gMND3IBy9J8eBtjSVrVS-fgbsGKzsWIqaqnsfdBQK4XI7Ha8WlsRmLnxSfDJP8XTUKbUA_a8kH8DnD4A',
    doorsOpen: '19:30',
    duration: '9 Hours',
    venueName: 'Tokyo Neo Dome',
    venueAddress: 'Chiyoda Science Core, Cyber Tokyo',
    venueMaxCapacity: '12,000 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'GEN GA',
        description: 'Main Arena access',
        price: 60,
        leftCount: 'Unlimited'
      },
      {
        tierName: 'VVIP SUITE',
        description: 'Stage viewing balcony + open bar',
        price: 320,
        leftCount: '50 Left'
      }
    ]
  },
  {
    id: '#EV-1015',
    title: 'FutureTech Summit 2026',
    organizer: 'Vortex Global',
    startTime: '09:00',
    dateFormatted: 'Nov 24, 2026',
    status: 'APPROVED',
    category: 'Conference',
    interestedCount: '4.5k',
    detailDescription: 'A sleek, modern technology conference hall with rows of contemporary seating and a large digital screen displaying abstract data visualizations in shades of fuchsia and dark slate. The lighting is sophisticated and moody, perfectly capturing the futuristic command center aesthetic of EventHub.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUfQc4bTSmWiGtzq380J79iiKTJolD2mcLJ9hiUuWI6qzC5eNQm98osHsF25lhn0dH0nA4mFYNYjAD2TzWK_d_WZWYKJ8PDNapKj1Br1BCmpaahwAlNGsjmeJBo1hgJ7B-oMP8SiJyjFswYxkv2OKLAC1TxZ1iU4YLFTG3yg4KyNrTZTaFR3fWkZvAgnWFLpbkkMh-yXIxqMfQ7ijmqTY09n3tlEhVks0NK-_Fnho-fEwZDWk7BeqJat3BJTA9Vgp24dnchoydATM',
    doorsOpen: '08:30',
    duration: '10 Hours',
    venueName: 'Vortex Tech Center',
    venueAddress: '99 Innovation Boulevard, District 3',
    venueMaxCapacity: '2,500 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'REGULAR TICKET',
        description: 'Keynotes & Exhibition floor',
        price: 199,
        leftCount: '180 Left'
      },
      {
        tierName: 'ALL-ACCESS VIP',
        description: 'Private lunch + Speaker slides + workshops',
        price: 499,
        leftCount: '80 Left'
      }
    ]
  },
  {
    id: '#EV-1018',
    title: 'Underground Bites Festival',
    organizer: 'Gourmet Syndicate',
    startTime: '18:00',
    dateFormatted: 'Nov 29, 2026',
    status: 'REJECTED',
    category: 'Food Event',
    interestedCount: '2.0k',
    detailDescription: 'Close-up of vibrant street food festival at night, with blurred neon signs in the background and steam rising from outdoor cooking stalls. The scene is rich with textures and high-contrast lighting, emphasizing deep blacks and glowing pink-purple accents typical of the EventHub brand style.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBygPSBWm_RW-mQSs-Ta6-ZSOEVLfGn8chrg-43Oz9Z3t-BK0iNz3Pih9PE_PddIHGOHv0wmxf_NssYp_NMBjsaN2_YsIiKAHRgzGzDV3wsbAYyCl6CsvCz3MrT4czwbUWsXNvYnBeIDYhCW80SZ0rqlGZIgJlUYaAiX23Fc3Zb7dlN7J4Ax7qMQ4dDW52cNrYmUDxXSa7STMlvExLBGTYtROwFyoSDeaU45O0cO-9_oOlOtTY74cIw6sh-EaA1dv4CGAzRLQR2Z2w',
    doorsOpen: '17:30',
    duration: '5 Hours',
    venueName: 'The neon Alleyways',
    venueAddress: 'Sector G, Streets 23-28',
    venueMaxCapacity: '4,000 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'TASTER CARD',
        description: 'Includes 5 coupons',
        price: 25,
        leftCount: 'Unlimited'
      }
    ]
  },
  {
    id: '#EV-1021',
    title: 'Hologram Fashion Week',
    organizer: 'Prism Models',
    startTime: '20:30',
    dateFormatted: 'Dec 05, 2026',
    status: 'PENDING',
    category: 'Fashion',
    interestedCount: '950',
    detailDescription: 'A preview of high-fashion designs mapped onto state-of-the-art interactive holograms. Experience next-gen textile simulations that shimmer and morph as artificial intelligence models walk down a runway of pure, dynamic light. A glamorous networking event follows.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUaAxu7oyMkLbu-DydF8DebK-vMPVKfepytE3QxLjguKcTxEnQaQqj90szLOFPF0fabuexUbi_6TBvTvUxlAb8d2_VmoEtIu2Qi3DxNBv-0taeKE3tRt6BbLHocuNEz4iQkGKRz3PLrRPmChUc2OTzkMhB5_zFNAvtrQD2dvAfegIn4VrJDCe55CC6tw8CxYciO_cpeExMZy2pKVNLhjD9SP4wywUqEtqpJYEjby9Ai5FVQHehZuob7eLkfWxem8syKKg8Cpazt4s',
    doorsOpen: '19:45',
    duration: '4 Hours',
    venueName: 'The Prism Pavilion',
    venueAddress: '15 Runway Plaza, Sector 12',
    venueMaxCapacity: '1,500 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'FIRST ROW SEAT',
        description: 'First row seat + VIP Giftbox',
        price: 245,
        leftCount: '15 Left'
      },
      {
        tierName: 'GALLERY STAND',
        description: 'General balcony perspective',
        price: 75,
        leftCount: '100 Left'
      }
    ]
  },
  {
    id: '#EV-1024',
    title: 'Retro Arcade Retro-fit',
    organizer: '8-bit Club',
    startTime: '14:00',
    dateFormatted: 'Dec 12, 2026',
    status: 'APPROVED',
    category: 'Gaming',
    interestedCount: '1.5k',
    detailDescription: 'The ultimate gaming nostalgia celebration. Local game collectors are bringing custom cabinets, retro consoles, sound chip synthesizers, and vintage computer systems for an all-night local-area play fest. Includes classic tournament brackets and pizza buffet!',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1Ao87SXheBKx1Y4N_wlPds2-8-yPBKJg6YxVunsB5t5vSrv4TTM0tHeVYYEuhzBGy24MyDPW6r52qDcjAGo3jauXgLimCNNnj0hgJnFgZ15KECr_TnKsnwNCDyO5lafqPSmRTl3fZdgFXZa6wNomaSPUwSTvAaW1AIpw_zzl7XFzOYwE0hmXXPB8Y3IxnmuLTAwNiiGmYEEVPEri5kk70fKQbKAel75z3o0KO4oHLey9UFd_O9pGqowRuh9N2m9iGAi7be-fpVn0',
    doorsOpen: '13:00',
    duration: '12 Hours',
    venueName: 'The Retrocade',
    venueAddress: '23 Memory Lane, District 1',
    venueMaxCapacity: '600 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'ALL-DAY CHIP',
        description: 'Unlimited tokens and buffet',
        price: 30,
        leftCount: 'Unlimited'
      }
    ]
  },
  {
    id: '#EV-1027',
    title: 'Ambient Waves Planetarium Study',
    organizer: 'Atmosphere Labs',
    startTime: '22:30',
    dateFormatted: 'Dec 18, 2026',
    status: 'PENDING',
    category: 'Ambient Music',
    interestedCount: '620',
    detailDescription: 'Immersive modular synthesizer performance projected onto a 360-degree high-definition planetarium dome. Drift through stellar configurations, dark nebulae, and mathematical fractals rendered in absolute high-density. Cozy floor pillows are provided.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBaPcz4hP_LknDI-rHECX_XruTBg_kkjxjIJSuQgpOUmVFim9LWuLiP8AdLbzRrrkS4PIYRMWFFQu0dP2-vN2ogqP68PZ6LneaWawBhONjFwrj5b1WdXpOdcFQthNc6Qmum_1HUG4sww0C9cPF4HV5SI7KV0bmgqVdihaoGrgfRBQlNZOjMdZVu6oTKcVmLZMcc7NaNmZb-ZoxjVgSy9XI7c9dEMQqoX5KKxfH3mcIB2CBWwvApdzJ4im707gFLLYVG7-rRD0pDCc',
    doorsOpen: '22:00',
    duration: '3.5 Hours',
    venueName: 'Omniverse Planetarium',
    venueAddress: 'Science Plaza 3, sector 2',
    venueMaxCapacity: '300 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'DOME PILLOW',
        description: 'Centered floor seating + herbal elixir',
        price: 55,
        leftCount: '45 Left'
      },
      {
        tierName: 'PERIMETER CHAIR',
        description: 'Standard comfortable theater seat',
        price: 35,
        leftCount: '120 Left'
      }
    ]
  },
  {
    id: '#EV-1030',
    title: 'Cyberpunk Synthesizer Live Jam',
    organizer: 'Voltage Guild',
    startTime: '23:30',
    dateFormatted: 'Dec 24, 2026',
    status: 'APPROVED',
    category: 'Live Electronic',
    interestedCount: '1.1k',
    detailDescription: 'Witness high-voltage hardware synthesizer rigs patched and performed completely live by top hackers and keytarists. No laptops, no pre-saved sequences—completely custom analogue waves generated in the physical dimension. High energy, dark, visual-heavy.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpbLRQrv1gzbWpLllOJIlA7iRqx0Cy_23Dly7k7hWGeBrMZpmfGccdGLnwvMjbNo6_eOAGXl00TJXWdp9vwk6qnUyPorKMi5yh5ASFDM4A3e7DUPuSyRZl6XrJjiOZfEq23kWpMPCLBfuxkl_cMv1yrs5r9tUuUXAsikxIJviFSTg_jx_DdQENcEUFpG-oe1hyA_PiJYw15iW2o2hEkzuSYqrxCBDRRLVo1dh0CbiTM4S54CRuALGf67GaY1RSkZlDRhnsNyozlAs',
    doorsOpen: '23:00',
    duration: '6 Hours',
    venueName: 'The Voltage Grid',
    venueAddress: 'Warehouse 9B, Terminal Wharf',
    venueMaxCapacity: '800 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'GRID ENTRY',
        description: 'Standing core access',
        price: 40,
        leftCount: 'Unlimited'
      }
    ]
  },
  {
    id: '#EV-1033',
    title: 'Acoustic Cyber Acoustic Night',
    organizer: 'Folktronica Inc',
    startTime: '19:00',
    dateFormatted: 'Dec 31, 2026',
    status: 'APPROVED',
    category: 'Folktronica',
    interestedCount: '450',
    detailDescription: 'A unique synthesis of organic acoustic instrumentation (violin, woodwinds, cello) with subtle real-time digital granular synthesizers. Celebrated inside a highly architectural, glass structure, giving you perfect views of the city midnight laser show.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUaAxu7oyMkLbu-DydF8DebK-vMPVKfepytE3QxLjguKcTxEnQaQqj90szLOFPF0fabuexUbi_6TBvTvUxlAb8d2_VmoEtIu2Qi3DxNBv-0taeKE3tRt6BbLHocuNEz4iQkGKRz3PLrRPmChUc2OTzkMhB5_zFNAvtrQD2dvAfegIn4VrJDCe55CC6tw8CxYciO_cpeExMZy2pKVNLhjD9SP4wywUqEtqpJYEjby9Ai5FVQHehZuob7eLkfWxem8syKKg8Cpazt4s',
    doorsOpen: '18:15',
    duration: '5 Hours',
    venueName: 'The Solarium Conservatory',
    venueAddress: '43 Crystal Dome Blvd',
    venueMaxCapacity: '500 Persons',
    venueMapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M',
    tickets: [
      {
        tierName: 'CONSERVATORY CHAIR',
        description: 'Assigned seating + champagne toast',
        price: 90,
        leftCount: '15 Left'
      }
    ]
  }
];

export const INITIAL_ORGANIZERS: OrganizerModel[] = [
  {
    id: '#ORG-701',
    name: 'Hyperion Agency',
    tier: 'Enterprise',
    type: 'person',
    status: 'PENDING',
    email: 'admin@hyperion.com',
    appliedDate: 'May 24, 2026',
    fullName: 'Helena Carter',
    phone: '+1 (555) 019-3821',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8EvZ_YIRvB-bOhQk9EdoI9F4CTyi-iY0WOSOLISH3B9VP9VCYUXDcNkxThpvRTO9zYJXBplvjEq0Nk5gTmzuKUl6uIFKzhFeXiOCW4axJYWqYgKXqtm9aBXzuU662CkkofayY5LO3Y0iow46wVGnHx7IkcPyL3i86mL6LZGqboSc9RyAcA9SaXaZl5WMkMVTQaEyPkvDIHebiFbhqEr_cAGCDLQRRG1-YMD6bJf-8hmhUTbTVGU2DEAGggO8U7Gr502WvbqqiYo',
    companyName: 'Hyperion Agency Inc.',
    taxCode: 'TAX-US-9930219',
    bankAccount: 'Chase Bank (Checking) ****9102, Routing: #021000021'
  },
  {
    id: '#ORG-702',
    name: 'VibeCheck Collective',
    tier: 'Individual',
    type: 'storefront',
    status: 'PENDING',
    email: 'hello@vibecheck.io',
    appliedDate: 'May 23, 2026',
    fullName: 'Marcus Vance',
    phone: '+1 (555) 124-9988',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'VibeCheck Collective LLC',
    taxCode: 'TAX-US-1120495',
    bankAccount: 'Wells Fargo (Savings) ****2134, Routing: #121000248'
  },
  {
    id: '#ORG-703',
    name: 'CyberPulse Group',
    tier: 'Premium',
    type: 'storefront',
    status: 'APPROVED',
    email: 'cooperation@cyberpulse.tokyo',
    appliedDate: 'May 10, 2026',
    fullName: 'Kenji Sato',
    phone: '+81 90 1234 5678',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'CyberPulse Group Co.',
    taxCode: 'TAX-JP-8821034',
    bankAccount: 'Sumitomo Mitsui Bank ****6631, Routing: #00091003'
  },
  {
    id: '#ORG-704',
    name: 'Lumina Global Co',
    tier: 'Enterprise',
    type: 'person',
    status: 'APPROVED',
    email: 'partnerships@lumina.global',
    appliedDate: 'May 08, 2026',
    fullName: 'Elena Rostova',
    phone: '+44 20 7946 0958',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8EvZ_YIRvB-bOhQk9EdoI9F4CTyi-iY0WOSOLISH3B9VP9VCYUXDcNkxThpvRTO9zYJXBplvjEq0Nk5gTmzuKUl6uIFKzhFeXiOCW4axJYWqYgKXqtm9aBXzuU662CkkofayY5LO3Y0iow46wVGnHx7IkcPyL3i86mL6LZGqboSc9RyAcA9SaXaZl5WMkMVTQaEyPkvDIHebiFbhqEr_cAGCDLQRRG1-YMD6bJf-8hmhUTbTVGU2DEAGggO8U7Gr502WvbqqiYo',
    companyName: 'Lumina Global Co',
    taxCode: 'TAX-UK-4411290',
    bankAccount: 'Barclays Bank PLC ****5529, Sort Code: 20-00-00'
  },
  {
    id: '#ORG-705',
    name: 'Pulse Events Network',
    tier: 'Premium',
    type: 'storefront',
    status: 'APPROVED',
    email: 'contact@pulsenetwork.com',
    appliedDate: 'May 05, 2026',
    fullName: 'David Miller',
    phone: '+1 (555) 754-0012',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'Pulse Events Network Corp',
    taxCode: 'TAX-US-5510239',
    bankAccount: 'Bank of America ****7748, Routing: #021200025'
  },
  {
    id: '#ORG-706',
    name: 'Gourmet Syndicate',
    tier: 'Standard',
    type: 'storefront',
    status: 'REJECTED',
    email: 'banned-host@gourmet-syn.net',
    appliedDate: 'Apr 28, 2026',
    fullName: 'Sylvester Stark',
    phone: '+1 (555) 998-3331',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'Gourmet Syndicate Ltd',
    taxCode: 'TAX-US-4409382',
    bankAccount: 'CitiBank (Business) ****4219, Routing: #021100023'
  },
  {
    id: '#ORG-707',
    name: 'Metropolis Avant-Garde',
    tier: 'Enterprise',
    type: 'storefront',
    status: 'PENDING',
    email: 'contact@metro-avant.io',
    appliedDate: 'May 25, 2026',
    fullName: 'Amara Sterling',
    phone: '+1 (555) 728-1192',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8EvZ_YIRvB-bOhQk9EdoI9F4CTyi-iY0WOSOLISH3B9VP9VCYUXDcNkxThpvRTO9zYJXBplvjEq0Nk5gTmzuKUl6uIFKzhFeXiOCW4axJYWqYgKXqtm9aBXzuU662CkkofayY5LO3Y0iow46wVGnHx7IkcPyL3i86mL6LZGqboSc9RyAcA9SaXaZl5WMkMVTQaEyPkvDIHebiFbhqEr_cAGCDLQRRG1-YMD6bJf-8hmhUTbTVGU2DEAGggO8U7Gr502WvbqqiYo',
    companyName: 'Metropolis Avant-Garde LLC',
    taxCode: 'TAX-US-7729103',
    bankAccount: 'Capital One ****3820, Routing: #05141209'
  },
  {
    id: '#ORG-708',
    name: 'Sub-Zero Collective',
    tier: 'Premium',
    type: 'person',
    status: 'PENDING',
    email: 'booking@subzero-music.net',
    appliedDate: 'May 25, 2026',
    fullName: 'Sven Lindqvist',
    phone: '+46 8 123 4567',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'Sub-Zero Music Group AB',
    taxCode: 'TAX-SE-8829102',
    bankAccount: 'Swedbank ****4419, Clearing: 8214'
  },
  {
    id: '#ORG-709',
    name: 'Aether Resonance Labs',
    tier: 'Individual',
    type: 'person',
    status: 'PENDING',
    email: 'frequency@aetherlabs.xyz',
    appliedDate: 'May 24, 2026',
    fullName: 'Zephyr Stark',
    phone: '+1 (555) 302-9911',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8EvZ_YIRvB-bOhQk9EdoI9F4CTyi-iY0WOSOLISH3B9VP9VCYUXDcNkxThpvRTO9zYJXBplvjEq0Nk5gTmzuKUl6uIFKzhFeXiOCW4axJYWqYgKXqtm9aBXzuU662CkkofayY5LO3Y0iow46wVGnHx7IkcPyL3i86mL6LZGqboSc9RyAcA9SaXaZl5WMkMVTQaEyPkvDIHebiFbhqEr_cAGCDLQRRG1-YMD6bJf-8hmhUTbTVGU2DEAGggO8U7Gr502WvbqqiYo',
    companyName: 'Aether Frequency Media LLC',
    taxCode: 'TAX-US-5510203',
    bankAccount: 'Silicon Valley Bank ****1102, Routing: #12114039'
  },
  {
    id: '#ORG-710',
    name: 'Gravity Core Events',
    tier: 'Enterprise',
    type: 'storefront',
    status: 'PENDING',
    email: 'press@gravity-core.uk',
    appliedDate: 'May 23, 2026',
    fullName: 'Christian Vance',
    phone: '+44 161 496 0124',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'Gravity Core Promoters Ltd',
    taxCode: 'TAX-UK-7729381',
    bankAccount: 'HSBC Bank PLC ****8821, Sort Code: 40-02-06'
  },
  {
    id: '#ORG-711',
    name: 'Spectra Audio',
    tier: 'Premium',
    type: 'person',
    status: 'PENDING',
    email: 'info@spectra-audio.de',
    appliedDate: 'May 22, 2026',
    fullName: 'Laura Schmidt',
    phone: '+49 30 901820',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8EvZ_YIRvB-bOhQk9EdoI9F4CTyi-iY0WOSOLISH3B9VP9VCYUXDcNkxThpvRTO9zYJXBplvjEq0Nk5gTmzuKUl6uIFKzhFeXiOCW4axJYWqYgKXqtm9aBXzuU662CkkofayY5LO3Y0iow46wVGnHx7IkcPyL3i86mL6LZGqboSc9RyAcA9SaXaZl5WMkMVTQaEyPkvDIHebiFbhqEr_cAGCDLQRRG1-YMD6bJf-8hmhUTbTVGU2DEAGggO8U7Gr502WvbqqiYo',
    companyName: 'Spectra Audio Berlin GmbH',
    taxCode: 'TAX-DE-4410293',
    bankAccount: 'Deutsche Bank ****9920, BLZ: 100 700 24'
  },
  {
    id: '#ORG-712',
    name: 'Nocturnal Circuitry',
    tier: 'Standard',
    type: 'storefront',
    status: 'APPROVED',
    email: 'hello@noct-circuit.fr',
    appliedDate: 'May 18, 2026',
    fullName: 'Jean-Pierre Dubois',
    phone: '+33 1 42 27 78 90',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'Nocturnal Circuitry SAS',
    taxCode: 'TAX-FR-2244192',
    bankAccount: 'Société Générale ****6649, Routing: #30003'
  },
  {
    id: '#ORG-713',
    name: 'Apex Resonance',
    tier: 'Enterprise',
    type: 'person',
    status: 'APPROVED',
    email: 'partners@apexres.sg',
    appliedDate: 'May 15, 2026',
    fullName: 'Loh Wee Kian',
    phone: '+65 6712 3456',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6pV17qc_rLhHUsxBn4btn8V9v9lynHAuayOCLYGDqiGyElG4J6cv8ypRdm2SuZZZG7XnnAYe5J7rccqG6c3j4E2FumWXYMfztVU_eGuQ9On51dIn8Rl_IEHQvio3tyeiDB0qbZdM17UG8gkt1jLz34t_viJezaDQ8w0vq8IDH1fSp4M-o_GAVTRhDvFUWGqHz2V3_c3KTYW9VgnD8l2N4K5F0M3fqNsWbKzARNvcsS769OCmEkYaJDqYb0LjCXaDfll_SyqYeoY',
    companyName: 'Apex Resonance Singapore Pte Ltd',
    taxCode: 'TAX-SG-9910243',
    bankAccount: 'DBS Bank Ltd ****4412, Branch: 003'
  }
];

export const INITIAL_ACTIVITIES: ActivityModel[] = [
  {
    id: 'ACT-001',
    title: 'Neon Nights Rave: Tokyo Edition',
    details: 'Submitted by CyberPulse Ent.',
    timeAgo: '2 mins ago',
    status: 'PENDING',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeZNLB0MO869JWCP27fwizrOynkhghxL4k0SeRM2lg2K5twTOVol5oWs8mt4j7xU8etcv6F8T-Xo-zH3KGRfN32cu_ORcnW40eyzIv2uCooAO9gEhLSWlofTK5DXT0mXnw00RYnX0ZfvPw89a9oBq4vPLjM7hUB-1MzQa3njXa9TXnV3UVYQ_rPZkVnT2gMND3IBy9J8eBtjSVrVS-fgbsGKzsWIqaqnsfdBQK4XI7Ha8WlsRmLnxSfDJP8XTUKbUA_a8kH8DnD4A'
  },
  {
    id: 'ACT-002',
    title: 'FutureTech Summit 2024',
    details: 'Approved by Auto-Moderator',
    timeAgo: '15 mins ago',
    status: 'APPROVED',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUfQc4bTSmWiGtzq380J79iiKTJolD2mcLJ9hiUuWI6qzC5eNQm98osHsF25lhn0dH0nA4mFYNYjAD2TzWK_d_WZWYKJ8PDNapKj1Br1BCmpaahwAlNGsjmeJBo1hgJ7B-oMP8SiJyjFswYxkv2OKLAC1TxZ1iU4YLFTG3yg4KyNrTZTaFR3fWkZvAgnWFLpbkkMh-yXIxqMfQ7ijmqTY09n3tlEhVks0NK-_Fnho-fEwZDWk7BeqJat3BJTA9Vgp24dnchoydATM'
  },
  {
    id: 'ACT-003',
    title: 'Underground Bites Festival',
    details: 'Flagged for License Verification',
    timeAgo: '45 mins ago',
    status: 'REJECTED',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBygPSBWm_RW-mQSs-Ta6-ZSOEVLfGn8chrg-43Oz9Z3t-BK0iNz3Pih9PE_PddIHGOHv0wmxf_NssYp_NMBjsaN2_YsIiKAHRgzGzDV3wsbAYyCl6CsvCz3MrT4czwbUWsXNvYnBeIDYhCW80SZ0rqlGZIgJlUYaAiX23Fc3Zb7dlN7J4Ax7qMQ4dDW52cNrYmUDxXSa7STMlvExLBGTYtROwFyoSDeaU45O0cO-9_oOlOtTY74cIw6sh-EaA1dv4CGAzRLQR2Z2w'
  }
];

export const MOCK_VENUES = [
  {
    name: 'Cyber Docklands',
    address: '404 Neon Blvd, District 9, Metropolis',
    capacity: 5000,
    activeEvents: 3,
    safetyRating: '9.8 Excellent',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M'
  },
  {
    name: 'Neo Arena',
    address: '101 Cyber Expressway, sector 4',
    capacity: 3500,
    activeEvents: 4,
    safetyRating: '9.4 Excellent',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M'
  },
  {
    name: 'Lumina Sky Terrace',
    address: '99 Cloud Ninth Ave, Penthouse',
    capacity: 800,
    activeEvents: 1,
    safetyRating: '9.9 Premium',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M'
  },
  {
    name: 'The Sub-Level Void',
    address: 'Subbasement B3, 12 Tech Alley',
    capacity: 1200,
    activeEvents: 2,
    safetyRating: '9.1 Safe',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFAfRgpR2mQMampIeXuWb6vSw_CJgrqVr_SS63nxkQ707i6ohBZTAESNIwdcRgxSyQFdZav1VkmqEYES3wCUCdIvnK-B6iaMNjAhO3Wjbm4q_rFPLKo8Q7l8jphu_q17pln7UEiW7AjKvAmTQuatxa_6-mLymF-NlVuoqhzZ649OmY38ycGSrv_se2GaEL9AD7eXa17QGIefgcQ9bisGWWuM6QRZYxY8MHGhoYPMbQDsjeT7ZUE0uRID-ymts7awnyYyWcjODk3M'
  }
];
export const MOCK_NOTIFICATIONS = [
  { id: 1, msg: 'New Organizer "Hyperion Agency" submitted application package.', timeAgo: 'a minute ago', unread: true },
  { id: 2, msg: 'Auto-Moderator successfully approved Vortex Global\'s "FutureTech Summit 2026" submission.', timeAgo: '15 mins ago', unread: true },
  { id: 3, msg: 'Suspicious event ticket price detected: Skyline Echoes Session standard entry set to too high.', timeAgo: '1 hour ago', unread: false },
  { id: 4, msg: 'Alex Rivera approved event "Cyber Beats Expo".', timeAgo: '3 hours ago', unread: false }
];
