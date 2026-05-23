import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Initialize GoogleGenAI lazily and safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("⚠️ GEMINI_API_KEY is not configured or has default values. Falling back to local smart-assistant logic.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

async function startServer() {
  const app = express();
  app.use(express.json());

  // Shop database representation for server-side lookup or context injections
  const STORES_CONTEXT = [
    { name: "Aura Luxury", category: "Fashion", floor: 1, locationCode: "L1-101", description: "Armani and Chanel level premier high fashion, bespoke luxury apparel.", tags: ["luxury", "suits", "bags", "suits", "gowns", "perfume", "dresses"] },
    { name: "Vanguard Streetwear", category: "Fashion", floor: 2, locationCode: "L2-205", description: "Futuristic neon cyberpunk streetwear, custom hoodies, oversized track jackets, sneakers.", tags: ["cyberpunk", "sporty", "hoodies", "casual", "jacket", "neon", "sneakers"] },
    { name: "Zenith Activewear", category: "Fashion", floor: 1, locationCode: "L1-102", description: "Performance athletic wear, high-tech breathable materials, compression gear.", tags: ["running", "sport", "yoga", "gym", "sneakers", "tracksuit"] },
    { name: "Enigma Footwear", category: "Fashion", floor: 2, locationCode: "L2-206", description: "Hyper-crafted premium sneakers and high-tech orthotic leather footwear.", tags: ["shoes", "sneakers", "boots", "heels", "leather"] },
    { name: "Quantum Labs", category: "Tech", floor: 1, locationCode: "L1-104", description: "Latest electronics, virtual reality glasses, holobands, tech gears.", tags: ["vision", "vr", "smartphone", "laptop", "audio", "headset"] },
    { name: "Aether Cinema", category: "Entertainment", floor: 2, locationCode: "L2-201", description: "Interactive IMAX Laser dome cinema showcasing simulated holographics.", tags: ["movies", "shows", "imax", "vr", "popcorn"] },
    { name: "Cyber Arena", category: "Entertainment", floor: 2, locationCode: "L2-202", description: "Full-body immersion gaming booths, VR racing modules, retro holographic arcade.", tags: ["games", "arcade", "vr", "esports"] },
    { name: "Nova Sushi Bar", category: "Food", floor: 0, locationCode: "GF-05", description: "Premium magnetic-glide conveyor belt sushi, fresh high-grade sashimi.", tags: ["sushi", "japanese", "seafood", "lunch", "dinner"] },
    { name: "Sol Burger", category: "Food", floor: 0, locationCode: "GF-06", description: "Juicy organic craft burgers with solar-seared patties and synthetic spice fries.", tags: ["burger", "fastfood", "fries", "vegan", "dinner"] },
    { name: "Nebula Coffee", category: "Food", floor: 0, locationCode: "GF-07", description: "Holographic robotic barista brewing specialty organic single-origin coffee.", tags: ["coffee", "latte", "espresso", "pastires", "breakfast"] },
    { name: "Gelato Spark", category: "Food", floor: 0, locationCode: "GF-08", description: "Cryogenic flavor-sculpted liquid nitrogen gelato and futuristic desserts.", tags: ["icecream", "gelato", "sweets", "dessert"] },
  ];

  // API 1: Healthcheck & API Indicator
  app.get("/api/health", (req, res) => {
    res.json({
      status: "online",
      apiConfigured: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
      timestamp: new Date().toISOString()
    });
  });

  // API 2: Chat Assistant endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, history = [] } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Offline fallback simulations
      const lower = message.toLowerCase();
      let reply = "Hello! I am ShopCity's smart concierage. ";
      let suggestions = ["Where is Aura Luxury?", "Recommend a dining spot", "Smart parking tips"];

      if (lower.includes("parking") || lower.includes("car")) {
        reply = "Our Smart Parking grid is located on Levels P1 and P2. Level P1 has 85% occupancy, while Level P2 is currently at 45%. You can lock in parking spaces or use 'Find My Car' on our dashboard tracker.";
        suggestions = ["Where is free parking?", "Floor map L1", "Main food court"];
      } else if (lower.includes("food") || lower.includes("sushi") || lower.includes("coffee") || lower.includes("eat") || lower.includes("restaurant") || lower.includes("dinner")) {
        reply = "ShopCity features a premier sensory Ground Floor Food Court! Nova Sushi Bar uses quick conveyors, Sol Burger boasts solar-seared patties, Nebula Coffee has automated baristas, and Gelato Spark creates molecular desserts. Ask about any restaurant to view its crowd level.";
        suggestions = ["Show Sushi menu", "Are there vegetarian options?", "How busy is Sol Burger?"];
      } else if (lower.includes("fashion") || lower.includes("wear") || lower.includes("clothes") || lower.includes("dress") || lower.includes("hoodie")) {
        reply = "For shopping fashionistas, ShopCity offers: Aura Luxury on Floor 1, Vanguard Streetwear on Floor 2, Zenith Activewear on Floor 1, and beautiful shoes at Enigma Footwear on Floor 2. Look up our AI Fashion Matcher on the top bar for precise looks!";
        suggestions = ["Show me Vanguard Streetwear locations", "Active discounts", "Quantum Labs products"];
      } else if (lower.includes("aura") || lower.includes("luxury")) {
        reply = "Aura Luxury is located on Floor 1 (L1-101). They cure extreme premium apparel and tailored boutique outfits. They currently have a '35% Aura VIP' discount active!";
        suggestions = ["Claim Aura coupon", "Floor map Level 1", "Search technical shops"];
      } else {
        reply += "I can locate boutiques, check live crowd statistics, coordinate interactive point-to-point pathfinding, recommend dining spots, or construct premium outfits. Feel free to ask about any specific shop, restaurant, or level!";
      }

      res.json({ text: reply, suggestions });
      return;
    }

    try {
      const mallContextPrompt = `You are "ShopCity Concierge", the futuristic AI shopping concierge for ShopCity Luxury Mall.
Mall Shop Directory and layout (Ground Floor GF, Floor 1 L1, Floor 2 L2):
${JSON.stringify(STORES_CONTEXT, null, 2)}

Provide elegant, futuristic, helpful, and ultra-polite responses. Speak with a refined luxury aesthetic. Include references to exact ShopCity store locations.
If the user asks about fashion recommendations, mention shops like Aura Luxury, Vanguard Streetwear, Zenith Activewear, and Enigma Footwear.
Keep responses concise, formatted using simple Markdown text highlights without oversized headings or unrequested lists.
Always return your reply with some short suggestive prompts in mind.
`;

      const formattedChatContents: any[] = [
        { role: "user", parts: [{ text: mallContextPrompt }] },
        { role: "model", parts: [{ text: "Understood. I will serve as ShopCity's premium concierge with elite refinement." }] }
      ];

      // Format previous chat history securely
      for (const msg of history) {
        formattedChatContents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }

      // Add actual input message
      formattedChatContents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const result = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedChatContents,
      });

      const responseText = result.text || "I apologize. I could not parse your inquiry. Please seek floor assistance on Level 1.";
      
      // Auto-extract or suggest next prompts
      let generatedSuggestions = ["Explore maps", "Active deals", "Smart food court"];
      if (responseText.toLowerCase().includes("parking")) {
        generatedSuggestions = ["Reserve Parking", "Find my car", "Check Level L1"];
      } else if (responseText.toLowerCase().includes("fashion") || responseText.toLowerCase().includes("wear")) {
        generatedSuggestions = ["Try AI Outfitter", "Claim Vanguard Deal", "Check Aura Luxury"];
      } else if (responseText.toLowerCase().includes("food") || responseText.toLowerCase().includes("hungry")) {
        generatedSuggestions = ["Nova Sushi menus", "Coffee robot wait-time", "Vegetarian menus"];
      }

      res.json({ text: responseText, suggestions: generatedSuggestions });
    } catch (err: any) {
      console.error("Gemini context error:", err);
      res.json({
        text: "My neural transmitters are experiencing extreme signal interference due to high mall traffic. As a reminder, you may explore our interactive digital map overlays or standard parking monitors.",
        suggestions: ["Explore Level 1 Map", "Check Food Court status", "Claim discount codes"]
      });
    }
  });

  // API 3: Smart AI Fashion recommendation engine
  app.post("/api/fashion-match", async (req, res) => {
    const { occasion, colors, budget, preferredStyle } = req.body;
    
    const ai = getGeminiClient();

    const localRecommendations = [
      {
        storeName: "Aura Luxury",
        itemName: "Platinized Velvet Formal Blazer",
        price: "$1,250",
        why: `Matches your ${occasion} theme spectacularly. Hand-embroidered double lapels in tailored ${colors || 'dark shade'} fabric reflect refined elegance.`
      },
      {
        storeName: "Vanguard Streetwear",
        itemName: "Cyber-Aegis Oversized Techwear Jacket",
        price: "$340",
        why: `Perfect for futuristic vibes. Complete with adjustable LED lining threads matching your request.`
      },
      {
        storeName: "Zenith Activewear",
        itemName: "Zero-Gravity High Knit Runner Sneakers",
        price: "$180",
        why: "Ultra breathable, shock-absorbing materials built for premium comfort and long shopping exploration days."
      },
      {
        storeName: "Enigma Footwear",
        itemName: "Aero-Glide Laser-Cut Dress Shoes",
        price: "$420",
        why: `Stunning accent shoe choice. Crafted with precision full-grain premium leather to enhance any formal ${occasion} appearance.`
      }
    ];

    if (!ai) {
      // Fast client fallback
      res.json({ recommendations: localRecommendations });
      return;
    }

    try {
      const fashionSystemInstruction = `You are a futuristic luxury fashion consultant.
Recommend a perfectly coordinated 3-item outfit profile (including top/blazer, pants/dress, and footwear) found exclusively at these specified ShopCity stores:
- Aura Luxury (Premium high fashion, gowns, blazer suits)
- Vanguard Streetwear (Cyberpunk, neon, hoodies, joggers)
- Zenith Activewear (Premium athletic, jackets, compression gear)
- Enigma Footwear (Chic sneakers, heels, fine dress shoes)

Occasion: ${occasion || "Social Evening"}
Favorite Tone/Color: ${colors || "Cosmic Slate"}
Maximum Budget target: $${budget || "1500"}
Preferences: ${preferredStyle || "Luxurious Neo-Modern"}

Generate a valid raw JSON response array of 3 distinct items. Do not put markdown headers. Format each item to have exactly this shape:
{
  "storeName": "Name of the partner shop (either Aura Luxury, Vanguard Streetwear, Zenith Activewear, or Enigma Footwear)",
  "itemName": "Specific futuristic luxury item name",
  "price": "Price within budget limit",
  "why": "Elegant fashion-forward explanation why it fits the user occasion, budget, and selected styling tones."
}
Return only a valid JSON array or a single outer object containing a "recommendations" array.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: fashionSystemInstruction,
        config: {
          responseMimeType: "application/json",
        }
      });

      const responseText = response.text?.trim() || "";
      let recommendations = JSON.parse(responseText);
      
      // Handle outer wrapper object if returned by Gemini
      if (recommendations && !Array.isArray(recommendations) && Array.isArray(recommendations.recommendations)) {
        recommendations = recommendations.recommendations;
      } else if (!Array.isArray(recommendations)) {
        recommendations = localRecommendations;
      }

      res.json({ recommendations });
    } catch (err) {
      console.error("Gemini fashion error:", err);
      res.json({ recommendations: localRecommendations });
    }
  });

  // Serve static assets or mount Vite dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Smart ShopCity full-stack server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
