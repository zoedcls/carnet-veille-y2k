// Phone Data
const nokiaPhones = [
    {
        name: "Nokia N90",
        year: "2005",
        description: "This camera-centric phone could twist and turn like a mini camcorder! The screen rotated 270 degrees - it was basically a full camera that also made calls.",
        funFact: "It had a 2-megapixel Carl Zeiss lens and could shoot video. Total flex for 2005! 📸",
        imageUrl: "nokia-n90.png", // User should replace with actual image paths
        color: "#9966ff"
    },
    {
        name: "Nokia 7600",
        year: "2003",
        description: "The teardrop/leaf phone! Completely asymmetric design that you held sideways. Fashion over function at its finest!",
        funFact: 'Called "the most radical design departure in Nokia history." Typing was an adventure! 🍃',
        imageUrl: "nokia-7600.png", // User should replace with actual image paths
        color: "#66cc99"
    },
    {
        name: "Nokia 7280",
        year: "2004",
        description: 'The legendary "lipstick phone"! No external keypad, just a spinning wheel. Came in a velvet pouch like actual jewelry.',
        funFact: "Texting was nearly impossible. But who cares? You looked AMAZING pulling this out! 💄",
        imageUrl: "nokia-7280.png", // User should replace with actual image paths
        color: "#ff69b4"
    },
    {
        name: "Nokia N-Gage",
        year: "2003",
        description: 'The "taco phone"! Gaming phone that you held sideways to talk. Combined phone + Game Boy = absolute chaos.',
        funFact: "You looked ridiculous talking on it, but the games were actually pretty fun! 🎮",
        imageUrl: "https://images.unsplash.com/photo-1629058547867-55180b00834b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1vYmlsZSUyMHBob25lfGVufDF8fHx8MTc2MTIxNzE0MXww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#33ccff"
    },
    {
        name: "Nokia 3650",
        year: "2003",
        description: "Featured a circular keypad instead of the traditional grid. It was weird, wonderful, and totally impractical!",
        funFact: "One of the first Symbian smartphones! The circular keypad made texting an adventure in finger gymnastics. 🔄",
        imageUrl: "https://images.unsplash.com/photo-1675462607210-50cbfec63150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBwaG9uZSUyMHJldHJvfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ffcc00"
    },
    {
        name: "Nokia 7270",
        year: "2004",
        description: "Compact flip phone with Art Deco styling! It came with a chain so you could wear it as jewelry. Peak fashion phone era!",
        funFact: 'Part of the Nokia "Fashion & Experimental" line. It was literally designed as a fashion accessory! 💍',
        imageUrl: "https://images.unsplash.com/photo-1731909008517-e8ece183974d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZmxpcCUyMHBob25lfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff1493"
    }
];

const lgPhones = [
    {
        name: "LG U900",
        year: "2007",
        description: 'The "Soul" phone with touch-sensitive controls that glowed red. Sleek slider design with serious futuristic vibes.',
        funFact: "The LED lights pulsed with music! It was basically a disco in your pocket. ✨",
        imageUrl: "https://images.unsplash.com/photo-1649594900763-bd4161461293?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwcGhvbmUlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc2MTIxNzE0MXww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff1493"
    },
    {
        name: "LG Chocolate",
        year: "2006",
        description: 'Glossy black slider with touch-sensitive controls! Super sleek and smooth - literally called "Chocolate" for a reason.',
        funFact: "Sold over 7 million units! The touch controls were SUPER sensitive though. Pocket dials everywhere! 🍫",
        imageUrl: "https://images.unsplash.com/photo-1675462607210-50cbfec63150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBwaG9uZSUyMHJldHJvfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#4d2600"
    },
    {
        name: "LG Shine",
        year: "2007",
        description: "Mirror-finish slider phone that was literally like holding a mirror! You could check your makeup AND make calls.",
        funFact: "The entire front was polished metal. Fingerprint magnet but SO pretty! ✨",
        imageUrl: "https://images.unsplash.com/photo-1731908998486-c903c3b662d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGFjY2Vzc29yaWVzJTIwYmxpbmd8ZW58MXx8fHwxNzYxMjE3MTQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#c0c0c0"
    },
    {
        name: "LG Prada",
        year: "2007",
        description: "Designer collaboration! First capacitive touchscreen phone BEFORE the iPhone! Super minimalist and chic.",
        funFact: "It actually came out before the iPhone! Fashion meets tech at its finest. 👜",
        imageUrl: "https://images.unsplash.com/photo-1629058547867-55180b00834b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1vYmlsZSUyMHBob25lfGVufDF8fHx8MTc2MTIxNzE0MXww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#000000"
    }
];

const siemensPhones = [
    {
        name: "Siemens Xelibri 4",
        year: "2003",
        description: "Looked like a compact mirror! Round flip phone designed to be a fashion accessory. Barely functional, totally fabulous.",
        funFact: "It came with interchangeable face plates and was sold in jewelry stores! 💎",
        imageUrl: "https://images.unsplash.com/photo-1731908998486-c903c3b662d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGFjY2Vzc29yaWVzJTIwYmxpbmd8ZW58MXx8fHwxNzYxMjE3MTQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff69b4"
    },
    {
        name: "Siemens Xelibri 8",
        year: "2004",
        description: 'The "lipstick" Xelibri! Cylindrical flip phone that looked like makeup. Answering calls was a whole aesthetic.',
        funFact: "Targeted at women who wanted their phone to match their makeup bag! So extra! 💄",
        imageUrl: "https://images.unsplash.com/photo-1738716607275-a3e1048343e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWRhenpsZWQlMjBwaG9uZXxlbnwxfHx8fDE3NjEyMTcxNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#9966ff"
    },
    {
        name: "Siemens SK65",
        year: "2004",
        description: "Featured a full QWERTY keyboard that slid out sideways! Perfect for those marathon texting sessions with your BFF.",
        funFact: "One of the first phones with a slide-out keyboard. Made you feel like a business mogul! 💼",
        imageUrl: "https://images.unsplash.com/photo-1629058547867-55180b00834b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1vYmlsZSUyMHBob25lfGVufDF8fHx8MTc2MTIxNzE0MXww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff69b4"
    },
    {
        name: "Siemens SX1",
        year: "2003",
        description: "Compact with a unique rounded square shape. One of the first smartphones with a megapixel camera!",
        funFact: "Had a removable faceplate system! Customize your phone to match your outfit! 👗",
        imageUrl: "https://images.unsplash.com/photo-1731909008517-e8ece183974d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZmxpcCUyMHBob25lfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#cc99ff"
    },
    {
        name: "Siemens Xelibri 6",
        year: "2003",
        description: "Unique swivel design that opened like a swiss army knife! Part of the experimental Xelibri fashion line.",
        funFact: "The entire Xelibri line flopped commercially but they're iconic now! Ahead of their time! 🎨",
        imageUrl: "https://images.unsplash.com/photo-1675462607210-50cbfec63150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBwaG9uZSUyMHJldHJvfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff1493"
    }
];

const variaPhones = [
    {
        name: "Motorola RAZR V3",
        year: "2004",
        description: "THE icon! Ultra-thin, ultra-cool, ultra-expensive. Flipping this open made you feel like a movie star. 💅",
        funFact: "At 13.9mm thick, it was impossibly slim. Over 130 million sold! Paris Hilton had one in every color! 🌟",
        imageUrl: "https://images.unsplash.com/photo-1731909008517-e8ece183974d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwZmxpcCUyMHBob25lfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff1493"
    },
    {
        name: "Toshiba G450",
        year: "2004",
        description: "Swivel phone with a rotating screen! The top half twisted around like a secret agent gadget. So satisfying to fidget with.",
        funFact: "Featured a motion sensor for gesture controls. Way ahead of its time! 🔄",
        imageUrl: "https://images.unsplash.com/photo-1675462607210-50cbfec63150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBwaG9uZSUyMHJldHJvfGVufDF8fHx8MTc2MTIxNzE0MHww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#9966ff"
    },
    {
        name: "Sony Xperia Play",
        year: "2011",
        description: "The PlayStation phone! Slide out the gaming controls and play actual PlayStation games on your phone. Mind. Blown. 🎮",
        funFact: "Had an actual D-pad and PlayStation buttons. Peak gaming phone before smartphones took over!",
        imageUrl: "https://images.unsplash.com/photo-1649594900763-bd4161461293?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwcGhvbmUlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc2MTIxNzE0MXww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#0066cc"
    },
    {
        name: "Sony Vaio UX",
        year: "2006",
        description: "Not quite a phone but a pocket PC! Tiny computer with a flip-up screen and QWERTY keyboard. Ultimate tech flex.",
        funFact: "Cost $1,800+ and ran Windows! You could play actual PC games on this tiny beast! 💻",
        imageUrl: "https://images.unsplash.com/photo-1696621629216-dfed30d4427d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMHRlY2hub2xvZ3klMjBnYWRnZXR8ZW58MXx8fHwxNzYxMjE1MTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#666666"
    },
    {
        name: "Samsung Juke",
        year: "2007",
        description: "A music phone that swiveled to reveal a numeric keypad. It was basically an iPod shuffle that could make calls!",
        funFact: "It had a built-in 2GB of memory and came in wild colors. The swivel mechanism was SO satisfying! 🎵",
        imageUrl: "https://images.unsplash.com/photo-1687178226704-27a0de445a89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbGQlMjBub2tpYSUyMHBob25lfGVufDF8fHx8MTc2MTIxNTE2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff6600"
    },
    {
        name: "Bedazzled Phones",
        year: "2000s",
        description: "Take any phone, add thousands of rhinestones, and BAM! The ultimate girly accessory. Blinding in sunlight. ✨",
        funFact: "Companies like Swarovski made official crystal-covered phones selling for $1000+! 💎",
        imageUrl: "https://images.unsplash.com/photo-1738716607275-a3e1048343e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWRhenpsZWQlMjBwaG9uZXxlbnwxfHx8fDE3NjEyMTcxNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        color: "#ff69b4"
    }
];

// SVG Icons as strings
const heartIcon = `<svg class="icon-xsmall pixelated" viewBox="0 0 24 24" fill="white">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
</svg>`;

const starIcon = (color) => `<svg class="icon-medium pixelated" viewBox="0 0 24 24" fill="${color}">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
</svg>`;

const sparklesIcon = (color) => `<svg class="icon-xsmall pixelated" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6"/>
</svg>`;

// Create phone card HTML
function createPhoneCard(phone) {
    return `
        <div class="phone-card myspace-box">
            <div class="phone-card-title-bar" style="background: linear-gradient(180deg, ${phone.color} 0%, ${phone.color}dd 100%);">
                <div class="phone-card-title-left">
                    ${heartIcon}
                    <span>${phone.name}</span>
                </div>
                <div class="phone-card-title-right">
                    <div class="phone-card-window-btn">_</div>
                    <div class="phone-card-window-btn">×</div>
                </div>
            </div>
            
            <div class="phone-card-content">
                <div class="phone-image-container pink-gingham">
                    <div class="phone-image-wrapper">
                        <img src="${phone.imageUrl}" alt="${phone.name}" class="phone-image pixelated">
                    </div>
                    
                    <div class="card-star-decoration">
                        ${starIcon(phone.color)}
                    </div>
                    
                    <div class="year-badge pixelated" style="background-color: ${phone.color};">
                        ${phone.year}
                    </div>
                </div>
                
                <div class="phone-info" style="border-top: 4px solid ${phone.color};">
                    <div class="phone-name-section">
                        <h3 class="phone-name" style="color: ${phone.color};">
                            ★ ${phone.name} ★
                        </h3>
                    </div>
                    
                    <p class="phone-description">
                        ${phone.description}
                    </p>
                    
                    <div class="fun-fact-box" style="background-color: ${phone.color}10; border-color: ${phone.color};">
                        <div class="fun-fact-header">
                            ${sparklesIcon(phone.color)}
                            <p class="fun-fact-title" style="color: ${phone.color};">
                                FUN FACT!
                            </p>
                        </div>
                        <p class="fun-fact-text">
                            ${phone.funFact}
                        </p>
                    </div>
                    
                    <div class="card-pixel-divider">
                        <div class="pixel" style="background-color: ${phone.color};"></div>
                        <div class="pixel pink"></div>
                        <div class="pixel" style="background-color: ${phone.color};"></div>
                        <div class="pixel pink"></div>
                        <div class="pixel" style="background-color: ${phone.color};"></div>
                    </div>
                </div>
            </div>
            
            <div class="floating-heart">
                <svg class="icon-small pixelated" viewBox="0 0 24 24" fill="#ff1493">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
            </div>
        </div>
    `;
}

// Render phone grids
function renderPhoneGrid(phones, gridId) {
    const grid = document.getElementById(gridId);
    if (grid) {
        grid.innerHTML = phones.map(phone => createPhoneCard(phone)).join('');
    }
}


let currentIndex = 0;
let slideIndex = 0;

const entries = [
  {
    title: "BRAT — CHARLI XCX",
    subtitle: "Manifeste visuel",
    body: `
      <p>
        La direction artistique de <em>Brat</em> adopte une esthétique brute
        et volontairement agressive, rompant avec les codes visuels de la pop.
      </p>
      <p>
        Elle détourne les références Y2K en les rendant inconfortables,
        évoquant les interfaces numériques primitives et la culture DIY.
      </p>
    `,
    images: [
      "assets/images/brat/1.jpg",
      "assets/images/brat/2.jpg",
      "assets/images/brat/3.jpg"
    ]
  },

  {
    title: "PC MUSIC",
    subtitle: "Pop hyperdigitale",
    body: `
      <p>
        PC Music développe une esthétique artificielle,
        inspirée des interfaces numériques et de la publicité.
      </p>
    `,
    images: [
      "assets/images/pc-music/1.jpg",
      "assets/images/pc-music/2.jpg"
    ]
  }

  // ➕ jusqu’à MSCHF
];

function openEntry(index) {
    currentIndex = index;
    slideIndex = 0;

    const entry = entries[index];

    document.getElementById("entry-title").innerText = entry.title;
    document.getElementById("entry-subtitle").innerText = entry.subtitle;
    document.getElementById("entry-body").innerHTML = entry.body;

    const track = document.getElementById("carousel-track");
    track.innerHTML = entry.images.map(img => `<img src="${img}">`).join("");
    track.style.transform = "translateX(0)";

    document.getElementById("entry-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeEntry() {
    document.getElementById("entry-modal").classList.add("hidden");
    document.body.style.overflow = "";
}

function nextEntry() {
    openEntry((currentIndex + 1) % entries.length);
}

function prevEntry() {
    openEntry((currentIndex - 1 + entries.length) % entries.length);
}

document.querySelector(".carousel-btn.next").onclick = () => {
    const track = document.getElementById("carousel-track");
    slideIndex = (slideIndex + 1) % track.children.length;
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
};

document.querySelector(".carousel-btn.prev").onclick = () => {
    const track = document.getElementById("carousel-track");
    slideIndex = (slideIndex - 1 + track.children.length) % track.children.length;
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
};
