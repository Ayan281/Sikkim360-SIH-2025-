let button = document.querySelector(".explore-btn");
button.addEventListener("click", () => {
  document
    .getElementById("virtual-tour")
    .scrollIntoView({ behavior: "smooth" });
});
document.getElementById("start-tour").addEventListener("click", () => {
  video.play();
  document.getElementById("start-tour").style.display = "none";
});

let Ai_Guru_btn = document.querySelector(".Help_Ai");
Ai_Guru_btn.addEventListener("click", () => {
  document.querySelector("#AiMonk").scrollIntoView({ behavior: "smooth" });
});
let h2reach = document.querySelector(".Reach");
h2reach.addEventListener("click", () => {
  document
    .querySelector(".hero-overlay")
    .scrollIntoView({ behavior: "smooth" });
});

let evntcalender = document.querySelector(".events");
evntcalender.addEventListener("click", () => {
  document
    .querySelector(".calender-container")
    .scrollIntoView({ behavior: "smooth" });
});

let Archive_btn = document.querySelector(".About");
Archive_btn.addEventListener("click", () => {
  document.querySelector("#AiMonk").scrollIntoView({ behavior: "smooth" });
});

//virtual 360 and card section
const video = document.getElementById("my-360-video");
let p2 = document.querySelector(".p-360");
let stop = document.getElementById("stop-button");
stop.addEventListener("click", () => {
  video.pause();
  document.getElementById("start-tour").style.display = "inline-block";
});
// document.addEventListener("keydown", (e) => {
//   // Spacebar key is either ' ' or 'Spacebar' depending on browser
//   if (e.code === "Space") {
//     e.preventDefault(); // prevents page scrolling on spacebar
//     if (!video.paused) {
//       video.pause();
//       start.style.display = "inline-block";
//       stop.style.display = "none";
//     } else {
//       video.play();
//       start.style.display = "none";
//       stop.style.display = "inline-block";
//     }
//   }
// });
// Rumtek
let cngbtn0 = document.getElementById("mon1");
cngbtn0.addEventListener("click", () => {
  p2.innerHTML = `
    <h2>Rumtek Monastery</h2>
    <p>
      Known as the "largest" monastery in Sikkim, Rumtek is located in East Sikkim, 
      about 23 kilometers from Gangtok. Founded in 1734, it serves as a primary seat 
      of the Karma Kagyu lineage of Tibetan Buddhism. It's celebrated for its unique 
      Tibetan architecture and houses rare Buddhist art, relics, and scriptures.
    </p>
    <button id="start-tour">Start Virtual Tour</button>
    <div class="map-container" style="margin-top:15px;">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3545.788995050866!2d88.56190567068603!3d27.288485538998074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6a30f1e34741b%3A0x317cb60253a00c9e!2sRumtek%20Monastery!5e0!3m2!1sen!2sin!4v1757682275895!5m2!1sen!2sin"
        width="100%" height="250" style="border:0; border-radius:10px;" 
        allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>`;

  video.src = "monastery.mp4";
  video.load();

  let start = document.getElementById("start-tour");
  start.addEventListener("click", () => {
    video.play();
    start.style.display = "none";
  });
});
//  monastery data
const monasteries = [
  {
    id: "mon5",
    title: "Enchy Monastery",
    description: `
      The literal meaning of Enchey Monastery is the "Solitary Monastery".Its sacredness is
 attributed to the belief that Khangchendzonga and Yabdean–theprotectingdeities– reside in
 this monastery.established in 1909 above Gangtok
 The monastery is topped by a shining golden cupola
    `,
    video: "monastery.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3544.272858644787!2d88.61659097523993!3d27.335936776397492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6ba848fe4b38f%3A0xf1c23957008e31e8!2sEnchey%20Monastery!5e0!3m2!1sen!2sin!4v1761645379246!5m2!1sen!2sin" 
  },
  {
    id: "mon6",
    title: "Phodong Monastery",
    description: `
      Its sacred due to its historical significance as a major Kargyupa sect monastery, its beautiful
 ancient murals, and its role as an important pilgrimage andlearningcenter for over 260 monks
 It is located 28 kilometres from Gangtok.It was built in the early 18th century but an older
 monastery had pre-existed the current one
    `,
    video: "tashiding.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3541.809517072099!2d88.58124557524283!3d27.412871476352656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6bba53187e157%3A0xefa19c90b60b6591!2sPhodong%20Monastery!5e0!3m2!1sen!2sin!4v1761645504983!5m2!1sen!2sin"
  },
  {
    id: "mon7",
    title: "Dubdi Monastery",
    description: `
      The literal meaning of 'Dubdi' in local language is "the retreat".
 It was also known as theHermit'sCell after its ascetic founder Lhatsun Namkha Jigme
 Dubdi Monastery is sacred as It was built to commemorate the founding of the Sikkimese.It is the only monastery (purported now as the first monastery built in Sikkim) surviving out of the four built at that time,.
    `,
    video: "enchey.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3543.2933391841434!2d88.22741727524108!3d27.36655287637966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e688bc40b54c35%3A0x9be6bac98c197ef0!2sDubdi%20Buddhist%20Monastery%20-%20Yuksom%2C%20West%20Sikkim%20District%2C%20Sikkim%2C%20India!5e0!3m2!1sen!2sin!4v1761645600689!5m2!1sen!2sin"
  },
  {
    id: "mon8",
    title: "SanghakChoeling Monastery",
    description: `
       It was established in the 17th century by Lama Lhatsün Chempo, is one of the oldest monasteries in
 Pelling, about 10 km from Gyalshing city in the Gyalshing district in Northeast Indian state of
 SikkimSangachoeling Monastery is sacred due to its age.It reflects its connection to tantric mysticism.
    `,
    video: "rumtek.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3545.4931194677315!2d88.21911177523855!3d27.2977516764198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e686f3ff6fffe1%3A0x36e7637e5a978139!2sSanghak%20Choeling%20Monastery!5e0!3m2!1sen!2sin!4v1761645686288!5m2!1sen!2sin",
  },
  {
    id: "mon9",
    title: "Lingdum Monastery",
    description: `
      It is praised for itsscenicsettinga midstlushgreenery; this monastery offers a beautiful and tranquil setting that is often overlooked by tourists. It is also known as Ranka Monastery near Ranka in Sikkim, North East India, about an hour's drive from Gangtok. It was completed in 1999.
    `,
    video: "rumtek.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113422.02997526436!2d88.42812409726564!3d27.330758299999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6a4ea715f64e5%3A0x9e10cb82afaa7dda!2sLingdum%20Zurmang%20Kagyu%20Monastery!5e0!3m2!1sen!2sin!4v1761645791386!5m2!1sen!2sin",
  },
  {
    id: "mon10",
    title: "Labrang Monastery",
    description: `
      It was located in Mangan district, Sikkim, India.The monastery houses amuseum with a large collection of Buddha statues, sutras and murals.This monastery is known for itsdistinctarchitecturalstyle and is considered one of the most important Buddhist monasteries in Sikkim.
    `,
    video: "rumtek.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3541.645079380912!2d88.57688397524299!3d27.418000076349625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6bbbc3dfbc32d%3A0x9722eb2f499e4e48!2sLabrang%20Monastery!5e0!3m2!1sen!2sin!4v1761645858623!5m2!1sen!2sin",
  },
  {
    id: "mon11",
    title: "Kartok Monastery",
    description: `
      In Pakyong, a town in the foothills of the Himalayas located in the East Sikkim district by the side of a lake, this monastery is noted for itsvibrantTibetandesign, smooth red structure, and scenic setting..
    `,
    video: "rumtek.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3547.3101811966153!2d88.58543007523646!3d27.240799576453124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6a7b8024d1677%3A0xd2b0be6addf3222e!2sKartok%20Monastery!5e0!3m2!1sen!2sin!4v1761645920158!5m2!1sen!2sin",
  },
  {
    id: "mon12",
    title: "Phodong Monastery",
    description: `It is located 28 kilometres from Gangtok.known for itsvintageartifacts and paintings. The monastery has a residence of approximately 260 monks and has a numerous collection of some ancient murals.
    `,
    video: "rumtek.mp4",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3541.809517072099!2d88.58124557524283!3d27.412871476352656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6bba53187e157%3A0xefa19c90b60b6591!2sPhodong%20Monastery!5e0!3m2!1sen!2sin!4v1761645504983!5m2!1sen!2sin"
  },
];

// Function to load selected monastery
function loadMonastery(monastery) {
  p2.innerHTML = `
    <h2>${monastery.title}</h2>
    <p>${monastery.description}</p>
    <button id="start-tour">Start Virtual Tour</button>
    <div class="map-container" style="margin-top:15px;">
      <iframe src="${monastery.map}"
        width="100%" height="250" style="border:0; border-radius:10px;"
        allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>`;

  video.src = monastery.video;
  video.load();

  document.getElementById("start-tour").addEventListener("click", () => {
    video.play();
    document.getElementById("start-tour").style.display = "none";
  });
}

// Add click listeners dynamically
monasteries.forEach((monastery) => {
  document.getElementById(monastery.id).addEventListener("click", () => {
    loadMonastery(monastery);
  });
});

// Pemayangtse
let cngbtn = document.getElementById("mon2");
cngbtn.addEventListener("click", () => {
  p2.innerHTML = `
    <h2>Pemayangtse Monastery</h2>
    <p>
      Pemayangtse Monastery, meaning "Perfect Sublime Lotus," was founded in 1705 
      near Pelling in West Sikkim. A key feature is the top floor, which houses a 
      seven-tiered painted wooden structure depicting Guru Rinpoche's Heavenly Palace.
    </p>
    <button id="start-tour">Start Virtual Tour</button>
    <div class="map-container" style="margin-top:15px;">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3545.254581608548!2d88.24671428062858!3d27.305220015604064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e685d35d570dcf%3A0xbba9d8f51db0ca38!2sPemayangtse%20Monastery!5e0!3m2!1sen!2sin!4v1757682119522!5m2!1sen!2sin"
        width="100%" height="250" style="border:0; border-radius:10px;" 
        allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>`;

  video.src = "monastery.mp4";
  video.load();

  document.getElementById("start-tour").addEventListener("click", () => {
    video.play();
    document.getElementById("start-tour").style.display = "none";
  });
});

// Tashiding
let cngbtn2 = document.getElementById("mon3");
cngbtn2.addEventListener("click", () => {
  p2.innerHTML = `
    <h2>Tashiding Monastery</h2>
    <p>
      Referred to as the "heart of Sikkim," Tashiding Monastery is located on a hilltop 
      in West Sikkim, between the Rathong chu and Rangeet rivers. Founded in 1641, 
      it belongs to the Nyingma sect of Tibetan Buddhism. The monastery is famous 
      for the belief that a visit can purify the soul.
    </p>
    <button id="start-tour">Start Virtual Tour</button>
    <div class="map-container" style="margin-top:15px;">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3545.136037952742!2d88.29529967523897!3d27.30893077641318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e685fca06dc171%3A0x92150f5f129db887!2sTashiding%20Monastery!5e0!3m2!1sen!2sin!4v1757681945550!5m2!1sen!2sin"
        width="100%" height="250" style="border:0; border-radius:10px;" 
        allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>`;

  video.src = "monastery.mp4";
  video.load();

  document.getElementById("start-tour").addEventListener("click", () => {
    video.play();
    document.getElementById("start-tour").style.display = "none";
  });
});

// Ralang
let cngbtn3 = document.getElementById("mon4");
cngbtn3.addEventListener("click", () => {
  p2.innerHTML = `
    <h2>Ralang Monastery</h2>
    <p>
      Ralang Monastery, or Ralong Palchen Choling, is in the Namchi district, near Ravangla. 
      The original monastery was founded in the 18th century, with the new, more accessible 
      structure completed in 1995. It is part of the Karma Kagyu lineage and is known 
      for its vibrant festivals.
    </p>
    <button id="start-tour">Start Virtual Tour</button>
    <div class="map-container" style="margin-top:15px;">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3544.51075103231!2d88.33267277523966!3d27.32849637640182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e69ab876f2e433%3A0xe595a93fb0b1c33e!2sRalang%20New%20Monastery!5e0!3m2!1sen!2sin!4v1757681621786!5m2!1sen!2sin"
        width="100%" height="250" style="border:0; border-radius:10px;" 
        allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>`;

  video.src = "monastery.mp4";
  video.load();

  document.getElementById("start-tour").addEventListener("click", () => {
    video.play();
    document.getElementById("start-tour").style.display = "none";
  });
});

/*Ai Monk*/
const API_KEY = "AIzaSyAq9bvzvkr-W7mcDZ4iL2bffbIzov5Hnu0";
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

function scrollToBottom() {
  chatBox.scrollTo({
    top: chatBox.scrollHeight,
    behavior: "smooth",
  });
}

function addMessage(text, sender, isLoading = false) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);

  if (sender === "bot") {
    const avatar = document.createElement("img");
    avatar.src = "monk_949548.png";
    avatar.alt = "Monk";
    msg.appendChild(avatar);

    const bubble = document.createElement("span");
    bubble.textContent = text;
    bubble.classList.add("bubble");
    msg.appendChild(bubble);

    if (isLoading) msg.classList.add("loading"); // mark as loading
  } else {
    msg.textContent = text;
  }

  chatBox.appendChild(msg);
  scrollToBottom();
  return msg;
}

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  const loadingMsg = addMessage("...", "bot", true);

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" +
        API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a monk from Sikkim. Answer in a warm, spiritual tone. Keep responses concise but informative. User: ${text}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "⚠️ No reply from Gemini.";

    // replace only bubble text, not avatar
    const bubble = loadingMsg.querySelector("span");
    if (bubble) bubble.textContent = reply;

    loadingMsg.classList.remove("loading");
    scrollToBottom();
  } catch (err) {
    console.error(err);
    const bubble = loadingMsg.querySelector("span");
    if (bubble) bubble.textContent = "⚠️ Error: Could not reach Gemini API.";
  }
}

userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") sendMessage();
});

// Searh Documents
let result = document.getElementById("aiheading");
let srch = document.getElementById("searchdoc");
srch.addEventListener("keypress", (e) => {
  if (srch.value == "ayan azmi") alert("Welcome back, Ayan Azmi!");
  if (srch.value === "rumtek") {
    result.innerHTML = `
        <h2>Rumtek Monastery</h2>
        <embed src="java_basic certificate.pdf" type="application/pdf" width="100%" height="400px" />
        
        <br><br>
        <a href="java_basic certificate.pdf" download>
          <button>📥 Download PDF</button>
        </a>
      `;
  }
  if (e.key === "Enter") alert("Searching for: " + srch.value);
});

// booking section
const monasteryTours = [
  {
    id: 1,
    name: "Rumtek Monastery Sacred Journey",
    duration: "3 Days",
    price: "₹5,500",
    rating: 4.8,
    image: "../src/assets/rumtek-monastery.jpg",
    features: ["Guided meditation", "Cultural immersion", "Traditional meals"],
    description: "Experience the spiritual heart of Sikkim at Rumtek Monastery",
    type: "spiritual",
  },
  {
    id: 2,
    name: "Pemayangtse Monastery Trek",
    duration: "2 Days",
    price: "₹3,200",
    rating: 4.7,
    image: "../src/assets/pemayangtse-monastery.jpg",
    features: ["Mountain trekking", "Ancient artifacts", "Panoramic views"],
    description: "Ancient monastery with breathtaking Kanchenjunga views",
    type: "weekend",
  },
  {
    id: 3,
    name: "Enchey Monastery Heritage Tour",
    duration: "1 Day",
    price: "₹3,800",
    rating: 4.6,
    image: "../src/assets/enchey-monastery.jpg",
    features: ["Heritage walk", "Prayer ceremonies", "Local crafts"],
    description: "200-year-old monastery in the heart of Gangtok",
    type: "popular",
  },
  {
    id: 4,
    name: "Tashiding Golden Triangle",
    duration: "4 Days",
    price: "₹2,000",
    rating: 4.9,
    image: "../src/assets/tashiding-monastery.jpg",
    features: ["Multi-monastery", "Sacred sites", "Festival experiences"],
    description: "Sacred pilgrimage covering three holy monasteries",
    type: "luxury",
  },
];
let hbooking = document.querySelectorAll("#hotel-booking");
hbooking.forEach((btn) => {
  btn.addEventListener("click", () => {
    window.open(
      "https://sikkimtourism.gov.in/Public/TravellerEssentials/viewpackagedetails?packageid=86&establishmentid=NR20A063"
    );
  });
});

const nearbyAttractions = [
  {
    id: 1,
    name: "Nathu La Pass",
    type: "Mountain Pass",
    description:
      "High-altitude Indo-China border pass with stunning mountain views and historical significance",
    image: "Nathula-Pass-with-Clear-sky-and-snow.webp",
    altitude: "4,310m",
    distance: "54km from Gangtok",
  },
  {
    id: 2,
    name: "Changu Lake",
    type: "Alpine Lake",
    description:
      "Sacred glacial lake surrounded by snow-capped mountains, perfect for nature photography",
    image: "changu.jpeg",
    altitude: "3,753m",
    distance: "40km from Gangtok",
  },
  {
    id: 3,
    name: "Yumthang Valley",
    type: "Valley of Flowers",
    description:
      "Pristine valley known for its rhododendron blooms and hot springs",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM7jaQ6eN2ikil2B1L8zcRAbdkivm1Z6uUjQ&s",
    altitude: "3,564m",
    distance: "148km from Gangtok",
  },
  {
    id: 4,
    name: "Gurudongmar Lake",
    type: "Sacred Lake",
    description:
      "One of the highest lakes in the world, revered by both Buddhists and Sikhs",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaTdclnyikmARQzVBvwMNppzkGdzDhe_z9LA&s",
    altitude: "5,430m",
    distance: "190km from Gangtok",
  },
  {
    id: 5,
    name: "Zuluk Silk Route",
    type: "Historic Route",
    description:
      "Ancient trade route with 32 hairpin bends offering spectacular valley views",
    image: "silk-route.jpeg",
    altitude: "3,048m",
    distance: "92km from Gangtok",
  },
  {
    id: 6,
    name: "Pelling Skywalk",
    type: "Adventure Spot",
    description:
      "Glass skywalk offering panoramic views of Kanchenjunga and surrounding peaks",
    image: "skywalk.webp",
    altitude: "2,150m",
    distance: "115km from Gangtok",
  },
];

const culturalEvents = [
  {
    date: new Date(2025, 7, 8), // August 8, 2025
    name: "Tendong Lho Rum Faat",
    type: "cultural",
    location: "Tendong Hill, South Sikkim",
    description:
      "Annual thanksgiving festival of the Lepcha community commemorating Mount Tendong’s protection of the people. :contentReference[oaicite:0]{index=0}",
  },
  {
    date: new Date(2025, 1, 13), // ~ March 13, 2025 (Bhumchu festival)
    name: "Bhumchu Festival",
    type: "religious",
    location: "Tashiding Monastery, West Sikkim",
    description:
      "Sacred holy-water vase ceremony at Tashiding Monastery, predicting fortunes for the year. :contentReference[oaicite:1]{index=1}",
  },
  {
    date: new Date(2025, 11, 18), // December 18, 2025
    name: "Kagyed Dance",
    type: "monastery",
    location: "Rumtek & Phodong Monasteries",
    description:
      "Masked ‘Chaam’ dances at major monasteries ushering in the Sikkimese new year; held in December. :contentReference[oaicite:2]{index=2}",
  },
  {
    date: new Date(2025, 8, 24), // August 24, 2025
    name: "Pang Lhabsol",
    type: "festival",
    location: "Ralang / Pemayangtse, Sikkim",
    description:
      "Worship of Mt. Kangchenjunga with masked dances and celebration of Lepcha-Bhutia treaty; typically end of August. :contentReference[oaicite:3]{index=3}",
  },
  {
    date: new Date(2025, 0, 10), // February 10, 2025
    name: "Losar (Tibetan New Year)",
    type: "religious",
    location: "Monasteries across Sikkim",
    description:
      "Tibetan-Buddhist New Year celebrated with prayer rituals and masked dances in Sikkim. :contentReference[oaicite:4]{index=4}",
  },
];

// Global variables
let currentMonth = 10 - 1; // bcz the month is 0 index based
let currentYear = 2025;
let currentFilter = "popular";

// Initialize the website
document.addEventListener("DOMContentLoaded", function () {
  renderTours();
  renderAttractions();
  renderCalendar();
  renderUpcomingEvents();
  setupEventListeners();
});

// Tab switching functionality
function switchTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.remove("active");
  });

  // Remove active class from all tab buttons
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  // Show selected tab content
  document.getElementById(tabName + "-content").classList.add("active");

  // Add active class to clicked tab button
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active");
}
let irctcbtn = document.querySelectorAll(".service-btn");
irctcbtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    window.open("https://www.confirmtkt.com/");
  });
});

// Filter tours functionality
function filterTours(type) {
  currentFilter = type;

  // Update active quick option
  document.querySelectorAll(".quick-option").forEach((option) => {
    option.classList.remove("active");
  });
  event.target.classList.add("active");

  renderTours();
}

// Render monastery tours
function renderTours() {
  const toursGrid = document.getElementById("tours-grid");
  const filteredTours =
    currentFilter === "popular"
      ? monasteryTours
      : monasteryTours.filter((tour) => tour.type === currentFilter);

  toursGrid.innerHTML = filteredTours
    .map(
      (tour) => `
    <div class="tour-card clickable" onclick="openBookingModal('${
      tour.name
    }', '${tour.price}')">
      <div class="tour-image">
        <img src="${tour.image}" alt="${
        tour.name
      }" onerror="this.style.display='none'">
        <div class="tour-badge">${tour.duration}</div>
      </div>
      <div class="tour-content">
        <div class="tour-header">
          <h3 class="tour-name">${tour.name}</h3>
          <div class="tour-rating">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon>
            </svg>
            <span>${tour.rating}/5</span>
          </div>
        </div>
        <p class="tour-description">${tour.description}</p>
        <div class="tour-features">
          ${tour.features
            .map((feature) => `<span class="tour-feature">${feature}</span>`)
            .join("")}
        </div>
        <div class="tour-footer">
          <div>
            <span class="tour-price-label">From </span>
            <span class="tour-price">${tour.price}</span>
            <span class="tour-price-label">/person</span>
          </div>
          <button class="book-btn interactive-btn">Book Now</button>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// Render nearby attractions
function renderAttractions() {
  const attractionsGrid = document.getElementById("attractions-grid");

  attractionsGrid.innerHTML = nearbyAttractions
    .map(
      (attraction) => `
    <div class="attraction-card clickable" onclick="showAttractionDetails('${attraction.name}')">
      <div class="attraction-image">
        <img src="${attraction.image}" alt="${attraction.name}" onerror="this.style.display='none'">
        <div class="attraction-type">${attraction.type}</div>
      </div>
      <div class="attraction-content">
        <h3 class="attraction-name">${attraction.name}</h3>
        <p class="attraction-description">${attraction.description}</p>
        <div class="attraction-details">
          <span>Altitude: ${attraction.altitude}</span>
          <span>${attraction.distance}</span>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// Calendar functionality
function renderCalendar() {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  document.getElementById(
    "current-month"
  ).textContent = `${monthNames[currentMonth]} ${currentYear}`;

  const daysContainer = document.getElementById("calendar-days");
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const today = new Date();

  let daysHTML = "";

  // Previous month days
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) {
    daysHTML += `<div class="calendar-day other-month">${
      prevMonthDays - i
    }</div>`;
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear, currentMonth, day);
    const isToday = date.toDateString() === today.toDateString();
    const hasEvent = culturalEvents.some(
      (event) =>
        event.date.getDate() === day &&
        event.date.getMonth() === currentMonth &&
        event.date.getFullYear() === currentYear
    );

    let classes = "calendar-day";
    if (isToday) classes += " today";
    if (hasEvent) classes += " has-event";

    daysHTML += `<div class="${classes}" onclick="showDayEvents(${day})">${day}</div>`;
  }

  // Next month days
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
  const remainingCells = totalCells - (firstDay + daysInMonth);
  for (let day = 1; day <= remainingCells; day++) {
    daysHTML += `<div class="calendar-day other-month">${day}</div>`;
  }

  daysContainer.innerHTML = daysHTML;
}

function changeMonth(direction) {
  currentMonth += direction;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  } else if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar();
  renderUpcomingEvents();
}

function renderUpcomingEvents() {
  const eventsContainer = document.getElementById("upcoming-events-list");
  const upcomingEvents = culturalEvents
    .filter((event) => event.date >= new Date())
    .sort((a, b) => a.date - b.date)
    .slice(0, 5);

  eventsContainer.innerHTML = upcomingEvents
    .map(
      (event) => `
    <div class="event-item ${
      event.type
    } clickable" onclick="showEventDetails('${event.name}')">
      <div class="event-date">${event.date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })}</div>
      <div class="event-name">${event.name}</div>
      <div class="event-location">${event.location}</div>
    </div>
  `
    )
    .join("");
}

// Search functionality
function searchTours() {
  const destination = document.getElementById("destination-input").value;
  const date = document.getElementById("travel-date").value;
  const travelers = document.getElementById("travelers-select").value;

  if (!destination && !date && !travelers) {
    alert("Please fill at least one search field");
    return;
  }

  // Simulate search results
  alert(
    `Searching for tours to ${destination || "Sikkim"} ${
      date ? "on " + date : ""
    } ${travelers ? "for " + travelers + " travelers" : ""}. ${
      monasteryTours.length
    } tours found!`
  );

  // Scroll to tours section
  document
    .getElementById("tours-content")
    .scrollIntoView({ behavior: "smooth" });
}

// Booking functionality
function bookService(serviceType) {
  const serviceNames = {
    irctc: "IRCTC Train Booking",
    redbus: "RedBus Travel",
    flights: "Flight Booking",
    "monastery-stays": "Monastery Guesthouses",
    "heritage-hotels": "Heritage Hotels",
    homestays: "Budget Homestays",
  };

  openBookingModal(serviceNames[serviceType], "Contact for pricing");
}

function openBookingModal(serviceName, price) {
  const modal = document.getElementById("booking-modal");
  const modalBody = modal.querySelector(".modal-body h3");
  modalBody.textContent = `Book: ${serviceName}`;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeBookingModal() {
  const modal = document.getElementById("booking-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Event details functionality
function showEventDetails(eventName) {
  const event = culturalEvents.find((e) => e.name === eventName);
  if (!event) return;

  const modal = document.getElementById("event-modal");
  const modalBody = document.getElementById("modal-body");

  modalBody.innerHTML = `
    <h3>${event.name}</h3>
    <div style="margin-bottom: 1rem;">
      <strong>Date:</strong> ${event.date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}
    </div>
    <div style="margin-bottom: 1rem;">
      <strong>Location:</strong> ${event.location}
    </div>
    <div style="margin-bottom: 1rem;">
      <strong>Type:</strong> ${
        event.type.charAt(0).toUpperCase() + event.type.slice(1)
      } Event
    </div>
    <div style="margin-bottom: 1.5rem;">
      <strong>Description:</strong><br>
      ${event.description}
    </div>
    <button class="submit-btn" onclick="openBookingModal('${
      event.name
    }', 'Free Entry')">
      Join Event
    </button>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function showDayEvents(day) {
  const dayEvents = culturalEvents.filter(
    (event) =>
      event.date.getDate() === day &&
      event.date.getMonth() === currentMonth &&
      event.date.getFullYear() === currentYear
  );

  if (dayEvents.length === 0) {
    alert("No events on this day");
    return;
  }

  showEventDetails(dayEvents[0].name);
}

function showAttractionDetails(attractionName) {
  const attraction = nearbyAttractions.find((a) => a.name === attractionName);
  if (!attraction) return;

  const modal = document.getElementById("event-modal");
  const modalBody = document.getElementById("modal-body");

  modalBody.innerHTML = `
    <h3>${attraction.name}</h3>
    <div style="margin-bottom: 1rem;">
      <strong>Type:</strong> ${attraction.type}
    </div>
    <div style="margin-bottom: 1rem;">
      <strong>Altitude:</strong> ${attraction.altitude}
    </div>
    <div style="margin-bottom: 1rem;">
      <strong>Distance:</strong> ${attraction.distance}
    </div>
    <div style="margin-bottom: 1.5rem;">
      <strong>Description:</strong><br>
      ${attraction.description}
    </div>
    <button class="submit-btn" onclick="openBookingModal('${attraction.name} Tour', 'Starting from ₹2,500')">
      Book Tour
    </button>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeEventModal() {
  const modal = document.getElementById("event-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Form submission
function setupEventListeners() {
  document
    .getElementById("booking-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = {
        name: document.getElementById("full-name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        checkIn: document.getElementById("check-in").value,
        guests: document.getElementById("guests").value,
        requests: document.getElementById("special-requests").value,
      };

      // Simulate booking confirmation
      alert(
        `Booking confirmed for ${formData.name}! Check-in: ${formData.checkIn} for ${formData.guests} guests. Confirmation email sent to ${formData.email}`
      );

      closeBookingModal();
      document.getElementById("booking-form").reset();
    });

  // Close modals when clicking outside
  document
    .getElementById("booking-modal")
    .addEventListener("click", function (e) {
      if (e.target === this) {
        closeBookingModal();
      }
    });

  document
    .getElementById("event-modal")
    .addEventListener("click", function (e) {
      if (e.target === this) {
        closeEventModal();
      }
    });

  // Escape key to close modals
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeBookingModal();
      closeEventModal();
    }
  });
}

// Add ripple effect to buttons
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("interactive-btn")) {
    const btn = e.target;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement("span");
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
    `;

    btn.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
});

// Add CSS for ripple animation
const style = document.createElement("style");
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// news letter and youtube vlogs section
function openModal(modalId) {
  document.getElementById(modalId + "-modal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  document.getElementById(modalId + "-modal").style.display = "none";
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
    document.body.style.overflow = "auto";
  }
};

// Add floating animation to phones
document.addEventListener("DOMContentLoaded", function () {
  const phones = document.querySelectorAll(".phone");
  phones.forEach((phone, index) => {
    phone.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
  });

  // Set CSS custom properties for floating animation
  document
    .querySelector(".phone-1")
    .style.setProperty(
      "--phone-transform",
      "rotate(-30deg) translateY(-150px) translateX(-100px)"
    );
  document
    .querySelector(".phone-2")
    .style.setProperty("--phone-transform", "rotate(0deg) translateY(-200px)");
  document
    .querySelector(".phone-3")
    .style.setProperty(
      "--phone-transform",
      "rotate(30deg) translateY(-150px) translateX(100px)"
    );
  document
    .querySelector(".phone-4")
    .style.setProperty(
      "--phone-transform",
      "rotate(-30deg) translateY(150px) translateX(-100px)"
    );
  document
    .querySelector(".phone-5")
    .style.setProperty(
      "--phone-transform",
      "rotate(30deg) translateY(150px) translateX(100px)"
    );
  document
    .querySelector(".center-phone")
    .style.setProperty("--phone-transform", "rotate(0deg)");
});
