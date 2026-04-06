/* ===== Products Data - ElecZio ===== */
/* Yahan sab products ka data hai — real images + detail page support */

const PRODUCTS = [
  {
    id: 1,
    name: "OG Tempered Glass",
    price: 299,
    category: "protection",
    emoji: "🛡️",
    img: "images/tempered-glass.jpg",
    badge: "Bestseller",
    desc: "9H hardness OG Glass with ESD protection for iPhone 17 Pro Max. Anti-scratch, fingerprint resistant, ultra-clear.",
    rating: 5,
    fullDesc: "The OG Glass is engineered for maximum protection with military-grade 9H hardness that resists scratches from keys, coins, and everyday objects. The ESD (Electrostatic Discharge) coating repels dust and prevents static buildup, keeping your screen crystal clear at all times. Full-edge coverage ensures every corner of your display is protected. The oleophobic coating resists fingerprints and smudges, making the glass easy to clean. Installation is foolproof — the alignment frame ensures perfect bubble-free placement every time.",
    specs: [
      { label: "Hardness", value: "9H Military Grade" },
      { label: "Thickness", value: "0.33mm Ultra Thin" },
      { label: "Coverage", value: "Full Edge to Edge" },
      { label: "Compatibility", value: "iPhone 17 Pro Max" },
      { label: "Coating", value: "ESD Anti-Static + Oleophobic" },
      { label: "Transparency", value: "99.9% Crystal Clear" }
    ],
    features: ["9H scratch resistance", "ESD anti-static coating", "Anti-fingerprint oleophobic layer", "Bubble-free installation frame", "Full edge coverage", "Anti-shatter film backing"]
  },
  {
    id: 2,
    name: "65W GaN Fast Charger",
    price: 1299,
    category: "charging",
    emoji: "⚡",
    img: "images/fast-charger.jpg",
    badge: "Hot",
    desc: "65W GaN quick charger with digital display. Charges phone to 50% in 15 minutes. USB-C compatible.",
    rating: 5,
    fullDesc: "Powered by next-generation GaN (Gallium Nitride) technology, this 65W fast charger is 40% smaller than traditional chargers while delivering up to 3x more power. The built-in digital LED display shows real-time wattage output so you always know your charging speed. Multi-device protection includes over-voltage, over-current, over-temperature, and short-circuit safeguards. Compatible with all USB-C devices including laptops, tablets, and smartphones.",
    specs: [
      { label: "Max Output", value: "65W GaN" },
      { label: "Display", value: "LED Digital Wattage Screen" },
      { label: "Protocol", value: "PD 3.0 / QC 4.0" },
      { label: "Port", value: "USB-C" },
      { label: "Input", value: "100–240V Universal" },
      { label: "Safety", value: "Multi-layer Protection" }
    ],
    features: ["65W GaN technology", "Real-time digital display", "Charges phone to 50% in 15 min", "Universal 100–240V input", "Over-voltage protection", "Compact travel-friendly design"]
  },
  {
    id: 3,
    name: "Spigen Phone Case",
    price: 399,
    category: "cases",
    emoji: "📱",
    img: "images/phone-case.jpg",
    badge: null,
    desc: "Premium Spigen silicone case — smooth & woven texture variants. Shockproof, anti-yellowing, perfect fit.",
    rating: 4,
    fullDesc: "Spigen's premium silicone cases combine elegant aesthetics with serious drop protection. Available in two stunning variants — the smooth matte finish for a sleek minimalist look, and the woven basket-weave texture for a premium tactile grip. The interior microfiber lining is ultra-soft and prevents scratches on your device. Military-grade drop protection tested to MIL-STD-810G standards. The case maintains a slim profile while providing raised bezels to protect the screen and camera.",
    specs: [
      { label: "Material", value: "Premium Liquid Silicone" },
      { label: "Interior", value: "Microfiber Lining" },
      { label: "Protection", value: "MIL-STD-810G Drop Tested" },
      { label: "Variants", value: "Smooth & Woven Texture" },
      { label: "Color", value: "Saddle Brown" },
      { label: "Compatibility", value: "All iPhone Models" }
    ],
    features: ["Premium liquid silicone build", "Microfiber scratch-proof interior", "Military-grade drop protection", "Smooth & woven variants available", "Raised camera & screen bezels", "Anti-yellowing material"]
  },
  {
    id: 4,
    name: "Ronin Wireless Earbuds",
    price: 2499,
    category: "audio",
    emoji: "🎧",
    img: "images/earbuds.jpg",
    badge: "New",
    desc: "Ronin TWS earbuds with ANC, 30-hour battery, IPX5 waterproof. Crisp, immersive sound quality.",
    rating: 5,
    fullDesc: "The Ronin TWS earbuds redefine wireless audio with industry-leading Active Noise Cancellation that blocks up to 35dB of ambient noise. Dual drivers in each earbud deliver rich, balanced sound with deep bass and crisp highs. The ergonomic in-ear design with multiple ear tip sizes ensures a secure, comfortable fit for hours of listening. Touch controls on each earbud let you manage music, calls, and ANC without touching your phone. The compact charging case delivers an additional 24 hours of playtime.",
    specs: [
      { label: "Driver", value: "Dual Driver per Earbud" },
      { label: "ANC", value: "Active Noise Cancellation 35dB" },
      { label: "Battery", value: "6H + 24H (Case) = 30H Total" },
      { label: "Water Resistance", value: "IPX5" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Charging", value: "USB-C Fast Charge" }
    ],
    features: ["Active Noise Cancellation (35dB)", "30-hour total battery life", "IPX5 waterproof rating", "Bluetooth 5.3 low latency", "Touch controls on each bud", "USB-C fast charging case"]
  },
  {
    id: 5,
    name: "Ronin Magnetic Power Bank",
    price: 1899,
    category: "charging",
    emoji: "🔋",
    img: "images/power-bank.jpg",
    badge: null,
    desc: "Ronin 10000mAh magnetic wireless power bank. Built-in USB-C cable, MagSafe compatible, LED indicator.",
    rating: 4,
    fullDesc: "The Ronin Magnetic Power Bank is the ultimate on-the-go charging companion. The built-in retractable USB-C cable means you never need to carry a separate cable. The magnetic wireless charging pad snaps directly onto MagSafe-compatible iPhones for cable-free top-ups. The real-time LED battery percentage display keeps you informed. Two USB-C ports allow simultaneous charging of two devices. The textured grip material prevents slipping whether in your pocket or bag.",
    specs: [
      { label: "Capacity", value: "10,000 mAh" },
      { label: "Wireless Output", value: "15W Magnetic" },
      { label: "Wired Output", value: "22.5W USB-C" },
      { label: "Built-in Cable", value: "Retractable USB-C" },
      { label: "Display", value: "LED Battery % Indicator" },
      { label: "MagSafe", value: "Compatible" }
    ],
    features: ["10,000mAh high capacity", "15W magnetic wireless charging", "Built-in retractable USB-C cable", "MagSafe compatible", "Real-time LED battery display", "Dual device charging"]
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 3499,
    category: "audio",
    emoji: "🔊",
    img: "images/bluetooth-speaker.jpg",
    badge: "Premium",
    desc: "Ronin portable Bluetooth speaker with deep bass, 360° sound, 12-hour playtime. Built for music lovers.",
    rating: 5,
    fullDesc: "The Ronin Bluetooth Speaker delivers concert-hall sound in a compact, premium chassis. The woven metallic grille is not just for looks — it's acoustically tuned to project 360° omnidirectional sound that fills any room. Dual passive radiators amplify bass response without distortion. The premium leather-wrapped top panel adds a luxury feel while protecting the controls. At 12 hours of continuous playback, it'll outlast any party or gathering. The speaker pairs instantly via Bluetooth 5.0 and remembers your last connected device.",
    specs: [
      { label: "Sound Output", value: "30W RMS" },
      { label: "Bass", value: "Dual Passive Radiators" },
      { label: "Battery", value: "12 Hours Playtime" },
      { label: "Connectivity", value: "Bluetooth 5.0" },
      { label: "Range", value: "15 Meters" },
      { label: "Charging", value: "USB-C" }
    ],
    features: ["30W powerful output", "360° omnidirectional sound", "Dual passive bass radiators", "12-hour battery life", "Bluetooth 5.0 instant pairing", "Premium woven metallic grille"]
  },
  {
    id: 7,
    name: "Wireless Headphones",
    price: 1599,
    category: "audio",
    emoji: "🎵",
    img: "images/headphones.jpg",
    badge: null,
    desc: "Over-ear Bluetooth headphones with premium cushioning, 40-hour battery, foldable design. Studio-quality sound.",
    rating: 4,
    fullDesc: "These over-ear Bluetooth headphones are built for long listening sessions without fatigue. The memory foam ear cushions conform to the shape of your ears for a perfect, pressure-free seal that also enhances passive noise isolation. 40mm dynamic drivers deliver studio-reference sound with accurate highs, detailed mids, and punchy bass. The foldable design collapses flat for easy storage in the included carry pouch. At 40 hours of battery life, you can go days without charging.",
    specs: [
      { label: "Driver Size", value: "40mm Dynamic" },
      { label: "Battery Life", value: "40 Hours" },
      { label: "Connectivity", value: "Bluetooth 5.0 + 3.5mm" },
      { label: "Ear Cushions", value: "Memory Foam" },
      { label: "Frequency", value: "20Hz – 20kHz" },
      { label: "Design", value: "Foldable, Collapsible" }
    ],
    features: ["40mm dynamic drivers", "40-hour battery life", "Memory foam ear cushions", "Foldable compact design", "Bluetooth 5.0 + wired 3.5mm", "Built-in microphone for calls"]
  },
  {
    id: 8,
    name: "Smart Watch Opal",
    price: 4999,
    category: "accessories",
    emoji: "⌚",
    img: "images/smart-watch.jpg",
    badge: "New",
    desc: "itel Smart Watch Opal — 1.68\" AMOLED display, 100+ watch faces, health tracking, 12-month warranty.",
    rating: 5,
    fullDesc: "The itel Smart Watch Opal is a full-featured smartwatch at an unbeatable price. The 1.68-inch Super AMOLED display is vivid, bright, and always-on capable, making it easy to read in direct sunlight. Choose from 100+ watch faces to match your mood and outfit. Built-in health sensors continuously monitor heart rate, blood oxygen (SpO2), sleep quality, and stress levels. IP68 waterproofing means you can wear it in the rain or while washing hands. It comes backed by a full 12-month manufacturer warranty.",
    specs: [
      { label: "Display", value: "1.68\" Super AMOLED" },
      { label: "Watch Faces", value: "100+" },
      { label: "Health", value: "Heart Rate, SpO2, Sleep" },
      { label: "Water Resistance", value: "IP68" },
      { label: "Battery", value: "7 Days Typical Use" },
      { label: "Warranty", value: "12 Months Official" }
    ],
    features: ["1.68\" Super AMOLED display", "100+ customizable watch faces", "Heart rate & SpO2 monitoring", "Sleep & stress tracking", "IP68 waterproof", "12-month official warranty"]
  },
  {
    id: 9,
    name: "LED Emergency Light",
    price: 899,
    category: "accessories",
    emoji: "💡",
    img: "images/led-light.jpg",
    badge: "Trending",
    desc: "Portable LED emergency lantern with 24 LEDs, USB rechargeable, 3 brightness modes, carry handle.",
    rating: 4,
    fullDesc: "This portable LED emergency lantern is an essential for every Pakistani household. With 24 high-output LEDs, it can illuminate an entire room during load-shedding. Three brightness modes (High / Medium / Low) let you conserve battery based on your needs. The built-in rechargeable battery charges via standard USB and provides up to 8 hours of runtime on low mode. The robust carry handle lets you hang it from a hook or carry it room-to-room. Compact enough to store in a drawer but powerful enough to light your entire home.",
    specs: [
      { label: "LEDs", value: "24 High-Output LEDs" },
      { label: "Modes", value: "3 Brightness Levels" },
      { label: "Runtime", value: "Up to 8 Hours" },
      { label: "Charging", value: "USB Rechargeable" },
      { label: "Handle", value: "Foldable Carry Handle" },
      { label: "Use Case", value: "Load-shedding / Camping" }
    ],
    features: ["24 high-output LED array", "3 adjustable brightness modes", "Up to 8 hours runtime", "USB rechargeable battery", "Foldable carry handle", "Compact room-to-room portable"]
  },
  {
    id: 10,
    name: "ZUK PD27W Cable",
    price: 349,
    category: "charging",
    emoji: "🔌",
    img: "images/zuk-cable.jpg",
    badge: null,
    desc: "ZUK PD27W braided cable — Type-C to Lightning, transparent connectors, LED light, 1 meter length.",
    rating: 4,
    fullDesc: "The ZUK PD27W cable features a premium nylon braid with transparent illuminated connectors that glow during charging. Supporting 27W Power Delivery, it charges your iPhone or iPad at full speed via USB-C to Lightning connection. The reinforced strain relief at both ends prevents fraying. Compatible with all USB-C chargers and supports fast data transfer alongside rapid charging.",
    specs: [
      { label: "Max Power", value: "27W PD" },
      { label: "Connectors", value: "Type-C to Lightning" },
      { label: "Length", value: "1 Meter" },
      { label: "Material", value: "Nylon Braided" },
      { label: "Feature", value: "Transparent LED Connectors" },
      { label: "Compatibility", value: "iPhone / iPad" }
    ],
    features: ["27W fast charging PD", "Type-C to Lightning", "Glowing transparent connectors", "Nylon braided anti-tangle", "Reinforced strain relief", "Fast data transfer"]
  },
  {
    id: 11,
    name: "Wireless Charging Pad",
    price: 799,
    category: "charging",
    emoji: "🌀",
    img: null,
    badge: null,
    desc: "15W Qi wireless charging pad. Universal compatibility, non-slip base, LED indicator, ultra-thin design.",
    rating: 5,
    fullDesc: "Experience the freedom of cable-free charging with this ultra-thin 15W wireless charging pad. Simply place your Qi-compatible phone on the pad and charging begins instantly — no plugging in required. The non-slip silicone base keeps the pad in place on your desk while the subtle LED indicator confirms your device is charging. The ultra-slim 5mm profile looks sleek on any surface. Compatible with all Qi-certified devices including iPhones, Samsung Galaxy, and more.",
    specs: [
      { label: "Output", value: "15W Max Wireless" },
      { label: "Standard", value: "Qi Certified" },
      { label: "Thickness", value: "5mm Ultra-Slim" },
      { label: "Base", value: "Non-Slip Silicone" },
      { label: "Indicator", value: "LED Charging Status" },
      { label: "Compatibility", value: "All Qi Devices" }
    ],
    features: ["15W fast wireless charging", "Qi universal standard", "Ultra-slim 5mm profile", "Non-slip silicone base", "LED status indicator", "Compatible with all Qi phones"]
  },
  {
    id: 12,
    name: "Phone Ring Holder",
    price: 199,
    category: "accessories",
    emoji: "💍",
    img: null,
    badge: "Sale",
    desc: "360° rotating metal ring stand. Universal compatibility, prevents drops, doubles as a kickstand.",
    rating: 4,
    fullDesc: "This sleek metal ring holder is one of the most useful phone accessories you can own. Attach it to the back of any phone case with the 3M adhesive and instantly have a secure finger grip that prevents accidental drops. The 360° rotating ring and 180° hinge give you infinite positioning options — prop your phone horizontally or vertically at any angle as a hands-free kickstand. Compatible with wireless charging when positioned flat.",
    specs: [
      { label: "Rotation", value: "360° Ring + 180° Hinge" },
      { label: "Material", value: "Zinc Alloy Metal" },
      { label: "Adhesive", value: "3M Industrial Grade" },
      { label: "Wireless Charging", value: "Compatible when flat" },
      { label: "Compatibility", value: "Universal (all phones)" },
      { label: "Function", value: "Grip + Kickstand" }
    ],
    features: ["360° full rotation ring", "180° adjustable hinge kickstand", "Zinc alloy premium metal", "3M industrial adhesive", "Wireless charging compatible", "Universal phone compatibility"]
  },
  {
    id: 13,
    name: "Camera Lens Film",
    price: 249,
    category: "protection",
    emoji: "📷",
    img: "images/lens-film.jpg",
    badge: null,
    desc: "Camera lens protector film for Infinix, Vivo V60 Lite & V60 Pro. Scratch-proof, crystal clear, easy install.",
    rating: 4,
    fullDesc: "Protect your precious camera lenses with this precision-cut lens film set. Each pack includes multiple lens films designed specifically for your phone model — Infinix Smart 10, Vivo V60 Lite, and Vivo V60 Pro variants available. The ultra-thin film is virtually invisible once applied and does not affect photo or video quality in any way. Scratch-proof surface keeps lenses looking brand new. The kit includes an alignment tool for perfectly centered, bubble-free installation every time.",
    specs: [
      { label: "Compatibility", value: "Infinix / Vivo V60 Series" },
      { label: "Material", value: "Tempered Film" },
      { label: "Thickness", value: "Ultra-Thin" },
      { label: "Clarity", value: "99.9% Transparent" },
      { label: "Quantity", value: "Pack of 2 Sets" },
      { label: "Install", value: "Alignment Frame Included" }
    ],
    features: ["Precision model-specific fit", "Scratch-proof tempered film", "99.9% optical clarity", "No effect on photo quality", "Bubble-free installation", "Alignment frame included"]
  },
  {
    id: 14,
    name: "Audionic Open-Ear Buds",
    price: 2999,
    category: "audio",
    emoji: "🎵",
    img: "images/audionic-earbuds.jpg",
    badge: "New",
    desc: "Audionic open-ear TWS earbuds — sport clip design, ambient sound, premium metallic finish, 24-hour battery.",
    rating: 5,
    fullDesc: "Audionic's open-ear sport earbuds revolutionize how you listen on the go. The clip-on design sits outside the ear canal, letting ambient sound in so you stay aware of your surroundings while still enjoying your music. The premium metallic finish gives these earbuds a luxurious look unlike any standard earbud. The ergonomic sport clip ensures they stay securely in place during workouts, running, or daily commutes. The compact charging case fits easily in any pocket.",
    specs: [
      { label: "Design", value: "Open-Ear Clip" },
      { label: "Battery", value: "6H + 18H (Case) = 24H" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Awareness", value: "Ambient Sound Mode" },
      { label: "Finish", value: "Premium Metallic" },
      { label: "Charging", value: "USB-C" }
    ],
    features: ["Open-ear ambient design", "Sport clip secure fit", "24-hour total battery", "Bluetooth 5.3", "Premium metallic finish", "Awareness-safe listening"]
  },
  {
    id: 15,
    name: "Ronin Buzz Earphones",
    price: 599,
    category: "audio",
    emoji: "🎧",
    img: "images/ronin-buzz.jpg",
    badge: null,
    desc: "Ronin Buzz Type-C wired earphones — HiFi sound, 13mm dynamic driver, hands-free calling, noise isolation.",
    rating: 4,
    fullDesc: "The Ronin Buzz earphones deliver rich HiFi audio through a massive 13mm dynamic driver — much larger than typical earphones. Type-C connectivity means no dongles needed for modern Android phones. The in-ear design provides passive noise isolation, blocking out background noise so you can focus on your music or calls. The inline microphone and control button allow hands-free calling and music control without touching your phone. Tangle-free flat cable design.",
    specs: [
      { label: "Driver", value: "13mm Dynamic" },
      { label: "Connector", value: "Type-C" },
      { label: "Sound", value: "HiFi Audio" },
      { label: "Microphone", value: "Inline Hands-Free" },
      { label: "Cable", value: "Flat Tangle-Free" },
      { label: "Compatibility", value: "All Type-C Devices" }
    ],
    features: ["13mm large dynamic driver", "Type-C direct connection", "HiFi sound quality", "Hands-free inline mic", "Noise isolation in-ear fit", "Flat tangle-free cable"]
  },
  {
    id: 16,
    name: "Zero Atom Pro 2 Buds",
    price: 1899,
    category: "audio",
    emoji: "🎵",
    img: "images/zero-atom-pro.jpg",
    badge: "Hot",
    desc: "Zero Atom Pro 2 TWS buds — Qualcomm Mic, SEIC tuning, 40-hour playtime, gaming mode, 40ms low latency.",
    rating: 5,
    fullDesc: "The Zero Atom Pro 2 Buds are engineered for audiophiles and gamers alike. Qualcomm's advanced microphone system delivers crystal-clear call quality with SEIC environmental noise cancellation. The SEIC-tuned drivers produce studio-accurate sound with detailed highs, balanced mids, and punchy bass. Gaming mode drops latency to just 40ms for completely synchronized audio-video experience. The impressive 40-hour total battery life keeps you going all week on a single charge.",
    specs: [
      { label: "Mic", value: "Qualcomm + SEIC" },
      { label: "Battery", value: "40 Hours Total" },
      { label: "Gaming Mode", value: "40ms Low Latency" },
      { label: "Warranty", value: "365 Days" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Driver", value: "SEIC Tuned" }
    ],
    features: ["Qualcomm microphone system", "SEIC audio tuning", "40-hour total battery", "40ms gaming low latency", "365-day warranty", "Bluetooth 5.3"]
  },
  {
    id: 17,
    name: "USB-C OTG Adapter",
    price: 299,
    category: "accessories",
    emoji: "🔗",
    img: "images/usb-otg.jpg",
    badge: null,
    desc: "Metal USB-C OTG adapter with keychain — connect USB drives, keyboards & mice to any Type-C phone or laptop.",
    rating: 4,
    fullDesc: "This compact metal USB-C OTG adapter instantly transforms your Type-C phone or laptop into a USB host device. Connect USB flash drives, keyboards, mice, card readers, and more with zero setup required. The gunmetal zinc alloy housing is built to last through years of daily use. The included keychain ring keeps it always within reach — clip it to your keys or bag and never leave home without it. Plug-and-play compatibility means it works instantly with any Android phone, iPad, or laptop.",
    specs: [
      { label: "Type", value: "USB-C to USB-A OTG" },
      { label: "Material", value: "Zinc Alloy Metal" },
      { label: "Compatibility", value: "Android / iPad / Laptop" },
      { label: "Feature", value: "Keychain Ring Included" },
      { label: "Standard", value: "USB 3.0 OTG" },
      { label: "Setup", value: "Plug & Play" }
    ],
    features: ["USB-C to USB-A OTG", "USB 3.0 speed", "Zinc alloy durable build", "Keychain ring included", "Plug & play no setup", "Universal compatibility"]
  },
  {
    id: 18,
    name: "Ronin Encore Charger",
    price: 899,
    category: "charging",
    emoji: "⚡",
    img: "images/ronin-encore.jpg",
    badge: null,
    desc: "Ronin Encore 2.4A dual-port charger with cable — Android & Type-C variants, universal compatibility, fast charge.",
    rating: 4,
    fullDesc: "The Ronin Encore charger kit comes complete with both the charger and cable in one box — everything you need right out of the box. The dual USB-A output delivers up to 2.4A per port for simultaneous fast charging of two devices. The Euro-compatible plug design works with Pakistan's standard power sockets. Available in Android (Micro-USB) and Type-C cable variants. The smart IC chip automatically detects your device and delivers the optimal charging current to protect battery health.",
    specs: [
      { label: "Output", value: "2.4A per Port" },
      { label: "Ports", value: "Dual USB-A" },
      { label: "Cable Included", value: "Yes (Android or Type-C)" },
      { label: "Plug", value: "Universal Euro Plug" },
      { label: "Protection", value: "Smart IC Chip" },
      { label: "Compatibility", value: "All Smartphones" }
    ],
    features: ["2.4A fast charging output", "Dual USB-A ports", "Cable included in box", "Android & Type-C variants", "Smart IC battery protection", "Universal Euro plug"]
  },
  {
    id: 19,
    name: "Ronin Eminence Buds",
    price: 3499,
    category: "audio",
    emoji: "🎧",
    img: "images/ronin-eminence.jpg",
    badge: "Premium",
    desc: "Ronin Eminence ANC+ENC earbuds — 42dB noise cancel, 50-hour battery, wireless charging case, gold edition.",
    rating: 5,
    fullDesc: "The Ronin Eminence represents the pinnacle of TWS earbuds engineering. Active Noise Cancellation reaches an industry-leading 42dB — the deepest silence you'll experience in any earbuds at this price. ENC (Environmental Noise Cancellation) on the microphone ensures your voice comes through perfectly clean on calls even in noisy environments. The premium ivory-gold finish is inspired by luxury audio equipment. The wireless charging case means you never need to find a cable to charge. An incredible 50-hour total battery life means a full week of listening.",
    specs: [
      { label: "ANC", value: "42dB Active Noise Cancel" },
      { label: "ENC", value: "Environmental Noise Cancel" },
      { label: "Battery", value: "50 Hours Total" },
      { label: "Case Charging", value: "Wireless + USB-C" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Design", value: "Ivory Gold Edition" }
    ],
    features: ["42dB ANC deepest noise cancel", "ENC clear call microphone", "50-hour total battery", "Wireless charging case", "Bluetooth 5.3", "Luxury ivory-gold design"]
  },
  {
    id: 20,
    name: "Calme 4G Prime Phone",
    price: 5999,
    category: "accessories",
    emoji: "📱",
    img: "images/calme-phone.jpg",
    badge: "New",
    desc: "Calme 4G Prime — touch screen keypad phone with 4G, hotspot, WhatsApp, YouTube, TikTok support.",
    rating: 4,
    fullDesc: "The Calme 4G Prime bridges the gap between feature phones and smartphones. It supports full 4G internet so you can run WhatsApp, YouTube, TikTok, and Facebook without any issues. The touch screen display makes navigation intuitive, while the physical keypad ensures easy dialing even for older users. The built-in WiFi hotspot lets you share your 4G connection with other devices. A massive battery keeps you connected all day. Perfect for users who want modern connectivity in a familiar phone form.",
    specs: [
      { label: "Network", value: "4G LTE" },
      { label: "Display", value: "Touch Screen" },
      { label: "Keypad", value: "Physical + Touch" },
      { label: "Hotspot", value: "WiFi Hotspot" },
      { label: "Apps", value: "WhatsApp, YouTube, TikTok" },
      { label: "Brand", value: "Calme" }
    ],
    features: ["4G LTE fast internet", "Touch screen + keypad", "WiFi hotspot sharing", "WhatsApp & social apps", "YouTube & TikTok support", "Long battery life"]
  },
  {
    id: 21,
    name: "MagSafe Clear Case",
    price: 499,
    category: "cases",
    emoji: "📱",
    img: "images/magsafe-case.jpg",
    badge: "New",
    desc: "Transparent MagSafe-compatible iPhone case. Built-in magnet ring, crystal clear, slim fit, wireless charging ready.",
    rating: 5,
    fullDesc: "This ultra-clear MagSafe-compatible case features a precision-engineered magnetic ring aligned to Apple's MagSafe standard, allowing seamless attachment to MagSafe chargers, wallets, and mounts. The transparent TPU construction shows off your iPhone's design while adding drop protection. The raised bezels protect your screen and camera from flat-surface scratches.",
    specs: [{ label: "Compatibility", value: "MagSafe / Wireless Charging" }, { label: "Material", value: "Clear TPU" }, { label: "Feature", value: "Built-in Magnet Ring" }, { label: "Style", value: "Ultra Transparent" }, { label: "Protection", value: "Raised Bezel Drop Guard" }, { label: "Fit", value: "All iPhone Models" }],
    features: ["MagSafe magnet ring built-in", "Ultra-clear transparent body", "Wireless charging compatible", "Raised screen & camera bezels", "Slim & lightweight fit", "Anti-yellowing material"]
  },
  {
    id: 22,
    name: "Faster F-9T Earphones",
    price: 549,
    category: "audio",
    emoji: "🎧",
    img: "images/faster-f9t.jpg",
    badge: null,
    desc: "Faster F-9T Type-C wired earphones. Real Sound tuning, ear-hook sport design, plug & play, HiFi audio.",
    rating: 4,
    fullDesc: "The Faster F-9T earphones are engineered for real sound reproduction with a sport ear-hook design that keeps them secure during workouts and commutes. Type-C plug & play means instant compatibility with modern Android phones. The dual ear-hook fit distributes weight evenly so you forget you're wearing them. The in-line controls let you manage calls and music without touching your phone.",
    specs: [{ label: "Model", value: "F-9T" }, { label: "Connector", value: "Type-C Plug & Play" }, { label: "Design", value: "Sport Ear-Hook" }, { label: "Sound", value: "Real Sound HiFi Tuning" }, { label: "Controls", value: "Inline Mic & Button" }, { label: "Brand", value: "Faster" }],
    features: ["Type-C plug & play", "Sport ear-hook secure fit", "HiFi Real Sound tuning", "Inline mic & controls", "Dual ear-hook design", "Universal Type-C compatibility"]
  },
  {
    id: 23,
    name: "Ronin Gaming Earbuds",
    price: 2299,
    category: "audio",
    emoji: "🎮",
    img: "images/ronin-gaming-buds.jpg",
    badge: "Gaming",
    desc: "Ronin TWS gaming earbuds with RGB LED case, ultra-low latency, deep bass, long battery life.",
    rating: 5,
    fullDesc: "Designed for gamers, the Ronin Gaming Earbuds feature an illuminated RGB charging case with blue ambient lighting that looks stunning on any desk. The ultra-low latency mode eliminates audio delay for competitive gaming. Deep bass drivers deliver impactful sound for both gaming and music. The ergonomic ear fit stays secure during intense sessions.",
    specs: [{ label: "Design", value: "RGB LED Illuminated Case" }, { label: "Latency", value: "Ultra-Low Gaming Mode" }, { label: "Driver", value: "Deep Bass Dynamic" }, { label: "Connectivity", value: "Bluetooth 5.3" }, { label: "Brand", value: "Ronin" }, { label: "Use", value: "Gaming & Music" }],
    features: ["RGB illuminated case", "Ultra-low gaming latency", "Deep bass driver", "Bluetooth 5.3", "Ergonomic secure fit", "Long battery life"]
  },
  {
    id: 24,
    name: "TWS Earbuds LED Display",
    price: 1799,
    category: "audio",
    emoji: "🎵",
    img: "images/buds-led-display.jpg",
    badge: null,
    desc: "Premium TWS earbuds with LED battery display on case, dual-mic noise isolation, 40-hour total battery.",
    rating: 4,
    fullDesc: "These premium TWS earbuds feature a high-end charging case with a real-time LED battery percentage display — you always know exactly how much charge is left. The distinctive ribbed-stem design provides a secure fit and easy controls. Dual microphones on each bud deliver clear calls with ambient noise reduction. The 40-hour total battery life means you can go days between charges.",
    specs: [{ label: "Case Display", value: "LED Battery % Screen" }, { label: "Battery", value: "40 Hours Total" }, { label: "Mic", value: "Dual Microphone ENC" }, { label: "Connectivity", value: "Bluetooth 5.3" }, { label: "Design", value: "Ribbed Stem" }, { label: "Control", value: "Touch Controls" }],
    features: ["LED battery display on case", "40-hour total battery", "Dual mic noise cancellation", "Bluetooth 5.3", "Touch controls", "Ribbed-stem ergonomic design"]
  },
  {
    id: 25,
    name: "Ronin Blue Series Buds",
    price: 1999,
    category: "audio",
    emoji: "🎧",
    img: "images/ronin-blue-buds.jpg",
    badge: null,
    desc: "Ronin TWS earbuds in deep blue — ENC dual mic, ANC noise cancel, touch controls, 30-hour battery.",
    rating: 5,
    fullDesc: "The Ronin Blue Series earbuds deliver a premium audio experience wrapped in a striking deep blue and gunmetal finish. Active Noise Cancellation creates a quiet personal listening space, while ENC on the microphones ensures your voice sounds crystal clear on calls. The open-fit charging case design makes removing buds effortless. The metal L-shaped stems add a premium feel.",
    specs: [{ label: "Color", value: "Deep Blue / Gunmetal" }, { label: "ANC", value: "Active Noise Cancellation" }, { label: "ENC", value: "Environmental Noise Cancel" }, { label: "Battery", value: "30 Hours Total" }, { label: "Connectivity", value: "Bluetooth 5.3" }, { label: "Brand", value: "Ronin" }],
    features: ["Active Noise Cancellation", "ENC clear call mic", "30-hour battery life", "Deep blue premium finish", "Metal L-stem design", "Touch controls"]
  },
  {
    id: 26,
    name: "Open-Ear TWS Buds",
    price: 2199,
    category: "audio",
    emoji: "🎵",
    img: "images/open-ear-buds.jpg",
    badge: "New",
    desc: "Open-ear TWS earbuds, dual LED display case in ivory & black, 100% battery indicator, bone conduction style.",
    rating: 4,
    fullDesc: "Available in elegant ivory-gold and sleek all-black, these open-ear TWS buds sit outside the ear canal for a comfortable all-day wear without fatigue. The dual LED display on the case shows 100% battery status at a glance. The open design lets ambient sound through so you stay aware of your surroundings. Ideal for working, commuting, or exercising.",
    specs: [{ label: "Style", value: "Open-Ear Comfort" }, { label: "Colors", value: "Ivory Gold / All Black" }, { label: "Case Display", value: "LED Battery Indicator" }, { label: "Battery", value: "Long Playtime" }, { label: "Fit", value: "Non-In-Ear" }, { label: "Connectivity", value: "Bluetooth 5.3" }],
    features: ["Open-ear non-fatigue design", "Ivory & black dual variants", "LED battery display case", "Ambient sound awareness", "All-day comfort wear", "Bluetooth 5.3"]
  },
  {
    id: 27,
    name: "Ronin Copper Edition Buds",
    price: 2799,
    category: "audio",
    emoji: "🎧",
    img: "images/ronin-copper-buds.jpg",
    badge: "Premium",
    desc: "Ronin TWS earbuds in black & copper — ANC, LED ring case, dual driver, 35-hour battery, luxury finish.",
    rating: 5,
    fullDesc: "The Ronin Copper Edition is a statement in premium audio design. The warm copper interior of the charging case paired with matte black earbuds creates a luxury aesthetic. The LED-lit ring around the case base glows elegantly when open. Active Noise Cancellation isolates you from the world, while the dual drivers deliver studio-level separation between bass and highs.",
    specs: [{ label: "Finish", value: "Black & Copper Luxury" }, { label: "ANC", value: "Active Noise Cancellation" }, { label: "Driver", value: "Dual Driver" }, { label: "Battery", value: "35 Hours Total" }, { label: "Case", value: "LED Ring Illuminated" }, { label: "Brand", value: "Ronin" }],
    features: ["Luxury black & copper finish", "LED ring illuminated case", "Active Noise Cancellation", "Dual driver audio", "35-hour battery", "Premium build quality"]
  },
  {
    id: 28,
    name: "Blue Matte TWS Buds",
    price: 1499,
    category: "audio",
    emoji: "🎵",
    img: "images/blue-tws-buds.jpg",
    badge: null,
    desc: "Blue matte TWS earbuds with round case, ANC, 6-mic array, touch controls, IPX4 waterproof.",
    rating: 4,
    fullDesc: "The Blue Matte TWS Buds come in a distinctive all-blue matte finish that stands out from the crowd. The circular pebble-shaped case is compact enough to fit in any pocket. The 6-microphone array delivers exceptional call quality and ANC performance. IPX4 waterproofing handles sweat and light rain. The flat-stem bud design provides a stable fit and large touch surface for easy controls.",
    specs: [{ label: "Color", value: "Blue Matte All-Over" }, { label: "Case", value: "Round Pebble Design" }, { label: "Mic", value: "6-Microphone Array" }, { label: "Water Resistance", value: "IPX4" }, { label: "Control", value: "Touch Controls" }, { label: "Connectivity", value: "Bluetooth 5.3" }],
    features: ["All-blue matte finish", "6-mic array for ANC & calls", "IPX4 waterproof", "Compact pebble case", "Flat-stem stable fit", "Touch controls"]
  },
  {
    id: 29,
    name: "Ronin Power Bank 10000mAh (White)",
    price: 1699,
    category: "charging",
    emoji: "🔋",
    img: "images/ronin-powerbank-white.jpg",
    badge: null,
    desc: "Ronin 10000mAh power bank with built-in Lightning & USB-C cables, LED display, compact design.",
    rating: 5,
    fullDesc: "The Ronin 10000mAh White Power Bank solves the cable problem permanently — both a Lightning and USB-C cable are built directly into the unit, stored in the loop handle. The circular LED display shows exact battery percentage. A slim, compact body slips easily into any pocket or bag. Compatible with all iPhones, Android phones, AirPods, and more.",
    specs: [{ label: "Capacity", value: "10,000 mAh" }, { label: "Built-in Cables", value: "Lightning + USB-C" }, { label: "Display", value: "LED Battery % Screen" }, { label: "Color", value: "White" }, { label: "Brand", value: "Ronin" }, { label: "Ports", value: "USB-A + USB-C Output" }],
    features: ["Built-in Lightning cable", "Built-in USB-C cable", "10,000mAh capacity", "LED battery display", "Compact loop-handle design", "Universal compatibility"]
  },
  {
    id: 30,
    name: "Ronin Power Bank 20000mAh (Black)",
    price: 2299,
    category: "charging",
    emoji: "🔋",
    img: "images/ronin-powerbank-black.jpg",
    badge: "Hot",
    desc: "Ronin 20000mAh large capacity power bank with LED display, dual USB output, fast charge, matte black.",
    rating: 5,
    fullDesc: "The Ronin 20000mAh Black Power Bank is built for heavy users who need serious backup power. The high-capacity cell can charge a smartphone 4-5 times before needing a recharge. The squircle LED window on the front shows battery status and brand logo. Dual USB outputs allow charging two devices simultaneously. The matte black rubberized finish prevents slipping.",
    specs: [{ label: "Capacity", value: "20,000 mAh" }, { label: "Display", value: "LED Status Window" }, { label: "Output", value: "Dual USB-A" }, { label: "Color", value: "Matte Black" }, { label: "Charges Phone", value: "4–5 Times" }, { label: "Brand", value: "Ronin" }],
    features: ["20,000mAh high capacity", "LED status display", "Dual USB-A output", "Charges phone 4–5 times", "Matte black rubberized finish", "Fast charge support"]
  },
  {
    id: 31,
    name: "Privacy Anti-Static Glass",
    price: 399,
    category: "protection",
    emoji: "🛡️",
    img: "images/privacy-glass.jpg",
    badge: "Bestseller",
    desc: "Privacy Anti-Static tempered glass for iPhone 16 Pro Max. 450 AB Glue, anti-spy, premium GLISS coating.",
    rating: 5,
    fullDesc: "The GLISS Privacy Glass blocks side-viewing angles so only the person directly in front of the screen can see content — perfect for banking, messaging, and sensitive data. The 450 AB Full Glue ensures edge-to-edge adhesion with zero lifting. Anti-static coating prevents dust accumulation. Specifically engineered for iPhone 16 Pro Max with precise cutouts for camera and speaker.",
    specs: [{ label: "Privacy", value: "Anti-Spy Side Block" }, { label: "Adhesive", value: "450 AB Full Glue" }, { label: "Coating", value: "Anti-Static GLISS" }, { label: "Compatibility", value: "iPhone 16 Pro Max" }, { label: "Hardness", value: "9H" }, { label: "Brand", value: "GLISS" }],
    features: ["Privacy anti-spy coating", "450 AB full glue adhesion", "9H hardness", "Anti-static GLISS coating", "Precise iPhone 16 Pro Max fit", "Premium original glass"]
  },
  {
    id: 32,
    name: "Mini Portable Speaker",
    price: 699,
    category: "audio",
    emoji: "🔊",
    img: "images/mini-speaker.jpg",
    badge: null,
    desc: "Mini crackle-texture Bluetooth speaker. 5 vibrant colors, LED light, FM radio, USB TF card support.",
    rating: 4,
    fullDesc: "This compact mini Bluetooth speaker packs impressive sound into a palm-sized cylinder. The crackle-finish texture comes in 5 vibrant colors: white, green, blue, black, and pink. Built-in LED mood light adds ambiance. FM radio and TF card slot allow music playback without a phone. Rechargeable via USB, making it perfect for home, outdoors, or travel.",
    specs: [{ label: "Colors", value: "5 Variants Available" }, { label: "Features", value: "LED + FM Radio + TF Card" }, { label: "Charging", value: "USB Rechargeable" }, { label: "Connectivity", value: "Bluetooth + FM + TF Card" }, { label: "Size", value: "Compact Palm-Sized" }, { label: "Finish", value: "Crackle Texture" }],
    features: ["5 vibrant color options", "Built-in LED mood light", "FM radio support", "TF card music playback", "USB rechargeable", "Compact portable design"]
  },
  {
    id: 33,
    name: "Ronin iCord Lightning Earphones",
    price: 649,
    category: "audio",
    emoji: "🎧",
    img: "images/ronin-icord.jpg",
    badge: null,
    desc: "Ronin iCord wired earphones for iPhone — Lightning connector, HiFi sound, inline mic, plug & play iOS.",
    rating: 4,
    fullDesc: "The Ronin iCord is specifically designed for iPhone users with a Lightning connector for direct plug & play — no adapter required. The iconic earbud design sits comfortably in the ear for long listening sessions. HiFi sound tuning delivers clear vocals and punchy bass. The 3-button inline remote allows volume, track, and call control. Compatible with all Lightning-port iPhones.",
    specs: [{ label: "Connector", value: "Apple Lightning" }, { label: "Sound", value: "HiFi Stereo" }, { label: "Remote", value: "3-Button Inline" }, { label: "Mic", value: "Built-in Microphone" }, { label: "Compatibility", value: "All Lightning iPhones" }, { label: "Brand", value: "Ronin" }],
    features: ["Apple Lightning direct connection", "No adapter needed", "HiFi stereo sound", "3-button inline remote", "Built-in microphone", "Plug & play iOS"]
  },
  {
    id: 34,
    name: "Audionic Gaming Earbuds",
    price: 2599,
    category: "audio",
    emoji: "🎮",
    img: "images/audionic-gaming-buds.jpg",
    badge: "Gaming",
    desc: "Audionic TWS gaming earbuds in green — RGB LED case, 48ms low latency, ANC, gaming + music mode.",
    rating: 5,
    fullDesc: "Audionic's gaming earbuds are built for the ultimate competitive advantage. The alien-inspired green chassis with RGB lighting strip inside the case creates a striking gaming setup aesthetic. The 48ms ultra-low latency mode ensures zero audio delay in games. ANC keeps background noise out during intense matches. The buds switch seamlessly between gaming mode and music mode.",
    specs: [{ label: "Latency", value: "48ms Ultra-Low" }, { label: "ANC", value: "Active Noise Cancellation" }, { label: "Case", value: "RGB Illuminated" }, { label: "Color", value: "Gaming Green" }, { label: "Brand", value: "Audionic" }, { label: "Modes", value: "Gaming + Music" }],
    features: ["48ms ultra-low latency", "RGB illuminated gaming case", "Active Noise Cancellation", "Gaming green design", "Dual mode gaming/music", "Touch controls"]
  },
  {
    id: 35,
    name: "Saiya TWS Earbuds",
    price: 1299,
    category: "audio",
    emoji: "🎵",
    img: "images/saiya-buds.jpg",
    badge: null,
    desc: "Saiya TWS earbuds with leather-finish case, ENC noise cancel, 28-hour battery, touch controls.",
    rating: 4,
    fullDesc: "The Saiya TWS Earbuds come in a distinctive leather-textured oval charging case that looks premium on any surface. The compact bean-shaped earbuds fit snugly in the ear with passive noise isolation. ENC (Environmental Noise Cancellation) ensures clear calls even in noisy environments. The 28-hour total battery life keeps you going all day and beyond.",
    specs: [{ label: "Case Finish", value: "Leather Texture Oval" }, { label: "ENC", value: "Environmental Noise Cancel" }, { label: "Battery", value: "28 Hours Total" }, { label: "Design", value: "Bean-Shaped Buds" }, { label: "Control", value: "Touch Controls" }, { label: "Brand", value: "Saiya" }],
    features: ["Premium leather-texture case", "ENC noise cancellation", "28-hour battery life", "Bean-shaped comfortable fit", "Touch controls", "Passive noise isolation"]
  },
  {
    id: 36,
    name: "Saiya Aerofit Pro",
    price: 2499,
    category: "audio",
    emoji: "🎵",
    img: "images/saiya-aerofit-pro.jpg",
    badge: "New",
    desc: "Saiya Aerofit Pro open-ear hook earphones — Bluetooth 5.3, open-ear comfort, snug agile fit, IPX waterproof.",
    rating: 5,
    fullDesc: "The Saiya Aerofit Pro takes the open-ear concept further with an innovative ear-hook design that wraps securely around the ear without entering the ear canal. Open-ear comfort means no ear fatigue even after hours of use. The snug, agile design stays in place during running, cycling, or any activity. Bluetooth 5.3 provides a rock-solid, low-latency connection up to 15 meters.",
    specs: [{ label: "Design", value: "Open-Ear Hook" }, { label: "Connectivity", value: "Bluetooth 5.3" }, { label: "Fit", value: "Snug Secure Agile" }, { label: "Comfort", value: "Open-Ear No Fatigue" }, { label: "Waterproof", value: "IPX Rated" }, { label: "Brand", value: "Saiya" }],
    features: ["Open-ear hook design", "Bluetooth 5.3", "Snug & agile sport fit", "Zero ear fatigue", "IPX waterproof", "Non-in-ear comfort"]
  },
  {
    id: 37,
    name: "Black Tactical Smart Watch",
    price: 6999,
    category: "accessories",
    emoji: "⌚",
    img: "images/smart-watch-black.jpg",
    badge: "Premium",
    desc: "Tactical black smart watch with full metal bracelet, multi-dial display, health sensors, GPS tracking.",
    rating: 5,
    fullDesc: "This tactical-grade smart watch is built for those who demand both style and performance. The all-black metal bracelet and case project confidence and power. The multi-dial analog-style display shows time, steps, heart rate, and health data simultaneously. GPS tracking logs your runs and outdoor activities with precision. The robust build handles extreme conditions while maintaining a luxury appearance.",
    specs: [{ label: "Strap", value: "Full Metal Bracelet" }, { label: "Display", value: "Multi-Dial Smart Display" }, { label: "Health", value: "Heart Rate + GPS" }, { label: "Color", value: "All Black Tactical" }, { label: "Durability", value: "Military Grade" }, { label: "Battery", value: "10 Days Typical Use" }],
    features: ["Full metal tactical bracelet", "Multi-dial display", "Heart rate monitoring", "GPS activity tracking", "Military-grade durability", "All-black stealth design"]
  },
  {
    id: 38,
    name: "Ronin Smart Watch (Teal)",
    price: 5499,
    category: "accessories",
    emoji: "⌚",
    img: "images/ronin-smartwatch.jpg",
    badge: "New",
    desc: "Ronin smart watch with 1.5\" AMOLED display, teal sport strap, heart rate, call support, health tracking.",
    rating: 5,
    fullDesc: "The Ronin Smart Watch in teal sport strap is the complete smartwatch package. The large 1.5-inch round AMOLED display shows vibrant colors with crisp details. Built-in Bluetooth calling lets you answer and make calls directly from your wrist. Health sensors track heart rate, blood oxygen, sleep, steps, and calories in real time. The stainless steel case paired with the sporty teal silicone strap is both elegant and durable.",
    specs: [{ label: "Display", value: "1.5\" Round AMOLED" }, { label: "Strap", value: "Teal Sport Silicone" }, { label: "Calls", value: "Bluetooth Calling" }, { label: "Health", value: "Heart Rate, SpO2, Sleep" }, { label: "Case", value: "Stainless Steel" }, { label: "Brand", value: "Ronin" }],
    features: ["1.5\" AMOLED round display", "Bluetooth calling on wrist", "Heart rate & SpO2 sensor", "Sleep & step tracking", "Stainless steel case", "Teal sport silicone strap"]
  },

  /* ===== NEW PRODUCTS BATCH 3 - 18 new products ===== */
  { id:39, name:"Woven & Leather iPhone Case", price:449, category:"cases", emoji:"📱", img:"images/woven-leather-case.jpg", badge:null, desc:"Premium PU leather & woven-texture iPhone cases — brown smooth leather and black basket-weave variants.", rating:5, fullDesc:"Choose between two premium finishes — smooth saddle-brown PU leather for a clean luxury look, or the bold black basket-weave texture for a tactile grip and designer aesthetic. Both cases feature precise cutouts, raised camera bezels, and a soft microfiber interior.", specs:[{label:"Variants",value:"Brown Smooth / Black Woven"},{label:"Material",value:"Premium PU Leather"},{label:"Interior",value:"Soft Microfiber Lining"},{label:"Protection",value:"Raised Camera Bezel"},{label:"Texture",value:"Smooth & Basket-Weave"},{label:"Fit",value:"All iPhone Models"}], features:["Premium PU leather build","Brown smooth & black woven options","Microfiber soft interior","Raised camera protection","Precise button cutouts","Slim lightweight profile"] },
  { id:40, name:"K8 Wireless Lavalier Mic", price:1299, category:"accessories", emoji:"🎙️", img:"images/k8-wireless-mic.jpg", badge:"New", desc:"K8 wireless lavalier microphone — clip-on, plug & play Type-C, noise cancellation, for vlogs & live streaming.", rating:5, fullDesc:"The K8 wireless microphone is the ultimate tool for content creators. Clip-on transmitter pairs wirelessly with receiver that plugs into Type-C port. Environmental noise cancellation filters background sound. Perfect for TikTok, YouTube vlogs, Instagram Reels, and live streaming.", specs:[{label:"Model",value:"K8 Wireless"},{label:"Connector",value:"Type-C Plug & Play"},{label:"Type",value:"Clip-On Lavalier"},{label:"Noise Cancel",value:"Environmental NC"},{label:"Use Case",value:"Vlog / Live / Interview"},{label:"Range",value:"Up to 20 Meters"}], features:["Wireless clip-on transmitter","Type-C plug & play receiver","Environmental noise cancellation","20-meter wireless range","No app or pairing needed","Perfect for vlogs & reels"] },
  { id:41, name:"HP RGB Gaming Mouse", price:1199, category:"accessories", emoji:"🖱️", img:"images/hp-rgb-mouse.jpg", badge:null, desc:"HP wireless gaming mouse with full RGB underglow, silent click, adjustable DPI, ergonomic matte black design.", rating:5, fullDesc:"The HP RGB Gaming Mouse features a stunning full-perimeter RGB light bar that creates an impressive underglow effect. Ergonomic matte black body fits naturally in the hand. Adjustable DPI from 800 to 3200. Silent click switches reduce noise without sacrificing feedback.", specs:[{label:"Brand",value:"HP"},{label:"RGB",value:"Full Perimeter Light Bar"},{label:"DPI",value:"800 / 1600 / 3200"},{label:"Click",value:"Silent Switch"},{label:"Connectivity",value:"Wireless 2.4GHz"},{label:"Finish",value:"Matte Black Ergonomic"}], features:["Full RGB perimeter underglow","HP branded quality","Adjustable 800–3200 DPI","Silent click switches","Ergonomic matte black body","Wireless 2.4GHz connection"] },
  { id:42, name:"Audionic Spark S250 Power Bank", price:2499, category:"charging", emoji:"🔋", img:"images/audionic-spark-tesla.jpg", badge:"Hot", desc:"Audionic Spark S250 — 20000mAh, QC3.0, 22.5W PD, built-in cables. Also available: Tesla T-15 10000mAh mini.", rating:5, fullDesc:"The Audionic Spark S250 is a powerhouse 20,000mAh power bank with QC3.0 and 22.5W PD. Built-in cables mean zero carrying hassle. Bold yellow brushed-metal design stands out. Also available: Tesla T-15, a super-compact 10,000mAh mini power bank with LED display.", specs:[{label:"Capacity",value:"20,000 mAh"},{label:"Fast Charge",value:"QC 3.0 + 22.5W PD"},{label:"Cables",value:"Built-In"},{label:"Brand",value:"Audionic"},{label:"Design",value:"Yellow Brushed Metal"},{label:"Also Available",value:"Tesla T-15 10000mAh Mini"}], features:["20,000mAh high capacity","QC 3.0 fast charging","22.5W Power Delivery","Built-in charging cables","Bold yellow design","Premium Audionic brand"] },
  { id:43, name:"Alfa Wireless-N USB Adapter", price:899, category:"accessories", emoji:"📡", img:"images/alfa-wifi-adapter.jpg", badge:null, desc:"Alfa Alfanext UW24D-3DB Wireless-N USB adapter — 802.11n 2.4GHz, 3dBi antenna, Soft AP, Win & Mac support.", rating:4, fullDesc:"The Alfa Alfanext UW24D-3DB is a high-gain wireless USB adapter for desktops and laptops. The 3dBi external antenna dramatically boosts reception. Soft AP mode turns your computer into a WiFi hotspot. Compatible with Windows and Mac without additional drivers.", specs:[{label:"Model",value:"UW24D-3DB"},{label:"Standard",value:"802.11n 2.4GHz"},{label:"Antenna",value:"3dBi High Gain"},{label:"Feature",value:"Soft AP Hotspot Mode"},{label:"Compatibility",value:"Windows & Mac"},{label:"Brand",value:"Alfa Alfanext"}], features:["802.11n 2.4GHz standard","3dBi high-gain antenna","Soft AP hotspot mode","Windows & Mac compatible","Plug & play USB","Strong signal reception"] },
  { id:44, name:"Audionic Jionee Type-C Earphones", price:499, category:"audio", emoji:"🎧", img:"images/audionic-jionee-typec.jpg", badge:null, desc:"Audionic Jionee Type-C earphone — HD extra bass, HD microphone, comfortable premium tuning, plug & play.", rating:4, fullDesc:"The Audionic Jionee Type-C earphone delivers extra-bass HD audio. The HD microphone produces clear voice on calls. Inline controls let you manage music and calls. Ergonomic ear tips provide comfortable noise-isolating fit. Plug directly into any Type-C port.", specs:[{label:"Brand",value:"Audionic"},{label:"Model",value:"Jionee"},{label:"Connector",value:"Type-C"},{label:"Sound",value:"HD Extra Bass"},{label:"Mic",value:"HD Microphone"},{label:"Controls",value:"Inline Remote"}], features:["HD Extra Bass tuning","HD microphone for calls","Type-C direct connection","Inline remote controls","Comfortable ergonomic fit","Plug & play no adapter"] },
  { id:45, name:"Faster PF45W Power Bank", price:2799, category:"charging", emoji:"🔋", img:"images/faster-pf45w.jpg", badge:null, desc:"Faster PF45W — 20000mAh, 45W max, QC3.0, Type-C PD, 3 outputs, LED display, fast charge for laptops.", rating:5, fullDesc:"The Faster PF45W is a serious power station. 45W max output can fast-charge MacBooks, iPads, and laptops. QC 3.0 charges Android phones at full speed. Three simultaneous outputs allow charging three devices at once. LED digital display shows exact battery percentage and output wattage.", specs:[{label:"Brand",value:"Faster"},{label:"Capacity",value:"20,000 mAh"},{label:"Max Output",value:"45W (Laptop Charging)"},{label:"Fast Charge",value:"QC 3.0 + PD 45W"},{label:"Outputs",value:"3 Simultaneous"},{label:"Display",value:"LED Digital Screen"}], features:["45W laptop-level fast charging","20,000mAh capacity","QC 3.0 + Type-C PD","3 simultaneous outputs","LED digital display","Faster premium brand"] },
  { id:46, name:"Faster Premium TWS Earbuds", price:2199, category:"audio", emoji:"🎧", img:"images/faster-tws-gold.jpg", badge:"Premium", desc:"Faster premium TWS earbuds — silver/gold metallic case, ANC, ENC, 30-hour battery, ultra-clear sound.", rating:5, fullDesc:"The Faster Premium TWS Earbuds come in an elegantly brushed silver-gold metallic case that opens flat. The gold-tipped buds add a luxury accent. ANC and ENC combine to deliver pristine audio for both listening and calling.", specs:[{label:"Brand",value:"Faster"},{label:"Case",value:"Silver-Gold Metallic Flat"},{label:"ANC",value:"Active Noise Cancellation"},{label:"ENC",value:"Environmental Noise Cancel"},{label:"Battery",value:"30 Hours Total"},{label:"Finish",value:"Gold Metallic Buds"}], features:["Brushed silver-gold metallic case","Unique flat-book case design","Gold metallic earbuds","ANC + ENC dual noise cancel","30-hour battery life","Premium Faster brand"] },
  { id:47, name:"Ronin Iron Edge Buds", price:3299, category:"audio", emoji:"🎮", img:"images/ronin-iron-edge.jpg", badge:"Gaming", desc:"Ronin Iron Edge — personalize playtime & sound, 40ms low latency, 360° noise cancel, 40-hour battery.", rating:5, fullDesc:"The Ronin Iron Edge is the ultimate gaming earbuds with mechanical-armor charging case and gold badge emblem. Personalize your playtime with customizable EQ presets. 40ms ultra-low latency gaming mode. 360° environmental noise cancellation. 40-hour battery.", specs:[{label:"Brand",value:"Ronin"},{label:"Model",value:"Iron Edge"},{label:"Latency",value:"40ms Gaming Mode"},{label:"Noise Cancel",value:"360° Environmental NC"},{label:"Battery",value:"40 Hours Total"},{label:"Case",value:"Armor Design with Badge"}], features:["40ms ultra-low gaming latency","360° environmental noise cancel","40-hour total battery","Armor-design charging case","Personalized EQ profiles","Gold badge emblem case"] },
  { id:48, name:"Ronin Crystal Clear Buds", price:1899, category:"audio", emoji:"🎧", img:"images/ronin-crystal-buds.jpg", badge:null, desc:"Ronin TWS crystal transparent case — gold-tip buds, ANC, ENC, 28-hour battery, luxury minimal design.", rating:4, fullDesc:"The Ronin Crystal Clear Buds feature a completely transparent charging case. The gold-tipped stems add luxury. ANC creates quiet listening. ENC ensures clear calls. The minimalist aesthetic makes these one of the most visually stunning earbuds available.", specs:[{label:"Brand",value:"Ronin"},{label:"Case",value:"Crystal Transparent"},{label:"Tips",value:"Gold Metallic Stems"},{label:"ANC",value:"Active Noise Cancellation"},{label:"Battery",value:"28 Hours Total"},{label:"Style",value:"Luxury Minimal"}], features:["Crystal transparent case","Gold-tip metallic stems","ANC noise cancellation","ENC call clarity","28-hour battery","Luxury minimal aesthetic"] },
  { id:49, name:"Series X Smart Watch 7+1", price:3999, category:"accessories", emoji:"⌚", img:"images/series-x-watch.jpg", badge:"New", desc:"Series X Smart Watch — 7+1 straps, colorful X-face display, BT calling, health tracking, waterproof.", rating:4, fullDesc:"The Series X Smart Watch comes with 7+1 interchangeable straps. Vibrant X-face display is fully customizable. Bluetooth calling from your wrist. Health tracking: heart rate, blood pressure, SpO2, sleep, steps.", specs:[{label:"Straps Included",value:"7+1 Interchangeable"},{label:"Display",value:"Colorful X-Face Smart Screen"},{label:"Calling",value:"Bluetooth Calling"},{label:"Health",value:"HR, BP, SpO2, Sleep"},{label:"Water Resistance",value:"Waterproof"},{label:"Value",value:"7 Straps in Box"}], features:["7+1 interchangeable straps included","Colorful X-face display","Bluetooth calling on wrist","Heart rate & blood pressure","Blood oxygen monitoring","Waterproof design"] },
  { id:50, name:"OnePlus Premium Cases", price:599, category:"cases", emoji:"📱", img:"images/oneplus-barcelona-case.jpg", badge:null, desc:"OnePlus 9 Pro premium cases — Barcelona FC leather edition (black) & official blue silicone variant.", rating:5, fullDesc:"Two premium OnePlus 9 Pro cases — Barcelona FC Limited Edition leather in matte black with official crest, and official OnePlus blue silicone case with '+' logo. Both have precise camera cutouts and full button access.", specs:[{label:"Compatibility",value:"OnePlus 9 Pro"},{label:"Variant 1",value:"Barcelona FC Leather Edition"},{label:"Variant 2",value:"Official Blue Silicone"},{label:"Material",value:"PU Leather / Silicone"},{label:"Feature",value:"Official Licensed Design"},{label:"Camera",value:"Precise Camera Cutout"}], features:["Barcelona FC official edition","OnePlus blue silicone variant","Premium PU leather build","Official licensed design","Precise camera cutouts","OnePlus 9 Pro perfect fit"] },
  { id:51, name:"Karaoke Speaker with Mic", price:1499, category:"audio", emoji:"🎤", img:"images/karaoke-speaker.jpg", badge:"Trending", desc:"Greenmice GTS-2005 portable karaoke speaker with wireless mic, RGB LED, big sound, shoulder strap.", rating:4, fullDesc:"The Greenmice GTS-2005 portable karaoke speaker transforms any gathering into a party. Included wireless microphone connects instantly. RGB LED pulses to the beat. Carry strap lets you take the party anywhere. 3-inch speaker driver delivers room-filling sound.", specs:[{label:"Brand",value:"Greenmice GTS-2005"},{label:"Speaker",value:"3 Inch Driver"},{label:"Mic",value:"Wireless Microphone Included"},{label:"Lights",value:"RGB LED Display"},{label:"Carry",value:"Shoulder Strap"},{label:"Connectivity",value:"Bluetooth + Wireless Mic"}], features:["Wireless microphone included","3-inch big sound driver","RGB LED light display","Portable shoulder strap","Bluetooth connectivity","Perfect for parties & karaoke"] },
  { id:52, name:"Ronin Bluetooth Soundbar", price:3999, category:"audio", emoji:"🔊", img:"images/ronin-soundbar.jpg", badge:"Premium", desc:"Ronin Bluetooth soundbar — dual passive radiators, blue LED strip, 40W output, AUX + BT, desktop & TV use.", rating:5, fullDesc:"The Ronin Bluetooth Soundbar delivers 40W of room-filling sound. Premium woven grille with dual aluminum-dome passive radiators for deep bass. Signature blue LED strip creates atmospheric glow. Works via Bluetooth or AUX for TVs, laptops, and gaming setups.", specs:[{label:"Brand",value:"Ronin"},{label:"Output",value:"40W"},{label:"LED",value:"Blue Light Strip"},{label:"Connectivity",value:"Bluetooth + AUX"},{label:"Radiators",value:"Dual Passive Aluminum Dome"},{label:"Use",value:"Desktop / TV / Gaming"}], features:["40W powerful output","Blue LED atmosphere strip","Dual passive radiators","Bluetooth + AUX input","Full-length woven grille","Desktop, TV & gaming use"] },
  { id:53, name:"AirPods Pro (Original Quality)", price:4999, category:"audio", emoji:"🎧", img:"images/airpods-pro-original.jpg", badge:"Bestseller", desc:"AirPods Pro — original premium quality, ANC, transparency mode, 12-month warranty, MagSafe case.", rating:5, fullDesc:"Premium quality AirPods Pro with original-grade components and 12 months warranty. Active Noise Cancellation, Transparency Mode, MagSafe charging case, and Adaptive EQ automatically tunes sound to your ear shape.", specs:[{label:"Quality",value:"Original Premium Grade"},{label:"ANC",value:"Active Noise Cancellation"},{label:"Mode",value:"Transparency Mode"},{label:"Case",value:"MagSafe Wireless Charging"},{label:"Warranty",value:"12 Months"},{label:"EQ",value:"Adaptive Auto-EQ"}], features:["Original premium quality","Active Noise Cancellation","Transparency mode","MagSafe charging case","12-month warranty","Adaptive EQ sound tuning"] },
  { id:54, name:"itel Budsace ANC Earbuds", price:2199, category:"audio", emoji:"🎵", img:"images/itel-budsace-anc.jpg", badge:null, desc:"itel Budsace ANC — Active Noise Cancellation, SuperBass Exclusive Technology, immersive pure sound.", rating:4, fullDesc:"The itel Budsace ANC earbuds deliver immersive pure-sound powered by itel's proprietary SuperBass Exclusive Technology. Active Noise Cancellation eliminates distracting background noise. Compact round case. Stem-style buds for stable fit.", specs:[{label:"Brand",value:"itel"},{label:"Model",value:"Budsace ANC"},{label:"ANC",value:"Active Noise Cancellation"},{label:"Bass",value:"SuperBass Exclusive Tech"},{label:"Design",value:"Stem-Style Buds"},{label:"Color",value:"Space Grey"}], features:["Active Noise Cancellation","SuperBass Exclusive Technology","Pure immersive sound","Compact round charging case","Stem-style stable fit","itel brand quality"] },
  { id:55, name:"3-in-1 MagSafe Wireless Charger", price:2499, category:"charging", emoji:"🌀", img:"images/3in1-wireless-charger.jpg", badge:"New", desc:"3-in-1 foldable MagSafe wireless charger — iPhone + Apple Watch + AirPods, 15W, LED ring, compact fold.", rating:5, fullDesc:"This 3-in-1 foldable wireless charging station powers iPhone, Apple Watch, and AirPods simultaneously. MagSafe-compatible pad at 15W. Apple Watch charger and AirPods pad fold flat for travel. LED rings confirm charging status. One cable powers all three.", specs:[{label:"Devices",value:"iPhone + Watch + AirPods"},{label:"MagSafe",value:"Compatible 15W"},{label:"Design",value:"Tri-Fold Compact"},{label:"LED",value:"Ring Status Indicator"},{label:"Cable",value:"Single Cable All-in-One"},{label:"Standard",value:"Qi + MagSafe"}], features:["Charges 3 Apple devices at once","MagSafe 15W compatible","Foldable compact travel design","LED ring charging indicators","Single cable powers all","iPhone + Watch + AirPods"] },
  { id:56, name:"Kemanshi Desktop Phone Stand", price:699, category:"accessories", emoji:"📱", img:"images/kemanshi-stand.jpg", badge:null, desc:"Kemanshi universal desktop phone & tablet stand — height adjustable, anti-slip base, foldable, black.", rating:4, fullDesc:"The Kemanshi desktop stand holds your phone or tablet at the perfect viewing angle. Telescopic neck adjusts height. Anti-slip weighted base keeps stand firmly in place. Adjustable holder accommodates 4 to 12 inch devices. Folds flat for storage or travel.", specs:[{label:"Brand",value:"Kemanshi"},{label:"Compatibility",value:"Phone & Tablet Universal"},{label:"Size Range",value:"4–12 Inch Devices"},{label:"Base",value:"Anti-Slip Weighted"},{label:"Height",value:"Adjustable Telescopic"},{label:"Design",value:"Foldable Matte Black"}], features:["Universal phone & tablet fit","Height-adjustable telescopic neck","Anti-slip weighted base","4–12 inch size range","Foldable flat for travel","Matte black clean design"] },
  { id:57, name:"Wireless Mini Speaker", price:1499, category:"audio", emoji:"🔊", img:"images/wireless-speaker-mini.jpg", badge:"New", desc:"Compact wireless Bluetooth speaker — rich 360° sound, portable design, deep bass, long battery life.", rating:4, fullDesc:"The Wireless Mini Speaker packs big sound into a compact body. The 360-degree audio projection fills any room with rich, clear sound. Deep bass is delivered through a dual passive radiator system. Bluetooth 5.0 ensures a stable wireless connection up to 10 meters. Built-in rechargeable battery provides up to 8 hours of playback. Ideal for home, travel, or outdoor use.", specs:[{label:"Connectivity",value:"Bluetooth 5.0"},{label:"Range",value:"Up to 10 Meters"},{label:"Battery",value:"8 Hours Playback"},{label:"Audio",value:"360° Rich Sound"},{label:"Bass",value:"Dual Passive Radiator"},{label:"Design",value:"Portable Compact Body"}], features:["360° omnidirectional sound","Bluetooth 5.0 stable connection","8 hours battery life","Deep bass passive radiator","Portable travel-ready design","Built-in rechargeable battery"] },
  { id:58, name:"Ronin Neckband Pro", price:1899, category:"audio", emoji:"🎧", img:"images/ronin-neckband-pro.jpg", badge:"Hot", desc:"Ronin neckband Bluetooth earphones — LED display, 40hr battery, deep bass, magnetic tips, sports fit.", rating:5, fullDesc:"The Ronin Neckband Pro combines premium audio with a sleek neckband design. The signature blue LED display panel shows battery and connection status in real time. Magnetic earbuds snap together for easy storage. 40-hour battery life with fast charging means you never miss a beat. Deep bass tuning with clear highs makes every genre sound incredible. Sweat-resistant build is perfect for sports and daily commute.", specs:[{label:"Brand",value:"Ronin"},{label:"Display",value:"Blue LED Status Panel"},{label:"Battery",value:"40 Hours Playback"},{label:"Connectivity",value:"Bluetooth 5.0"},{label:"Tips",value:"Magnetic Auto-Connect"},{label:"Resistance",value:"Sweat Resistant"}], features:["Blue LED real-time display","40-hour battery life","Magnetic earbuds closure","Deep bass tuning","Bluetooth 5.0 stable","Sweat-resistant sports build"] },
  { id:59, name:"Audionic Buds Pro ANC", price:2799, category:"audio", emoji:"🎵", img:"images/audionic-buds-pro.jpg", badge:"Premium", desc:"Audionic Buds Pro — Active Noise Cancellation, premium brushed metal case, deep bass, 30hr total battery.", rating:5, fullDesc:"The Audionic Buds Pro features a premium brushed-metal charging case with a satisfying magnetic closure. Active Noise Cancellation shuts out the world so you can focus on your music. Crystal-clear highs and punchy bass are powered by 10mm dynamic drivers. Touch controls on each bud manage playback, calls, and ANC mode. 30 total hours of battery with the case keeps you going all day.", specs:[{label:"Brand",value:"Audionic"},{label:"ANC",value:"Active Noise Cancellation"},{label:"Driver",value:"10mm Dynamic Driver"},{label:"Case",value:"Brushed Metal Premium"},{label:"Total Battery",value:"30 Hours"},{label:"Controls",value:"Touch Tap Controls"}], features:["Active Noise Cancellation","Premium brushed-metal case","10mm dynamic drivers","30 hours total battery","Touch controls on each bud","Deep bass + crystal highs"] },
  { id:60, name:"Nillkin CamShield Case", price:999, category:"cases", emoji:"📱", img:"images/nillkin-camshield-cases.jpg", badge:"New", desc:"Nillkin CamShield sliding camera cover case — 4 colors, MIL-grade drop protection, slim profile.", rating:5, fullDesc:"The Nillkin CamShield case combines style with serious camera protection. A built-in sliding cover shields your camera lens when not in use — protecting against scratches and ensuring privacy. Textured diagonal ridges on the back improve grip. Military-grade drop protection tested to MIL-STD-810G standards. Available in 4 colors: Midnight Black, Navy Blue, Desert Tan, and Olive Green. Slim profile adds almost no bulk.", specs:[{label:"Brand",value:"Nillkin"},{label:"Feature",value:"Sliding Camera Cover"},{label:"Protection",value:"MIL-STD-810G Drop Tested"},{label:"Colors",value:"4 Color Options"},{label:"Texture",value:"Diagonal Ridge Grip"},{label:"Profile",value:"Ultra Slim"}], features:["Sliding camera lens cover","MIL-STD-810G drop protection","4 color variants available","Diagonal texture grip","Ultra slim profile","Privacy camera shield"] },
  { id:61, name:"Privacy Matte Tempered Glass", price:349, category:"protection", emoji:"🛡️", img:"images/privacy-glass-matte.jpg", badge:null, desc:"Privacy matte tempered glass — 9H hardness, anti-spy 30° view angle, anti-glare, universal Android fit.", rating:4, fullDesc:"The Privacy Matte Tempered Glass keeps your screen hidden from prying eyes. The 30-degree privacy filter blocks side viewing angles completely while remaining clear to you. Matte finish eliminates screen glare in bright outdoor environments. 9H hardness protects against scratches from keys and coins. Anti-fingerprint oleophobic coating keeps the glass smudge-free. Compatible with most Android smartphones.", specs:[{label:"Hardness",value:"9H Military Grade"},{label:"Privacy",value:"30° Viewing Angle Block"},{label:"Finish",value:"Anti-Glare Matte"},{label:"Coating",value:"Anti-Fingerprint"},{label:"Thickness",value:"0.33mm Ultra Thin"},{label:"Compatibility",value:"Universal Android Fit"}], features:["30° privacy side-view block","9H scratch resistance","Matte anti-glare finish","Anti-fingerprint coating","0.33mm ultra thin","Universal Android compatible"] },
  { id:62, name:"AirPods Pro 2nd Gen", price:5499, category:"audio", emoji:"🎧", img:"images/airpods-pro-2.jpg", badge:"Premium", desc:"AirPods Pro 2nd Gen — H2 chip ANC, Adaptive Transparency, MagSafe case, 30hr total, original quality.", rating:5, fullDesc:"The AirPods Pro 2nd Generation are powered by the H2 chip for next-level Active Noise Cancellation that adapts to your ear in real time. Adaptive Transparency lets the world in naturally while protecting against loud noise. Personalized Spatial Audio with head tracking creates an immersive 3D sound stage. The MagSafe charging case provides up to 30 total hours of battery. Premium original quality components with a 12-month warranty.", specs:[{label:"Chip",value:"Apple H2"},{label:"ANC",value:"Adaptive Noise Cancellation"},{label:"Mode",value:"Adaptive Transparency"},{label:"Spatial Audio",value:"Head-Tracking 3D Sound"},{label:"Total Battery",value:"30 Hours"},{label:"Case",value:"MagSafe Wireless Charging"}], features:["H2 chip processing","Adaptive Noise Cancellation","Adaptive Transparency mode","Personalized Spatial Audio","30 hours total battery","MagSafe charging case"] }
];

// ===== Product Card — clean look, clickable, links to product.html?id=X =====
function createProductCard(product) {
  const imageHTML = product.img
    ? `<div class="product-img-wrap">
         <img src="${product.img}" alt="${product.name}" class="product-img" loading="lazy" />
       </div>`
    : `<div class="product-emoji">${product.emoji}</div>`;

  return `
    <div class="product-card glass-card reveal" data-category="${product.category}"
         onclick="window.location.href='product.html?id=${product.id}'"
         style="cursor:pointer;">
      ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
      ${imageHTML}
      <div class="product-info">
        <div class="product-rating">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-footer">
          <span class="product-price">Rs. ${product.price.toLocaleString()}</span>
          <button class="btn btn-sm btn-primary add-to-cart-btn"
            onclick="event.stopPropagation(); addToCart({id:${product.id}, name:'${product.name}', price:${product.price}, emoji:'${product.emoji}', img:'${product.img || ''}'}); this.textContent='Added ✓'; setTimeout(()=>this.textContent='Add to Cart', 1500)">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}
