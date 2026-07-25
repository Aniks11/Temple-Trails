/* ============================================================
   DEVABHUMI — SCRIPT.JS
   All JavaScript logic for the temple discovery website.
   ============================================================ */

/* ============================================================
   SECTION 1: TEMPLE DATA
   Add more temples by copying a temple object and filling in
   the details. Make sure each temple has a unique "id".
   ============================================================ */
const temples = [
  {
    id: 1,
    name: "Brihadeeswarar Temple",
    city: "Thanjavur",
    state: "Tamil Nadu",
    famous: true,
    description:
      "Built by the great Chola emperor Raja Raja I around 1010 CE, the Brihadeeswarar Temple is a UNESCO World Heritage Site and one of the most magnificent examples of Dravidian architecture. Its 66-metre vimana (tower) casts no shadow at noon and was built entirely without mortar.",
    uniqueFeature: "The 80-tonne capstone (shikhara) at the top was placed without any modern machinery — ancient engineers used a ramp over 6 km long!",
    travelCost: "₹500–₹2,000 per person including trains from Chennai",
    bestTime: "October to March (cool and pleasant)",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Brihadisvara_Temple_during_Maha_Shivaratri-WUS03611_%28edit%29.jpg/1920px-Brihadisvara_Temple_during_Maha_Shivaratri-WUS03611_%28edit%29.jpg",
  },
  {
    id: 2,
    name: "Lepakshi Veerabhadra Temple",
    city: "Lepakshi",
    state: "Andhra Pradesh",
    famous: false,
    description:
      "Nestled in a small village, Lepakshi Temple (16th century) is famous for its Vijayanagara-style murals — some of the most well-preserved fresco paintings in India. The temple also boasts a 'hanging pillar' that appears to float above the floor, defying gravity.",
    uniqueFeature: "One of the 70 pillars does not touch the ground — you can pass a piece of cloth underneath it! Engineers have never fully explained how it stays in place.",
    travelCost: "₹300–₹1,200 per person from Bangalore (3 hrs by road)",
    bestTime: "November to February",
    image: "https://www.astroved.com/astropedia/assets/images/temples/Veerabhadra-Temple.jpg",
  },
  {
    id: 3,
    name: "Meenakshi Amman Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    famous: true,
    description:
      "A living city within a city — the Meenakshi Amman Temple complex covers 14 acres and features 14 towering gopurams (entrance towers) covered in thousands of painted stucco figures. Over 15,000 devotees visit each day, and its 'Hall of a Thousand Pillars' produces musical notes when struck.",
    uniqueFeature: "The Hall of a Thousand Pillars is actually 985 pillars, each elaborately carved. When tapped, different pillars produce different musical notes.",
    travelCost: "₹500–₹2,500 per person",
    bestTime: "October to March; Meenakshi Thirukalyanam festival in April-May",
    image: "https://media.assettype.com/outlooktraveller/2025-01-09/ssdg931q/shutterstock2482038465.jpg?w=1200&auto=format%2Ccompress&fit=max&format=webp&dpr=1.0",
  },
  {
    id: 4,
    name: "Unakoti Rock Carvings",
    city: "Unakoti",
    state: "Tripura",
    famous: false,
    description:
      "Hidden in the forests of Northeast India, Unakoti is an ancient Shaiva pilgrimage site with over a crore (10 million) minus one enormous rock-cut sculptures carved into cliff faces. Local legend says this is where Lord Shiva halted with his entourage before going to Kashi. Almost no tourist visits this site.",
    uniqueFeature: "'Unakoti' literally means 'one less than a crore'. The massive 30-foot Shiva head carved from a single rock face is breathtaking and rarely photographed.",
    travelCost: "₹800–₹3,500 per person (includes flight/train to Agartala + local taxi)",
    bestTime: "November to March; Unakoti Mela in April",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Unakoti_3.jpg",
  },
  {
    id: 5,
    name: "Konark Sun Temple",
    city: "Konark",
    state: "Odisha",
    famous: true,
    description:
      "Designed as a giant stone chariot of the Sun god Surya, the Konark Sun Temple (13th century) features 24 elaborately carved wheels that serve as sundials — you can tell the exact time to the minute using the wheel's shadow. It is a UNESCO World Heritage Site.",
    uniqueFeature: "The 12 pairs of wheels on the base are actual sundials. Each wheel has 8 spokes, and the shadow cast tells the time of day with stunning accuracy.",
    travelCost: "₹600–₹2,200 per person",
    bestTime: "November to February; Konark Dance Festival in December",
    image: "https://www.dailyartmagazine.com/wp-content/uploads/2024/06/Cover-Photo-768x464.jpg",
  },
  {
    id: 6,
    name: "Masrur Rock-Cut Temples",
    city: "Kangra",
    state: "Himachal Pradesh",
    famous: false,
    description:
      "Often called the 'Pyramids of the Himalayas', the Masrur Temples are a group of early 8th-century rock-cut temples carved from a single sandstone hill in the Kangra Valley. They offer a stunning view of the Dhauladhar ranges. Unlike the famous Ellora or Ajanta, these remain blissfully uncrowded.",
    uniqueFeature: "Carved entirely from a single hill of sandstone, these shikhara-style temples are unique to the entire Himalayan region and were partly damaged by the 1905 Kangra earthquake.",
    travelCost: "₹1,200–₹4,000 per person from Delhi",
    bestTime: "April to June, September to November",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Masrur_rockcut_temple.jpg",
  },
  {
    id: 7,
    name: "Vittala Temple",
    city: "Hampi",
    state: "Karnataka",
    famous: true,
    description:
      "The Vittala Temple at Hampi is the jewel of the Vijayanagara Empire. Its stone chariot in the courtyard is iconic, but the real marvel is the 'musical pillars' — hollow stone columns that produce different musical notes when lightly struck. It is a UNESCO World Heritage Site.",
    uniqueFeature: "Each of the 56 musical pillars is made from a single stone and resonates with a different pitch — they together form a complete octave.",
    travelCost: "₹500–₹1,800 per person",
    bestTime: "October to February",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/vittala-temple-hampi-karnataka-1-attr-hero?qlt=82&ts=1726721522125",
  },
  {
    id: 8,
    name: "Bhitargaon Brick Temple",
    city: "Bhitargaon",
    state: "Uttar Pradesh",
    famous: false,
    description:
      "Standing quietly in rural Uttar Pradesh, the Bhitargaon Temple (5th century CE) is one of the oldest surviving brick temples in India — built during the Gupta Empire. It predates most of the famous stone temples of India by centuries and is almost completely unknown outside of archaeology circles.",
    uniqueFeature: "Built entirely with terracotta bricks and stunning terracotta panels, this 1,500-year-old Gupta-era marvel is one of the earliest surviving Hindu shrines in North India.",
    travelCost: "₹300–₹1,000 per person from Kanpur",
    bestTime: "October to March",
    image: "https://lh3.googleusercontent.com/rclkrc58VQkr8faFiEqaOCKGb0D5amyRl50tV-0wWvWg-AbAhCicLNaPnem71BLy_93Fu-4JWJWgg2IoblYuuKnezBGuXRKh4sWkoh--j7IqF3QvLiG6lSjhqpujldcGKM9MuBFySlZFIhx6mLBEp4fYaz_CkBe9A6fFztL4gl6Qq5fTzoj30wkqw6v-42kI3JUOy7fgYMRml_rE2RKP54xS6Q3huaiXWA5HR1F6CzVyPnf6e3hZWofiHxTIiXYIJHQXaGNa04es-FgZ1tIVUlAdmgcjwzeS6PVC0MoAMoz2T1a0tqxLsu_JAdC6KJlRoR1zLCYB0doV5iYRswnMwnYZHanOYgry7UjhJtD0UGe2x3yn93exLxLlZAp8iahXVOKsRqQ5WBs3rlQRVKk1sl68m_C4Qm8flpEk81EDy41jrpL0cKh5u9tC-ra1iaAgfIOApbNdjxF4gDFDOVLp10TGOaMGpIJtyaLWGbzRPpjGcSpCiJsEeIx-o-zY_UDdK4sRe6ddXwvrIDivKNzJPVTbiQl3jyX48WAkjQ9a-lhW0TRMgkbqKUJcfxg_efFgFXF2UJPYcL2y3JABeKABbxXde-rlDbJWMo6IvLaUSmp_RSIruAT9ktAGuEPuvzVcW4okw8DktX87fAPzMVp2F0r5UYsDEUILrKD6sRWQ7GAxhlBHwyH8CiLhJCBY5vdq5jVIsdtNfje-jDC8js71tw9s7y0IIy6md0cQaQjfqWncdC7_QtV32JRohtU=w1299-h866-no?authuser=0",
  },
  {
    id: 9,
    name: "Shore Temple",
    city: "Mahabalipuram",
    state: "Tamil Nadu",
    famous: true,
    description:
      "Perched right on the Bay of Bengal, the Shore Temple was built by Pallava king Narasimhavarman II in the 8th century. It is one of the oldest structural stone temples in South India and has been shaped by over 1,200 years of sea winds and salty spray.",
    uniqueFeature: "Local legend says six other temples once stood nearby, and their ruins were discovered underwater by divers after the 2004 tsunami receded to reveal ancient stonework.",
    travelCost: "₹400–₹1,500 per person from Chennai (2 hrs)",
    bestTime: "November to March",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/1-shore-temple-mamallapuram-2-attr-hero?qlt=82&ts=1726654555333",
  },
  {
    id: 10,
    name: "Nartiang Durga Temple",
    city: "Nartiang",
    state: "Meghalaya",
    famous: false,
    description:
      "Deep in the hills of Meghalaya, the Nartiang Durga Temple is the royal temple of the ancient Jaintia kingdom. Surrounded by a forest of ancient monoliths (menhirs), this temple blends Hindu worship with the indigenous megalithic tradition of the Khasi people — a rare cultural fusion found nowhere else.",
    uniqueFeature: "The temple complex is surrounded by hundreds of tall stone monoliths (menhirs) — the largest collection of such megalithic structures in Asia.",
    travelCost: "₹1,500–₹5,000 per person (includes flight to Guwahati or Shillong + road)",
    bestTime: "October to April",
    image: "https://www.pilgrimpackages.com/upload/package/image-6NYXWE0P7L380KY4.jpg",
  },
  {
    id: 11,
    name: "Badami Cave Temples",
    city: "Badami",
    state: "Karnataka",
    famous: false,
    description:
      "Carved into red sandstone cliffs in the 6th century by the Chalukya dynasty, the four cave temples of Badami are masterpieces of rock-cut architecture. Each cave is dedicated to a different deity — Shiva, Vishnu, and Jainism — showing how diverse Indian spirituality can coexist.",
    uniqueFeature: "The image of an 18-armed Nataraja (dancing Shiva) in Cave 1 is considered one of the finest depictions of Shiva in Indian art — each arm shows a different dance mudra.",
    travelCost: "₹500–₹1,800 per person from Hubli",
    bestTime: "October to March",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/cave-temples-badami-karnataka-1-attr-hero?qlt=82&ts=1726717547910",
  },
  {
    id: 12,
    name: "Kedarnath Temple",
    city: "Kedarnath",
    state: "Uttarakhand",
    famous: true,
    description:
      "Situated at 3,583 metres in the Himalayas, Kedarnath is one of the 12 Jyotirlingas of Shiva and part of the Char Dham pilgrimage. The temple is built from massive stone slabs without mortar and has survived extreme snowfall, floods, and an 8th-century glacier — standing for over 1,200 years.",
    uniqueFeature: "The temple survived the catastrophic 2013 Uttarakhand floods that wiped out entire villages — a massive boulder diverted the floodwaters away from it. Many believe it was a miracle.",
    travelCost: "₹3,000–₹10,000 per person (trekking + accommodation)",
    bestTime: "May to June, September to October (temple closed in winters)",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZy2Q0uFah6gBq-Z7_HQUwUYc9r1-PLOX80QgXa8dAcd49KdGYEDHUJk0E&s=10",
  },
  {
    id: 13,
    name: "Darasuram Airavatesvara Temple",
    city: "Darasuram",
    state: "Tamil Nadu",
    famous: false,
    description:
      "A UNESCO World Heritage Site that remains relatively unknown, the Airavatesvara Temple in Darasuram was built by Rajaraja Chola II in the 12th century. Its exquisite miniature carvings and unique 'chariot temple' design make it an absolute architectural treasure.",
    uniqueFeature: "The temple's front mandapam (hall) is designed as a giant stone chariot with horses — but unlike Konark's chariot, these horses are carved to be pulling the temple as if in motion.",
    travelCost: "₹400–₹1,500 per person from Kumbakonam (just 3 km away)",
    bestTime: "October to February",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/airavatesvara-temple-thanjavur-tamil-nadu-3-attr-hero?qlt=82&ts=1742170354031",
  },
  {
    id: 14,
    name: "Stambheshwar Mahadev Temple",
    city: "Kavi Kamboi",
    state: "Gujarat",
    famous: false,
    description:
      "One of India's most unusual and mysterious temples — the Shiva linga at Stambheshwar is submerged in the sea during high tide and reappears like a miracle during low tide. There are no fixed visiting hours; you must time your visit to the tides.",
    uniqueFeature: "Twice a day, the entire temple disappears under the sea during high tide — an extraordinary natural phenomenon that devotees believe is Shiva being offered a bath by the ocean itself.",
    travelCost: "₹400–₹1,200 per person from Vadodara",
    bestTime: "October to March; plan visit around low tide timings",
    image: "https://temple.yatradham.org/public/Product/temple/temple_RW2aYPQq_202507161640550.webp",
  },
  {
    id: 15,
    name: "Kailasa Temple, Ellora",
    city: "Aurangabad",
    state: "Maharashtra",
    famous: true,
    description:
      "The Kailasa Temple at Ellora (Cave 16) is the world's largest monolithic rock-cut structure — carved downward from a single basalt cliff. Built by Rashtrakuta king Krishna I in the 8th century, it required removing 200,000 tonnes of rock over decades using only chisels and human effort.",
    uniqueFeature: "This entire temple — multi-storeyed, with detailed sculptures of gods, elephants, and galleries — was carved from one single rock, from the top down. It has never been 'built'; it was only removed.",
    travelCost: "₹600–₹2,500 per person from Aurangabad",
    bestTime: "November to March",
    image: "https://www.travassa.in/wp-content/uploads/2023/11/Kailasa-2.webp",
  },
  {
  id: 16,
  name: "Ramanathaswamy Temple",
  city: "Rameswaram",
  state: "Tamil Nadu",
  famous: true,
  description:
    "One of the holiest shrines dedicated to Lord Shiva, Ramanathaswamy Temple is one of the twelve Jyotirlingas and an important part of the Char Dham pilgrimage. Built mainly by the Pandya dynasty, it is renowned for its magnificent corridors and sacred water tanks.",
  uniqueFeature: "The temple has the world's longest corridor among Hindu temples, stretching over 1,200 metres with more than 1,200 beautifully carved pillars.",
  travelCost: "₹800–₹3,000 per person",
  bestTime: "October to April",
  image: "https://www.daiwikhotels.com/wp-content/uploads/2024/07/newone.jpg",
},
{
  id: 17,
  name: "Virupaksha Temple",
  city: "Hampi",
  state: "Karnataka",
  famous: true,
  description:
    "Dedicated to Lord Shiva, Virupaksha Temple is one of the oldest functioning temples in India and predates the Vijayanagara Empire. It has remained an active place of worship for over 1,300 years.",
  uniqueFeature: "Inside the temple, a small hole projects an inverted image of the main tower onto a wall, creating a natural pinhole camera effect.",
  travelCost: "₹500–₹1,800 per person",
  bestTime: "October to February",
  image: "https://cdn.britannica.com/36/250236-050-96BFE0EE/Virupaksha-Temple-Hampi-Karnataka-India.jpg",
},
{
  id: 18,
  name: "Chennakesava Temple",
  city: "Belur",
  state: "Karnataka",
  famous: false,
  description:
    "Built in 1117 CE by King Vishnuvardhana of the Hoysala Empire, this temple is celebrated for its intricate soapstone carvings depicting scenes from the Ramayana, Mahabharata and Bhagavata Purana.",
  uniqueFeature: "Every sculpture on the outer walls is unique, with no two carved figures exactly alike.",
  travelCost: "₹600–₹2,000 per person",
  bestTime: "October to March",
  image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg",
},
{
  id: 19,
  name: "Hoysaleswara Temple",
  city: "Halebidu",
  state: "Karnataka",
  famous: false,
  description:
    "Constructed during the 12th century, the Hoysaleswara Temple is considered one of the greatest masterpieces of Hoysala architecture and is famous for its highly detailed stone carvings.",
  uniqueFeature: "The temple walls contain thousands of detailed carvings depicting gods, animals, dancers and scenes from Hindu epics.",
  travelCost: "₹600–₹2,000 per person",
  bestTime: "October to March",
  image: "https://tripandtales.com/wp-content/uploads/2025/07/Hoysaleswara-Temple.jpg",
},
{
  id: 20,
  name: "Lingaraja Temple",
  city: "Bhubaneswar",
  state: "Odisha",
  famous: true,
  description:
    "Dating back to the 11th century, Lingaraja Temple is the largest temple in Bhubaneswar and represents the pinnacle of Kalinga architecture. It is dedicated to Harihara, a combined form of Shiva and Vishnu.",
  uniqueFeature: "Its 180-foot shikhara dominates the city's skyline and inspired the design of many later temples in Odisha.",
  travelCost: "₹600–₹2,000 per person",
  bestTime: "October to February",
  image: "https://s7ap1.scene7.com/is/image/incredibleindia/lingaraj-temple-bhubaneshwar-odisha-2-attr-hero?qlt=82&ts=1742165154990",
},
{
  id: 21,
  name: "Jagannath Temple",
  city: "Puri",
  state: "Odisha",
  famous: true,
  description:
    "One of India's Char Dham pilgrimage sites, Jagannath Temple is dedicated to Lord Jagannath, an incarnation of Vishnu. The temple is famous worldwide for the annual Rath Yatra festival.",
  uniqueFeature: "The temple flag always appears to flutter opposite to the direction of the wind, a phenomenon that fascinates visitors.",
  travelCost: "₹800–₹2,500 per person",
  bestTime: "October to February or during Rath Yatra",
  image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Shri_Jagannath_temple.jpg",
},
{
  id: 22,
  name: "Modhera Sun Temple",
  city: "Modhera",
  state: "Gujarat",
  famous: false,
  description:
    "Built in the early 11th century by King Bhima I of the Solanki dynasty, the Modhera Sun Temple is dedicated to Surya, the Sun God, and is one of India's finest examples of temple architecture.",
  uniqueFeature: "During the equinoxes, the first rays of the rising sun once illuminated the sanctum directly.",
  travelCost: "₹500–₹1,800 per person",
  bestTime: "October to March",
  image: "https://assets.architecturaldigest.in/photos/659561d70b94c63c3301b5ba/16:9/w_2560%2Cc_limit/22%252010%252013%2520ILDL%2520MODHERA%2520SUN%2520TEMPLE%2520%25C2%25A9%2520NOUGHTS%2520AND%2520CROSSES%2520103_1.jpg",
},
{
  id: 23,
  name: "Ranakpur Jain Temple",
  city: "Ranakpur",
  state: "Rajasthan",
  famous: false,
  description:
    "Built during the 15th century, Ranakpur is one of the largest Jain temple complexes in India and is dedicated to Tirthankara Adinatha.",
  uniqueFeature: "The temple contains 1,444 marble pillars, and no two pillars have the same design.",
  travelCost: "₹800–₹2,500 per person",
  bestTime: "October to March",
  image: "https://upload.wikimedia.org/wikipedia/commons/8/86/Chaumukha_Jain_temple_at_Ranakpur_in_Aravalli_range_near_Udaipur_Rajasthan_India.jpg",
},
{
  id: 24,
  name: "Omkareshwar Temple",
  city: "Omkareshwar",
  state: "Madhya Pradesh",
  famous: true,
  description:
    "Situated on an island shaped like the sacred 'Om' symbol in the Narmada River, Omkareshwar Temple is one of the twelve Jyotirlingas of Lord Shiva.",
  uniqueFeature: "The entire island naturally resembles the Sanskrit symbol 'ॐ' when viewed from above.",
  travelCost: "₹600–₹2,200 per person",
  bestTime: "October to March",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Omkareswar_Jyotirlinga.jpg/1280px-Omkareswar_Jyotirlinga.jpg",
},
{
  id: 25,
  name: "Bhojeshwar Temple",
  city: "Bhojpur",
  state: "Madhya Pradesh",
  famous: false,
  description:
    "Built by the Paramara king Bhoja during the 11th century, Bhojeshwar Temple houses one of the largest Shiva lingas in India and remains unfinished.",
  uniqueFeature: "The massive Shiva linga stands over 18 feet high and is carved from a single stone.",
  travelCost: "₹500–₹1,500 per person",
  bestTime: "October to March",
  image: "https://s7ap1.scene7.com/is/image/incredibleindia/bhojeshwar-temple-bhopal-madhya-pradesh-1-attr-hero?qlt=82&ts=1742170612304",
},
{
  id: 26,
  name: "Srikalahasteeswara Temple",
  city: "Srikalahasti",
  state: "Andhra Pradesh",
  famous: true,
  description:
    "Dedicated to Lord Shiva, this temple is famous as the Vayu (wind) Lingam among the Pancha Bhoota temples representing the five elements.",
  uniqueFeature: "A lamp inside the sanctum continuously flickers despite there being no visible source of wind.",
  travelCost: "₹500–₹2,000 per person",
  bestTime: "October to March",
  image: "https://s7ap1.scene7.com/is/image/incredibleindia/srikalahasti-temple-tirupati-andhra-pradesh-1-attr-hero?qlt=82&ts=1742150348493",
},
{
  id: 27,
  name: "Jambukeswarar Temple",
  city: "Tiruchirappalli",
  state: "Tamil Nadu",
  famous: false,
  description:
    "Built by the early Cholas over 1,800 years ago, this temple represents the element of water among the Pancha Bhoota Sthalams.",
  uniqueFeature: "A natural underground spring constantly fills the sanctum with water throughout the year.",
  travelCost: "₹500–₹2,000 per person",
  bestTime: "October to March",
  image: "https://sriramtravel.com/wp-content/uploads/2023/01/jambukeswarar-temple-trichy-piller.webp",
},
{
  id: 28,
  name: "Baijnath Temple",
  city: "Baijnath",
  state: "Himachal Pradesh",
  famous: false,
  description:
    "Constructed in 1204 CE, this ancient Nagara-style temple is dedicated to Lord Shiva and is one of the finest examples of Himalayan temple architecture.",
  uniqueFeature: "Legend says Ravana worshipped Lord Shiva at this very location to obtain divine blessings.",
  travelCost: "₹800–₹2,500 per person",
  bestTime: "March to June and September to November",
  image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Shiva_temple_baijnath_HP.jpg",
},
{
  id: 29,
  name: "Chausath Yogini Temple",
  city: "Morena",
  state: "Madhya Pradesh",
  famous: false,
  description:
    "Dating back to the 11th century, this circular temple is dedicated to the sixty-four Yoginis and is one of the oldest surviving circular temples in India.",
  uniqueFeature: "Its circular design is believed to have inspired parts of India's Parliament House.",
  travelCost: "₹500–₹1,500 per person",
  bestTime: "October to March",
  image: "https://kevinstandagephotography.wordpress.com/wp-content/uploads/2019/04/final-pano-crop.jpg",
},
{
  id: 30,
  name: "Chettikulangara Devi Temple",
  city: "Mavelikkara",
  state: "Kerala",
  famous: false,
  description:
    "One of Kerala's most revered Bhagavati temples, Chettikulangara Devi Temple is renowned for its vibrant annual festivals and centuries-old traditions.",
  uniqueFeature: "The temple's famous Kettukazhcha festival features gigantic, beautifully decorated wooden temple cars carried in procession.",
  travelCost: "₹700–₹2,500 per person",
  bestTime: "November to March",
  image: "https://www.dtpcalappuzha.com/uploads/picture_gallery/gallery_images/chettikulangara-bhagavathy-20230524135051618722.webp",
},


];


/* ============================================================
   SECTION 2: QUIZ QUESTIONS
   Add more questions by copying a question object.
   Each question needs: question, options (array of 4), answer
   (must exactly match one of the options).
   ============================================================ */
const quizQuestions = [
  {
    question: "Which temple was built using no mortar and has a 66-metre vimana that casts no shadow at noon?",
    options: ["Meenakshi Temple", "Brihadeeswarar Temple", "Vittala Temple", "Konark Sun Temple"],
    answer: "Brihadeeswarar Temple",
  },
  {
    question: "The 'hanging pillar' that does not touch the ground is found in which temple?",
    options: ["Kailasa Temple", "Shore Temple", "Lepakshi Veerabhadra Temple", "Badami Cave Temple"],
    answer: "Lepakshi Veerabhadra Temple",
  },
  {
    question: "Konark Sun Temple is located in which Indian state?",
    options: ["Andhra Pradesh", "Tamil Nadu", "Odisha", "Maharashtra"],
    answer: "Odisha",
  },
  {
    question: "The musical pillars of Hampi are found in which temple?",
    options: ["Shore Temple", "Vittala Temple", "Meenakshi Temple", "Kailasa Temple"],
    answer: "Vittala Temple",
  },
  {
    question: "Kailasa Temple was carved from a single rock at which famous site?",
    options: ["Ajanta", "Mahabalipuram", "Ellora", "Hampi"],
    answer: "Ellora",
  },
  {
    question: "The Stambheshwar Mahadev Temple disappears under which body of water during high tide?",
    options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Ganges River"],
    answer: "Arabian Sea",
  },
  {
    question: "Kedarnath Temple is one of the 12 Jyotirlingas. What does 'Jyotirlinga' mean?",
    options: ["Temple of light", "Radiant phallus / Linga of divine light", "Sacred mountain", "Holy river stone"],
    answer: "Radiant phallus / Linga of divine light",
  },
  {
    question: "Which dynasty built the Vittala Temple at Hampi?",
    options: ["Pallava", "Chola", "Vijayanagara", "Chalukya"],
    answer: "Vijayanagara",
  },
  {
    question: "The Shore Temple at Mahabalipuram was built by which dynasty?",
    options: ["Chola", "Pallava", "Hoysala", "Rashtrakuta"],
    answer: "Pallava",
  },
  {
    question: "Which ancient empire built the Bhitargaon Brick Temple in Uttar Pradesh?",
    options: ["Maurya", "Gupta", "Kushana", "Mughal"],
    answer: "Gupta",
  },
  {
    question: "The Nartiang Durga Temple in Meghalaya is surrounded by which type of ancient stone structures?",
    options: ["Stupas", "Monoliths (menhirs)", "Stone wheels", "Carved arches"],
    answer: "Monoliths (menhirs)",
  },
  {
    question: "Which temple has 24 carved wheels on its base that function as sundials?",
    options: ["Brihadeeswarar Temple", "Vittala Temple", "Konark Sun Temple", "Meenakshi Temple"],
    answer: "Konark Sun Temple",
  },
  {
    question: "The Meenakshi Amman Temple is located in which city?",
    options: ["Chennai", "Coimbatore", "Madurai", "Trichy"],
    answer: "Madurai",
  },
  {
    question: "Badami Cave Temples were carved by which dynasty?",
    options: ["Pallava", "Vijayanagara", "Hoysala", "Chalukya"],
    answer: "Chalukya",
  },
  {
    question: "Which UNESCO Heritage temple in Tamil Nadu is designed as a stone chariot pulled by horses?",
    options: ["Brihadeeswarar", "Airavatesvara, Darasuram", "Shore Temple", "Meenakshi"],
    answer: "Airavatesvara, Darasuram",
  },
  {
    question: "How many arms does the Nataraja (Shiva) sculpture in Badami Cave 1 have?",
    options: ["8", "10", "16", "18"],
    answer: "18",
  },
  {
    question: "The Brihadeeswarar Temple was commissioned by which Chola emperor?",
    options: ["Raja Raja I", "Rajendra Chola", "Kulottunga", "Narasimhavarman"],
    answer: "Raja Raja I",
  },
  {
    question: "What is the main architectural style of South Indian temples?",
    options: ["Nagara", "Dravida", "Vesara", "Pala"],
    answer: "Dravida",
  },
  {
    question: "Kedarnath Temple is part of which famous pilgrimage circuit?",
    options: ["Pancha Kedar", "Char Dham", "Sapta Puri", "Dwadasha Jyotirlinga"],
    answer: "Char Dham",
  },
  {
    question: "The Unakoti rock carvings are located in which northeastern state?",
    options: ["Assam", "Mizoram", "Tripura", "Meghalaya"],
    answer: "Tripura",
  },
  {
    question: "What does 'gopuram' mean in Dravidian temple architecture?",
    options: ["Inner sanctum", "Sacred tank", "Entrance gateway tower", "Pillar hall"],
    answer: "Entrance gateway tower",
  },
  {
    question: "Which temple survived the catastrophic 2013 Uttarakhand floods because of a protective boulder?",
    options: ["Tungnath", "Badrinath", "Kedarnath", "Gangotri"],
    answer: "Kedarnath",
  },
  {
    question: "What material was used to build the Bhitargaon Temple?",
    options: ["Granite", "Marble", "Terracotta brick", "Sandstone"],
    answer: "Terracotta brick",
  },
  {
    question: "The Masrur Rock-Cut Temples in Himachal Pradesh are nicknamed what?",
    options: ["Himalayan Caves", "Pyramids of the Himalayas", "Kashmir Cathedrals", "Pahari Shrines"],
    answer: "Pyramids of the Himalayas",
  },
  {
    question: "The Kailasa Temple required removal of approximately how many tonnes of rock?",
    options: ["50,000 tonnes", "100,000 tonnes", "200,000 tonnes", "500,000 tonnes"],
    answer: "200,000 tonnes",
  },
  {
    question: "Which of the following is a 'Nagara' style architectural feature?",
    options: ["Flat roof", "Curvilinear shikhara tower", "Stepped pyramid gopuram", "Cave interior"],
    answer: "Curvilinear shikhara tower",
  },
  {
    question: "What is the name of the massive capstone placed on top of the Brihadeeswarar Temple?",
    options: ["Vimana", "Shikhara", "Kalasha", "Amalaka"],
    answer: "Shikhara",
  },
  {
    question: "The Shore Temple was revealed to have underwater ruins after which event?",
    options: ["1950 Bengal Cyclone", "2004 Indian Ocean Tsunami", "1993 Latur Earthquake", "1977 Andhra Cyclone"],
    answer: "2004 Indian Ocean Tsunami",
  },
  {
    question: "In which city is the Kailasa Temple, the world's largest monolithic rock-cut structure?",
    options: ["Ajanta", "Aurangabad", "Nashik", "Pune"],
    answer: "Aurangabad",
  },
];


/* ============================================================
   SECTION 3: UTILITY FUNCTIONS
   Small helper functions used throughout the script.
   ============================================================ */

/**
 * Picks 5 random quiz questions that change every day.
 * Same questions for everyone on the same day.
 */
function getDailyQuizQuestions() {
  // Create a seed based on today's date
  const today = new Date();
  const seedString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

  // Convert seed string into a number
  let seed = 0;
  for (let i = 0; i < seedString.length; i++) {
    seed += seedString.charCodeAt(i);
  }

  // Seeded pseudo-random generator
  function seededRandom() {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  }

  // Copy questions array
  const shuffled = [...quizQuestions];

  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Return only 5 questions
  return shuffled.slice(0, 5);
}

/**
 * Returns today's Temple of the Day by using the day-of-year
 * as an index into the temples array.
 */
function getTempleOfTheDay() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  return temples[dayOfYear % temples.length];
}

/**
 * Converts a YouTube video ID into an embed URL.
 */
function getYouTubeEmbedUrl(videoId) {
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
}

/**
 * Shows a brief toast notification at the bottom of the screen.
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}


/* ============================================================
   SECTION 4: BUILDING TEMPLE CARDS
   This function creates an HTML card for a given temple object
   and returns it as a DOM element.
   ============================================================ */
function createTempleCard(temple) {
  const card = document.createElement("div");
  card.className = "temple-card";
  card.setAttribute("data-id", temple.id);

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        src="${temple.image}"
        alt="${temple.name}"
        loading="lazy"
        onerror="this.src='https://via.placeholder.com/400x200/E8621A/FFFFFF?text=${encodeURIComponent(temple.name)}'"
      />
      <span class="card-badge ${temple.famous ? 'famous' : ''}">
        ${temple.famous ? "✨ Famous" : "💎 Hidden Gem"}
      </span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${temple.name}</h3>
      <p class="card-location">📍 ${temple.city}, ${temple.state}</p>
      <p class="card-hook">${temple.uniqueFeature}</p>
      <button class="btn btn-primary card-btn explore-btn" data-id="${temple.id}">
        Explore More →
      </button>
    </div>
  `;

  // Clicking the "Explore More" button opens the modal
  card.querySelector(".explore-btn").addEventListener("click", () => {
    openModal(temple.id);
  });

  return card;
}


/* ============================================================
   SECTION 5: RENDER FUNCTIONS
   These functions fill different parts of the page with content.
   ============================================================ */

/** Fills the Hidden Gems grid with lesser-known temples */
function renderHiddenGems() {
  const grid = document.getElementById("hidden-gems-grid");
  const hiddenTemples = temples.filter((t) => !t.famous);
  hiddenTemples.forEach((temple, i) => {
    const card = createTempleCard(temple);
    // Staggered animation delay for a nice cascade effect
    card.style.animationDelay = `${i * 0.08}s`;
    grid.appendChild(card);
  });
}

/** Fills the All Temples grid with all temples */
function renderAllTemples() {
  const grid = document.getElementById("all-temples-grid");
  temples.forEach((temple, i) => {
    const card = createTempleCard(temple);
    card.style.animationDelay = `${i * 0.06}s`;
    grid.appendChild(card);
  });
}

/** Fills the city dropdown with unique city names */
function populateCityDropdown() {
  const dropdown = document.getElementById("city-dropdown");
  // Get unique cities from data
  const cities = [...new Set(temples.map((t) => t.city))].sort();
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    dropdown.appendChild(option);
  });
}

/** Filters and displays temples for a chosen city */
function renderCityTemples(selectedCity) {
  const grid = document.getElementById("city-cards-grid");
  const resultSection = document.getElementById("city-result");
  const titleEl = document.getElementById("city-result-title");

  grid.innerHTML = ""; // Clear previous results

  // Filter temples for this city; show hidden gems first
  const cityTemples = temples
    .filter((t) => t.city === selectedCity)
    .sort((a, b) => a.famous - b.famous); // hidden gems (false) first

  if (cityTemples.length === 0) {
    grid.innerHTML = `<p style="color: var(--clr-muted); text-align: center; grid-column: 1/-1;">
      No temples found for this city yet. More coming soon!
    </p>`;
  } else {
    cityTemples.forEach((temple, i) => {
      const card = createTempleCard(temple);
      card.style.animationDelay = `${i * 0.1}s`;
      grid.appendChild(card);
    });
  }

  titleEl.innerHTML = `Hidden Gems in <span>${selectedCity}</span>`;
  resultSection.classList.remove("hidden");
  // Smooth scroll to the result
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Fills the Temple of the Day card */
function renderTempleOfTheDay() {
  const totd = getTempleOfTheDay();

  document.getElementById("totd-img").src = totd.image;
  document.getElementById("totd-img").alt = totd.name;
  document.getElementById("totd-name").textContent = totd.name;
  document.getElementById("totd-location").textContent = `📍 ${totd.city}, ${totd.state}`;
  document.getElementById("totd-desc").textContent = totd.description.substring(0, 180) + "…";
  document.getElementById("totd-feature").textContent = `💎 ${totd.uniqueFeature}`;

  document.getElementById("totd-explore-btn").addEventListener("click", () => {
    openModal(totd.id);
  });
}


/* ============================================================
   SECTION 6: TEMPLE DETAIL MODAL
   Opens a popup showing full details of a temple.
   ============================================================ */
function openModal(templeId) {
  const temple = temples.find((t) => t.id === templeId);
  if (!temple) return;

  // Fill modal content
  document.getElementById("modal-img").src = temple.image;
  document.getElementById("modal-img").alt = temple.name;
  document.getElementById("modal-name").textContent = temple.name;
  document.getElementById("modal-location").textContent = `📍 ${temple.city}, ${temple.state}`;
  document.getElementById("modal-desc").textContent = temple.description;
  document.getElementById("modal-feature").textContent = temple.uniqueFeature;
  document.getElementById("modal-cost").textContent = temple.travelCost;
  document.getElementById("modal-time").textContent = temple.bestTime;

  // Set badge
  const badge = document.getElementById("modal-badge");
  badge.textContent = temple.famous ? "✨ Famous Temple" : "💎 Hidden Gem";
  badge.className = `modal-badge ${temple.famous ? "famous" : ""}`;

  
  // Set up share button
  document.getElementById("modal-share-btn").onclick = () => {
    const shareText = `Check out ${temple.name} in ${temple.city}, ${temple.state}! 🛕 ${temple.uniqueFeature}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).then(() => {
        showToast("Copied to clipboard! 🔗 Share it with friends.");
      });
    } else {
      showToast("Share: " + shareText);
    }
  };

  // Show the modal overlay
  document.getElementById("modal-overlay").classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
  document.body.style.overflow = ""; // Restore scroll
  // Clear the YouTube iframe to stop video playback
  document.getElementById("modal-video-container").innerHTML = "";
}


/* ============================================================
   SECTION 7: QUIZ SYSTEM
   Manages a 5-question daily quiz with scoring and review.
   ============================================================ */
let quizState = {
  questions: [],      // the 5 selected questions
  currentIndex: 0,    // which question we're on
  score: 0,           // how many correct
  answers: [],        // user's chosen answers
  answered: false,    // has the current question been answered
};

/** Called when user clicks "Start Quiz" */
function startQuiz() {
  quizState.questions = getDailyQuizQuestions();
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.answers = [];
  quizState.answered = false;

  document.getElementById("quiz-start").classList.add("hidden");
  document.getElementById("quiz-result").classList.add("hidden");
  document.getElementById("quiz-play").classList.remove("hidden");

  renderQuestion();
}

/** Renders the current question onto the quiz screen */
function renderQuestion() {
  const q = quizState.questions[quizState.currentIndex];
  const total = quizState.questions.length;
  const idx = quizState.currentIndex;

  // Update progress
  document.getElementById("quiz-q-count").textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById("quiz-progress-fill").style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById("quiz-question").textContent = q.question;

  // Render answer options
  const optionsContainer = document.getElementById("quiz-options");
  optionsContainer.innerHTML = "";
  q.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = option;
    btn.addEventListener("click", () => handleAnswer(option, q.answer));
    optionsContainer.appendChild(btn);
  });

  // Hide "Next" button until an option is selected
  document.getElementById("quiz-next-btn").classList.add("hidden");
  quizState.answered = false;
}

/** Called when user selects an answer option */
function handleAnswer(selected, correct) {
  if (quizState.answered) return; // Prevent double-clicking
  quizState.answered = true;

  const options = document.querySelectorAll(".quiz-option");
  options.forEach((btn) => {
    btn.classList.add("disabled"); // Disable all options
    if (btn.textContent === correct) btn.classList.add("correct");
    if (btn.textContent === selected && selected !== correct) btn.classList.add("wrong");
  });

  // Track score and user answers
  const isCorrect = selected === correct;
  if (isCorrect) quizState.score++;
  quizState.answers.push({
    question: quizState.questions[quizState.currentIndex].question,
    selected,
    correct,
    isCorrect,
  });

  // Show "Next" button (or finish button on last question)
  const nextBtn = document.getElementById("quiz-next-btn");
  nextBtn.classList.remove("hidden");
  nextBtn.textContent =
    quizState.currentIndex < quizState.questions.length - 1 ? "Next →" : "See Results 🎉";
}

/** Moves to the next question or shows results */
function nextQuestion() {
  quizState.currentIndex++;
  if (quizState.currentIndex < quizState.questions.length) {
    renderQuestion();
  } else {
    showQuizResults();
  }
}

/** Shows the final score and answer review */
function showQuizResults() {
  document.getElementById("quiz-play").classList.add("hidden");
  document.getElementById("quiz-result").classList.remove("hidden");

  const score = quizState.score;
  const total = quizState.questions.length;

  document.getElementById("quiz-score-text").textContent = `You scored ${score} / ${total}!`;

  // Pick motivational message based on score
  const messages = {
    5: ["🏆 Perfect score! You are a true temple scholar!", "🌟 Outstanding! India's heritage has no secrets from you!"],
    4: ["🎉 Excellent! You know your temples well.", "👏 Great job! One more study session and you'll be perfect!"],
    3: ["🙂 Good effort! Keep exploring Indian heritage.", "📚 Not bad! A few more visits to this site and you'll ace it."],
    2: ["🌱 Keep learning! Every journey begins with curiosity.", "😊 That's okay! Explore the temple cards and try again."],
    1: ["🪔 You've lit the first lamp of knowledge! Keep going.", "💪 Don't give up — temple history is fascinating once you dig in."],
    0: ["🔍 Start your journey! Explore the temples and try again.", "🙏 Even beginners become masters with patience. Read up and retry!"],
  };
  const msgList = messages[score] || messages[0];
  document.getElementById("quiz-motivation").textContent =
    msgList[Math.floor(Math.random() * msgList.length)];

  // Set emoji based on score
  const emojis = ["😞", "😕", "🙂", "😊", "🎉", "🏆"];
  document.getElementById("quiz-result-emoji").textContent = emojis[score];

  // Show answer review
  const reviewContainer = document.getElementById("quiz-answers-review");
  reviewContainer.innerHTML = "";
  quizState.answers.forEach((a) => {
    const item = document.createElement("div");
    item.className = `review-item ${a.isCorrect ? "" : "wrong-review"}`;
    item.innerHTML = `
      <strong>${a.isCorrect ? "✅" : "❌"} ${a.question}</strong><br/>
      ${a.isCorrect
        ? `Your answer: <em>${a.correct}</em>`
        : `Your answer: <em>${a.selected}</em> &nbsp;|&nbsp; Correct: <strong>${a.correct}</strong>`
      }
    `;
    reviewContainer.appendChild(item);
  });
}

/** Resets the quiz back to start screen */
function retryQuiz() {
  document.getElementById("quiz-result").classList.add("hidden");
  document.getElementById("quiz-start").classList.remove("hidden");
}


/* ============================================================
   SECTION 8: NAVBAR
   Adds scroll effect and mobile menu toggle.
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");

  // Add shadow on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile hamburger toggle
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}


/* ============================================================
   SECTION 9: EVENT LISTENERS & INITIALISATION
   This runs when the page has fully loaded.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

  // ----- Render page sections -----
  renderTempleOfTheDay();
  renderHiddenGems();
  renderAllTemples();
  populateCityDropdown();
  initNavbar();

  // ----- City dropdown change handler -----
  document.getElementById("city-dropdown").addEventListener("change", (e) => {
    const city = e.target.value;
    if (city) renderCityTemples(city);
    else document.getElementById("city-result").classList.add("hidden");
  });

  // ----- Modal close handlers -----
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    // Close if clicking the dark overlay (not the white modal box)
    if (e.target === document.getElementById("modal-overlay")) closeModal();
  });
  // Also close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // ----- Quiz event listeners -----
  document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
  document.getElementById("quiz-next-btn").addEventListener("click", nextQuestion);
  document.getElementById("quiz-retry-btn").addEventListener("click", retryQuiz);

  // ----- Smooth scroll for anchor links (fallback for older browsers) -----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("🛕 Temple Trails loaded successfully. Happy exploring!");
});
