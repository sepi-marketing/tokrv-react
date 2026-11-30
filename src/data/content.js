// All page copy from the original tokrv.net WordPress pages, verbatim (spelling, capitalisation and heading
// levels kept as published). Inline links are written as [text](href). `npm run verify:content` checks every
// original heading, paragraph, list item and image against the prerendered pages.
import { booking } from './site.js';

export const home = {
  hero: {
    video: '2024/11/MAX_0037.mp4',
    h1: 'RV Park in Tok, Alaska | Full Hookup Sites & Cabins',
  },
  season: {
    h2: 'We are closed for 2026. We look forward to seeing you in 2027. Thank you for a great 40th season!',
    p: 'For 40 years, we’ve proudly served our community with dedication, integrity, and a commitment to quality. What started as a vision has grown into a trusted business built on lasting relationships and exceptional service. Thank you for being part of our journey.',
  },
  intro: {
    h2: 'Your First Gateway to Alaska\'S Finest',
    p: 'We pride ourselves on cleanliness and friendly staff. The park is big-rig friendly with over 100 pull-throughs, tent sites, cabins, and all new glamping tents. Each site has well-groomed trees and greenery to help submerge you in the complete Alaskan experience. Tok RV Village is a full-service RV park in Tok, Alaska offering full hookups, cabin rentals, and a convenient stop for travelers entering or leaving Alaska.',
    image: { k: 'elementor/thumbs/TOK-RV-SIGN-with-car-wash-pz5mrgh0p9izrc4dl8c82d0cxbvt9u3i110i78p1mw.jpg', alt: 'TOK RV SIGN with car wash', to: '/about-us/' },
  },
  features: [
    {
      h2: 'GENERAL INFO & HISTORY',
      p: 'The campground opened in 1986, with 50 sites, and was developed the previous year while Jerry Jernigan worked on the Alaska Pipeline (the reason he and his family moved from Portland in 1975) while his wife, Rose, and son, Michael, were employed by a construction company in Anchorage.',
      cta: { label: 'Read More', to: '/about-us/' },
      image: { k: '2022/06/Tok-500-1-300x300.jpg', alt: 'Log cabins at Tok RV Village' },
    },
    {
      h2: 'SITE & CABIN RATES',
      p: 'Prices starting from $55.75 and up – All prices are subject to change.',
      // The original button pointed at a 2022-09-12 checkout search; the live availability map replaces it.
      cta: { label: 'Read More', href: booking },
      image: { k: '2022/06/Tok-Rv-Park-Site-home9283-300x300.jpg', alt: 'Motorhomes at RV sites among the spruce trees' },
    },
    {
      h2: 'RESERVATIONS',
      p: 'When driving the Alaska Highway, the first Alaskan RV Park you encounter is Tok RV Village & Cabins (Mile 1313.4), built and run by the Jernigans, a longtime Alaskan family.',
      cta: { label: 'Read More', href: booking },
      image: { k: '2022/06/Tok-500-4-300x300.jpg', alt: 'Northern lights over the spruce forest' },
    },
    {
      h2: 'LOCAL ACTIVITIES',
      p: 'VISIBLE AURORA! Northern Lights start towards the middle of August.',
      cta: { label: 'Read More', to: '/activities/' },
      // No image on the original card; the aurora time-lapse from the media library is used instead.
      video: '2022/06/Time-Lapse-Video-Of-Aurora-Borealis.mp4',
    },
  ],
  reviews: {
    h2: 'What our Happy Campers Say About Us',
    lottie: '2022/06/24222-stars-review-stars.json',
    items: [
      { name: 'Mark Smith', source: '@google', stars: 5, text: 'This is an awesome campground. Great site spacing and very well maintained. The staff is really friendly and accommodating. We arrived mid day and had a preference for a different site - switched with No drama. Spending 2 nights here now and then 1 on the way back south in August. Very nice place.' },
      { name: 'Terri Lindhorst', source: '@google', stars: 5, text: 'Really nice place. Extremely well kept facilities and grounds. Love the layout so campers are not lined up exactly side by side, making you feel more private. Great laundry room too. Definitely recommend this campground to others' },
      { name: 'Carolyn Bain', source: '@google', stars: 5, text: 'I have stayed in RV sites here several times and it is always great. Staff is friendly and accomodating. Bathrooms are in a nice warm building and showers are free. And having a restaurant like fast Eddys next door makes it easy. This is our go to place coming in or out of Alaska.' },
    ],
  },
};

// Background slideshow used by the original About / Contact / Resort Map headers.
export const parkSlides = [
  { k: '2022/07/Front-of-RV-park.jpg', alt: 'Front of RV park' },
  { k: '2022/07/FIRE-WEED-and-river.jpg', alt: 'FIRE WEED and river' },
  { k: '2022/07/Front-porch-RV-Vpark.jpg', alt: 'Front porch RV Vpark' },
];

export const about = {
  slides: parkSlides,
  h2: 'About Us',
  h2b: 'It’s All in the Family!',
  image: { k: '2022/11/Picture-of-Mike-Jerry-Rose-263x300.jpg', alt: 'Mike, Jerry and Rose Jernigan' },
  paragraphs: [
    'When driving the [Alaska Highway](https://en.wikipedia.org/wiki/Alaska_Highway), the first Alaskan RV park you encounter is the [Tok RV Village & Cabins](/) (Mile 1313.4), built and run by the Jernigan’s, a longtime Alaska family.',
    'The campground opened in 1986, with 50 sites, and was developed the previous year while Jerry Jernigan worked on the Alaska pipeline (the reason he and his family moved from Portland, in 1975) and his wife, Rose, and son, Michael, were employed by a construction company in Anchorage.',
    'Over the following six summers, Jerry, Rose, and Michael commuted from Anchorage to Tok each weekend, as they oversaw management of the park, added amenities, increased the number of sites (now 142), and improved services. Their hard work paid off, in July 2007 when the Good Sam RV Club gave Tok RV Village & Cabins its highest rating of any park in Alaska: 9.5 out of 10.',
    'Jerry, Rose and Michael ran the park with the help of Michael’s son, Chad, and daughter, Ashley (both born and raised in the RV park). Rose was responsible for guest registrations, reservations, and operations of the gift store, while Jerry and Michael handle ongoing maintenance and improvements.',
    'The Jernigan’s pride themselves on the cleanliness of the RV park. “Clean is an understatement,” Jerry says.\nThe park is big-rig friendly, with over 142 pull-throughs, with ample space and greenery between sites, Cabins, Tent sites and Glamping tents. When asked what he appreciates most about the park, Michael says, “Everything works. You want 50amps? You get it. The breakers aren’t popping off, lots of hot water, washers and dryers work, and the Wi-Fi Internet and cable TV are always up and running.”\nJerry and Rose retired in 2016 and now live in Idaho Falls, Idaho. Michael runs the park with help from his wife Cindy and daughter Ashley.',
    'Tok Junction was chosen for the park for its location as a jumping-off point for all highway traffic entering and departing Alaska. It’s roughly a day’s drive from several major cities (Whitehorse is 400 miles to the east and Fairbanks is 212 miles away) and serves as an excellent place for a rest break, restocking supplies, and reviewing travel plans. The Jernigan’s are always eager to answer travel questions and assist with plans for visiting the “Last Frontier.”',
    '“We really enjoy meeting all the people,” says Jerry, with a smile. “That’s what makes this such a nice business.”',
    'From Alaska Magazine 2009 – The Last Great Road Trip',
  ],
  quote: '“We really enjoy meeting all the people,” says Jerry, with a smile. “That’s what makes this such a nice business.”',
  // Park tour video from the media library (not placed on a page in the old site).
  tour: '2022/08/tok-rv-2.mp4-1080p-2.mp4',
  cta: { label: 'Book Now', href: booking },
};

export const activities = {
  hero: { k: '2018/03/gold-mining.jpg', alt: '' },
  h2: 'Activities',
  h2b: 'Due to our remote location, we find many of our guests taking a couple days to relax and savor in the feeling of making it this far north.',
  stops: [
    {
      image: { k: 'elementor/thumbs/Tok-Mainstreet-Visitors-Center--pz5mrgh0p9izrc4dl8c82d0cxbvt9u3i110i78p1mw.jpg', alt: 'Tok Mainstreet Visitor’s Center' },
      label: 'In Tok',
      items: [
        'Due to our remote location, we find many of our guests taking a couple days to relax and savor in the feeling of making it this far north. This allows them to catch up on the inevitable laundry and washing their rigs after traveling many days.',
        'Tok Mainstreet Visitor’s Center is many travelers’ first stop. It is located in the middle of Tok at the main intersection. It’s said to be Alaska’s largest log structure; standing at 7,000 square feet, it’s full of helpful information to help plan your Alaskan Trip.',
      ],
    },
    {
      image: { k: 'elementor/thumbs/Fast-Eddys-Restaurant--pz5mrgh0p9izrc4dl8c82d0cxbvt9u3i110i78p1mw.jpg', alt: 'Fast Eddy\'s Restaurant' },
      label: 'Walk & eat',
      items: [
        'Enjoy a great meal at Fast Eddy’s Restaurant! They are known for their pizza burgers and salad bar! Great for any meal of the day, and within walking distance from your campsite!',
        'Tok has a nice, paved walking or biking path that goes 10 miles out of town towards Fairbanks, and 7 miles down the Tok cut-off towards Glenallen. The path allows you plenty of space to stretch your legs or walk your pets. No vehicle necessary – you can take off from your [camping spot or cabin](/resort-map/)!',
      ],
    },
    {
      image: { k: 'elementor/thumbs/Chicken-Alaska--pz5mrfj6ifhpfq5qqpxlhv8wby0g24zrowd0pyqft4.jpg', alt: 'Chicken Alaska' },
      label: '77 miles',
      items: [
        'Tok is an outdoorsman’s paradise! In every direction you are able to reach bodies of water which allow for fishing, birdwatching, and hiking! Come up to the Gift Shop for a fishing map!',
        'Take a day trip to CHICKEN, ALASKA! Leave your RV parked with us and enjoy the historical Taylor Highway to visit one of Alaska’s smallest communities rich with gold mining history. Roads are partially chip-sealed along the 77 miles to Chicken, which allows you lots of time to enjoy the vast mountain scenery, the chance of seeing wildlife, and to try to strike it rich with gold panning! Either bring or plan on getting some lunch while you’re there – if you are planning on spending the night, book your stay ahead of time.',
      ],
    },
    {
      image: { k: 'elementor/thumbs/Telin-National-Wildlife-Refuge-Visitor-Center--pz5mrgh0p9izrc4dl8c82d0cxbvt9u3i110i78p1mw.jpg', alt: 'Telin National Wildlife Refuge Visitor Center' },
      label: '167 miles',
      items: [
        'Check out the [Tetlin National Wildlife Refuge](https://www.fws.gov/refuge/tetlin) which is full of information on Alaska’s vast array of animals.',
        'Take a two-day trip to EAGLE, ALASKA! It is 167 miles away, but it’s dirt once you are on the Top of the World Highway past Chicken. Allow yourself some spare time to move at a comfortable speed. We recommend leaving your RV or travel trailer at our park in Tok. Eagle is said to have the state’s largest “museum system,” boasting five restored turn-of-the-century buildings. Give yourself some spare time to get comfortable in Eagle. Be sure to book rooms/cabins in advance.',
      ],
    },
  ],
};

export const gallery = {
  slides: [...parkSlides, { k: '2022/07/GLM-TENT.jpg', alt: 'GLM TENT' }],
  h2: 'Gallery',
  h2b: 'Your gateway to Alaska',
  // Order and captions as in the original Elementor gallery.
  items: [
    ['2018/03/pho_860001947_12.jpg', ''],
    ['2018/03/rv_cabin_5.jpg', ''],
    ['2018/03/rv_cabin_7.jpg', ''],
    ['2022/07/Campers-with-slides.jpg', ''],
    ['2022/07/Front-porch-RV-Vpark-1.jpg', 'Front porch Office RV Park'],
    ['2018/03/North-America-US-Alaska-Kenai-Mountains.jpg', ''],
    ['2018/03/mineral-Lake.jpg', ''],
    ['2022/07/Camping-in-the-snow-by-the-fire.jpg', ''],
    ['2022/10/Front-laundry--rotated-e1667590707494.jpg', 'Laundry Area'],
    ['2018/03/fast-eddy-s-exterior.jpg', 'Fast Eddy\'s walking distance'],
    ['2022/07/Big-rigs-at-sites.jpg', ''],
    ['2018/03/pho_860001947_09.jpg', ''],
    ['2018/03/Tok-RV-site.jpg', ''],
    ['2022/07/GLM.jpg', 'Glamping Tent'],
    ['2022/10/Photo-booth.jpg', 'Photoboth'],
    ['2022/10/back-porch-area.jpg', 'Meeting Room'],
    ['2022/07/2022-slow-snow-melt.jpg', ''],
    ['2022/07/GLM-TENT.jpg', 'Glamping Tent'],
    ['2022/07/Inside-cabin.jpg', 'Inside cabin'],
    ['2022/10/Cindy-Boyd-Northern-Lights.jpeg', 'Northern Lights'],
    ['2018/03/40395399.jpg', ''],
    ['2022/07/FIRE-WEED-and-river-1.jpg', ''],
    ['2018/03/rv_cabin_6.jpg', ''],
    ['2022/07/Fall-color-drive-from-Chicken.jpg', 'Fall color drive from Chicken, AK'],
    ['2021/02/tok-rv-slide.jpg', 'Mendenhall Glacier Viewpoint with Fireweed in bloom. Juneau, Alaska'],
    ['2022/07/Custom-RV-at-car-wash.jpg', 'Carwash Area'],
    ['2018/03/moon-Lake.jpg', ''],
    ['2021/02/tok-rv-slide-1.jpg', 'Alaskan mountain and lake landscape. Tern Lake on the Kenai peninsula with mountain reflection in lake'],
    ['2018/03/pho_860001947_01.jpg', ''],
    ['2022/10/Gift-shop-Kid-area.jpg', 'Gift Shop'],
    ['2022/07/Back-grasspic-BBQ.jpg', 'BBQ Area'],
    ['2022/10/Gift-shop.jpg', 'Gift shop'],
    ['2022/07/300-100-row.jpg', ''],
    ['2022/10/Sites-with-5ths.jpg', 'Sites'],
    ['2022/10/BBQ-area-in-back-.jpg', 'BBQ Area'],
    ['2018/03/cabinrental.jpg', 'Cabins'],
    ['2018/03/pho_860001947_11.jpg', ''],
    ['2022/10/back-laundry-area.jpg', 'Laundry Room'],
    ['2018/03/pho_860001947_10.jpg', ''],
    ['2022/07/Front-of-RV-park-1.jpg', ''],
  ].map(([k, caption]) => ({ k, caption, alt: caption || 'Tok RV Village & Cabins, Tok, Alaska' })),
};

// Paragraph markup: **bold** spans are kept from the original.
export const policy = {
  hero: { k: '2022/06/Header-reservation.jpg', alt: '' },
  h2: 'Reservation Policy',
  h2b: 'Tok RV Village and Cabins looks forward to ensuring you have an excellent stay!',
  stays: [
    {
      id: 'rv-sites',
      h2: 'RV Sites',
      checkIn: '12:00 PM',
      checkOut: '11:00 AM',
      image: { k: '2022/07/Big-rigs-at-sites.jpg', alt: 'Big rigs at sites' },
      blocks: [
        [
          'There is an $8.00 charge for each additional person over the age of six (6) staying on an RV site. Site rates include access to clean, non-metered showers with private dressing rooms, Wi-Fi, and cable TV.',
          'Only one RV is permitted per site. Double occupancy or piggybacking with two RV units on a single site is not allowed.',
          'All rates are subject to change. Full payment by credit card is required to confirm your reservation.',
          '**ALL RATES ARE SUBJECT TO CHANGE.**',
          'A non-refundable fee of $3.50 will be applied to each reservation. All rates are listed as “Starting At,” and park rates are based on occupancy for each site type. As a site type fills up, the price increases by $10.00 per night. Changes to an existing reservation may result in a higher rate. Book and pay early to receive the best available rate.',
        ],
      ],
    },
    {
      id: 'cabins',
      h2: 'Cabins',
      checkIn: '3:00 PM',
      checkOut: '10:00 AM',
      image: { k: '2022/07/Inside-cabin.jpg', alt: 'Inside cabin' },
      alert: 'You will be charged 100% upon booking your reservation.', // shown as "**** <b>…</b> ****" like the original
      blocks: [
        [
          'Cabins include your own private bathroom, microwave, coffee maker, small refrigerator, Wi-Fi, Cable T.V. – access to BBQ & Picnic Area.',
          'If arriving outside of check-in times, your reservation information will be posted at the after-hours registration board, which is located left of the office front door.',
          'We have ONE designated pet-friendly Cabin, please call for availability. There is a $25 pet fee per pet and 35 lb. weight limit; $10 – extra pet. (No cats)',
          'All other Cabins are non-pet friendly and there will be a $250 charge for violating our pet policy in non-pet friendly Cabins.',
          'Absolutely NO SMOKING of any kind, in our cabins. There will be a $250 charge for violating our policy.',
        ],
        ['The above prices are based on two persons per Cabin – $10.00 charge for each additional person over the age of six (6) in cabins.'],
        [
          '**ALL RATES SUBJECT TO CHANGE.**',
          'A non-refundable fee of $3.50 will be applied to each reservation. All rates are listed as “Starting at”, and our park rates are based on occupancy for each different site type. As each site type fills up, the price increases by $10.00 per night. Any edits to an existing reservation could place you at a higher rate. Book and pay early for the best rates.',
        ],
      ],
    },
    {
      id: 'glamping-tents',
      h2: 'Glamping Tents',
      checkIn: '12:00 PM',
      checkOut: '11:00 AM',
      image: { k: '2022/07/GLM-TENT.jpg', alt: 'Glamping Tent' },
      blocks: [
        [
          'New Glamping Tents! Bring your own bedding, including two cots, and relax on the covered porch. You have access to clean hot showers, Wi-Fi, and a BBQ Grill in the picnic area. No smoking and no pets allowed in Glamping Tents.',
          'The above prices are based on two persons. There is a $5.00 charge for each additional person over the age of six (6) years. Our rates include showers that are clean, and non-metered with private dressing rooms. We do require a credit card to confirm full payment for your reservations.',
        ],
        [
          '**ALL RATES SUBJECT TO CHANGE.**',
          'A non-refundable fee of $3.50 will be applied to each reservation. All rates are listed as “Starting at”, our park rates are based on occupancy for each different site type. As each site type fills up, the price increases by $10.00 per night. Any edits to an existing reservation could place you at a higher rate. Book and pay early for the best rates.',
        ],
      ],
    },
  ],
  lodging: {
    h2: 'Lodging Policies',
    refunds: [
      '**Cancellations made 30 days or more in advance** of the booking campsite date will receive a 90% refund.',
      '**Cancellations made within 21 days will receive a 50% refund.**',
      '**Cancellations made less than 48 hours before your scheduled arrival date, including no-show; no refund. Pre-paid deposits are non-refundable.**',
      '**Cabin reservations are non-refundable.**',
    ],
    rules: [
      '**All cabin reservations must be pre-paid and there is NO REFUND/Cancellation** given.',
      'In the unlikely event that you must check out early, we cannot provide a partial refund.',
      '**Rates/Policies are subject to change and vary during high-impact periods and special requests.**',
      '**TOK RV Village and Cabins** have the right to move or change your site/cabin.',
    ],
  },
};

export const resortMap = {
  slides: parkSlides,
  h2: 'Resort Map',
  h2b: 'Click on Resort Map to Download',
  // Newest park map in the media library (attached to the Resort Map page).
  map: { k: '2025/04/Tok-RV-Village-Map-for-website-scaled.jpg', alt: 'Tok RV Village resort map' },
  widget: booking,
};

export const contactPage = {
  slides: parkSlides,
  h2: 'Contact Us',
  h2b: 'If we can be of any further assistance, please feel free to contact us.',
  form: { h2: 'Email Us', fields: { name: 'Name', email: 'Email', message: 'Message' }, submit: 'Send Email' },
  touch: { h2: 'get in touch' },
  directions: { h2: 'Get Directions' },
};
