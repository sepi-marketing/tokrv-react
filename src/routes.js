// Every original WordPress URL (same paths, so links and search results keep working).
// Titles follow the original "<Page> – TOK AK RV VILLAGE CAMPGROUND & CABINS" pattern (the old titles ended in a
// stray ", " which is dropped). The old site had no meta descriptions; these are new and use only its own copy.
const S = ' – TOK AK RV VILLAGE CAMPGROUND & CABINS';

export const routes = [
  { path: '/', page: 'home', title: 'TOK AK RV VILLAGE CAMPGROUND & CABINS – ALASKA’S FINEST!',
    description: 'Tok RV Village Campground & Cabins at Mile 1313.4 Alaska Highway: the first Alaskan RV park you reach. Big-rig friendly pull-throughs, full hookups, cabins, tent sites and glamping tents.' },
  { path: '/activities/', page: 'activities', title: `Activities${S}`,
    description: 'Things to do from Tok RV Village: the Tok Mainstreet Visitor’s Center, Fast Eddy’s Restaurant, the paved Tok bike path, day trips to Chicken and Eagle, Alaska, and the Tetlin National Wildlife Refuge.' },
  { path: '/resort-map/', page: 'map', title: `Resort Map${S}`,
    description: 'Download the Tok RV Village resort map and check live site and cabin availability.' },
  { path: '/reservation-policy/', page: 'policy', title: `Reservation Policy${S}`,
    description: 'Check-in/check-out times, rates notes, pet and smoking rules and cancellation policy for RV sites, cabins and glamping tents at Tok RV Village & Cabins.' },
  { path: '/gallery-2/', page: 'gallery', title: `Gallery${S}`,
    description: 'Photos of Tok RV Village & Cabins in Tok, Alaska: RV sites, cabins, glamping tents, gift shop, laundry, northern lights and Alaskan scenery.' },
  { path: '/contact-us/', page: 'contact', title: `Contact Us${S}`,
    description: 'Contact Tok RV Village & Cabins, 1313.4 Alaska Hwy, Tok, AK 99780. Call (800) 478-5878 or (907) 883-5877, or email camp@tokrv.net.' },
  { path: '/about-us/', page: 'about', title: `About Us${S}`,
    description: 'Tok RV Village & Cabins opened in 1986 and is run by the Jernigan family — rated 9.5 out of 10 by the Good Sam RV Club, the highest of any park in Alaska.' },
];

const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
export const findRoute = (pathname) => routes.find((r) => r.path === norm(pathname));
