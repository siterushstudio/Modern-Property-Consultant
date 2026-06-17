/**
 * VERTEX PROPERTY CONSULTANTS — Property Catalog (Easy Edit)
 * ───────────────────────────────────────────────────────────
 * Sirf is file mein categories aur properties edit karo.
 * Baaki website → config.js
 *
 * ═══════════════════════════════════════════════════════════
 * STEP 1 — CATEGORIES
 * ═══════════════════════════════════════════════════════════
 * Neeche "categories" mein comma se naam likho.
 * Jitne naam likhoge = utni category website par ban jayegi.
 *
 * Example:
 *   categories: "Apartments, Villas, Commercial Spaces"
 *
 * ═══════════════════════════════════════════════════════════
 * STEP 2 — PROPERTIES
 * ═══════════════════════════════════════════════════════════
 * Har property ek block hai. Nayi property = pura block copy-paste karo.
 *
 *   category  → Upar categories wale EXACT same naam (jaise "Apartments")
 *   showcase  → "yes" = homepage par dikhe | "no" = sirf properties page par
 *   name      → Property ka naam
 *   location  → Area / City
 *   price     → Ek hi line — amount + Lakh/Cr (jaise "65 Lakh" ya "1.85 Cr")
 *   details   → Ek hi line — jitni details chaho likho (· se alag kar sakte ho)
 *   photos    → Har photo ek line — Name: aur URL: alag colour mein dikhenge
 *               Pehli photo card par thumbnail dikhegi.
 *
 * Example photos:
 *   photos: [
 *     { Name: "Living Room", URL: "https://example.com/photo1.jpg" },
 *     { Name: "Kitchen", URL: "https://example.com/photo2.jpg" },
 *   ]
 */
const PROPERTIES_CONFIG = {

  currency: "₹",

  homePreview: {
    eyebrow: "Featured Listings",
    title: "Active Property Listings",
    subtitle: "Browse verified properties across Indore — swipe through our latest listings and find your next home or investment.",
    viewMoreLabel: "View All Properties",
    viewMoreHref: "properties.html",
    prevLabel: "Previous property",
    nextLabel: "Next property",
  },

  page: {
    title: "All Properties",
    subtitle: "Select a category to explore our complete property catalog across Indore.",
    backLabel: "Back to Home",
    backHref: "index.html#properties",
    seoTitle: "All Properties | Vertex Property Consultants",
    seoDescription: "Browse verified property listings in Indore — apartments, villas, commercial spaces, and residential plots with expert consultancy support.",
  },

  photosSection: {
    viewMoreLabel: "View More Photos",
    galleryLabel: "Property Photos",
  },

  // ── CATEGORIES (comma se alag) ──────────────────────────
  categories: "Apartments, Villas, Commercial Spaces, Residential Plots",

  // ── PROPERTIES ───────────────────────────────────────────
  properties: [

    {
      category: "Apartments",
      showcase: "yes",
      name: "Modern City Apartment",
      location: "Indore",
      price: "65 Lakh",
      details: "1800 Sq Ft · 3 Bedrooms · 2 Bathrooms · Modular Kitchen · Covered Parking · 24/7 Security",
      photos: [
        { Name: "Living Room", URL: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop" },
        { Name: "Master Bedroom", URL: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop" },
        { Name: "Kitchen", URL: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Apartments",
      showcase: "yes",
      name: "Skyline Heights Flat",
      location: "Vijay Nagar, Indore",
      price: "48 Lakh",
      details: "1250 Sq Ft · 2 Bedrooms · 2 Bathrooms · City View · Gym Access · Lift",
      photos: [
        { Name: "Building", URL: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop" },
        { Name: "Balcony View", URL: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop" },
        { Name: "Living Area", URL: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Apartments",
      showcase: "yes",
      name: "Green Valley Residency",
      location: "AB Road, Indore",
      price: "72 Lakh",
      details: "1650 Sq Ft · 3 Bedrooms · 2 Bathrooms · Club House · Power Backup · Garden",
      photos: [
        { Name: "Dining Room", URL: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop" },
        { Name: "Bedroom", URL: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop" },
        { Name: "Bathroom", URL: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Apartments",
      showcase: "no",
      name: "Central Park Enclave",
      location: "Palasia, Indore",
      price: "55 Lakh",
      details: "1100 Sq Ft · 2 Bedrooms · 1 Bathroom · Near Mall · School Zone · Parking",
      photos: [
        { Name: "City View", URL: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop" },
        { Name: "Living Room", URL: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Villas",
      showcase: "yes",
      name: "Premium Villa Estate",
      location: "Super Corridor, Indore",
      price: "1.85 Cr",
      details: "3200 Sq Ft · 4 Bedrooms · 4 Bathrooms · Swimming Pool · Landscaped Garden · 3-Car Parking",
      photos: [
        { Name: "Exterior", URL: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop" },
        { Name: "Garden & Pool", URL: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop" },
        { Name: "Entrance", URL: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Villas",
      showcase: "yes",
      name: "Garden View Bungalow",
      location: "Rau, Indore",
      price: "95 Lakh",
      details: "2400 Sq Ft · 3 Bedrooms · 3 Bathrooms · Private Garden · Terrace · Covered Parking",
      photos: [
        { Name: "Facade", URL: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop" },
        { Name: "Garden", URL: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&h=800&fit=crop" },
        { Name: "Living Room", URL: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Villas",
      showcase: "yes",
      name: "Hilltop Retreat Villa",
      location: "Bicholi Mardana, Indore",
      price: "1.2 Cr",
      details: "2800 Sq Ft · 4 Bedrooms · 3 Bathrooms · Hill View · Private Terrace · Smart Home",
      photos: [
        { Name: "Interior", URL: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop" },
        { Name: "Terrace", URL: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop" },
        { Name: "Entertainment", URL: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Villas",
      showcase: "no",
      name: "Lakefront Villa",
      location: "Khandwa Road, Indore",
      price: "1.45 Cr",
      details: "3500 Sq Ft · 5 Bedrooms · 4 Bathrooms · Swimming Pool · Lake View · Private Driveway",
      photos: [
        { Name: "Pool", URL: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop" },
        { Name: "Exterior", URL: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Commercial Spaces",
      showcase: "yes",
      name: "Business Hub Office",
      location: "MG Road, Indore",
      price: "85 Lakh",
      details: "1200 Sq Ft · Furnished Office · 2 Washrooms · Lift · Power Backup · Parking",
      photos: [
        { Name: "Office Interior", URL: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop" },
        { Name: "Workspace", URL: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=800&fit=crop" },
        { Name: "Building", URL: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Commercial Spaces",
      showcase: "yes",
      name: "Retail Plaza Shop",
      location: "Sapna Sangeeta, Indore",
      price: "1.1 Cr",
      details: "850 Sq Ft · Ground Floor · High Footfall · Main Road Facing · Storage Room",
      photos: [
        { Name: "Retail Space", URL: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=800&fit=crop" },
        { Name: "Plaza", URL: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Commercial Spaces",
      showcase: "no",
      name: "Tech Park Unit",
      location: "Electronic Complex, Indore",
      price: "62 Lakh",
      details: "950 Sq Ft · Office Space · AC · Security · Cafeteria Access · Metro Nearby",
      photos: [
        { Name: "Building", URL: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop" },
        { Name: "Office Unit", URL: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Commercial Spaces",
      showcase: "no",
      name: "Warehouse & Showroom",
      location: "Pithampur Road, Indore",
      price: "78 Lakh",
      details: "2200 Sq Ft · Showroom Front · Warehouse Back · Loading Bay · Wide Road Access",
      photos: [
        { Name: "Showroom", URL: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Residential Plots",
      showcase: "yes",
      name: "Green Meadows Plot",
      location: "Super Corridor, Indore",
      price: "35 Lakh",
      details: "1500 Sq Ft · Approved Layout · Corner Plot · 30 Ft Road · Water & Electricity",
      photos: [
        { Name: "Plot View", URL: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=800&fit=crop" },
        { Name: "Surroundings", URL: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Residential Plots",
      showcase: "yes",
      name: "Sunrise Colony Plot",
      location: "Nipania, Indore",
      price: "42 Lakh",
      details: "1800 Sq Ft · Gated Colony · East Facing · Park Facing · Clear Title",
      photos: [
        { Name: "Plot", URL: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&h=800&fit=crop" },
        { Name: "Overview", URL: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Residential Plots",
      showcase: "no",
      name: "River View Plot",
      location: "Khandwa Road, Indore",
      price: "28 Lakh",
      details: "1200 Sq Ft · River Side · Residential Zone · Boundary Wall · Registry Ready",
      photos: [
        { Name: "Land", URL: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=800&fit=crop" },
      ],
    },

    {
      category: "Residential Plots",
      showcase: "no",
      name: "Premium Township Plot",
      location: "AB Road, Indore",
      price: "55 Lakh",
      details: "2000 Sq Ft · Township Approved · Club Access · Wide Roads · Investment Ready",
      photos: [
        { Name: "Township Plot", URL: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&h=800&fit=crop" },
        { Name: "Overview", URL: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=800&fit=crop" },
      ],
    },

  ],

};

/* ── Normalizer (edit mat karo — simple format ko website ke liye convert karta hai) ── */

function slugifyCategoryId(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseCategoryList(config) {
  if (typeof config.categories === "string") {
    return config.categories
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);
  }
  if (Array.isArray(config.categoryList)) return config.categoryList;
  if (Array.isArray(config.categories)) return config.categories;
  return [];
}

function parsePhotoLine(line, propertyName) {
  const trimmed = String(line).trim();
  if (!trimmed) return null;

  const labeled = trimmed.match(/^Name:?\s+(.+?)\s+URL:?\s+(https?:\/\/\S+)/i);
  if (labeled) {
    const caption = labeled[1].trim();
    const url = labeled[2];
    return {
      url,
      caption,
      alt: caption ? `${caption} — ${propertyName}` : propertyName || "",
    };
  }

  const urlMatch = trimmed.match(/(https?:\/\/\S+)/i);
  if (!urlMatch) return null;

  const url = urlMatch[1];
  let caption = trimmed.slice(0, urlMatch.index).trim();
  caption = caption.replace(/^Name\s+/i, "").replace(/\s+URL\s*$/i, "").trim();

  return {
    url,
    caption,
    alt: caption ? `${caption} — ${propertyName}` : propertyName || "",
  };
}

function parseSimplePhotos(photos, propertyName) {
  if (!Array.isArray(photos) || !photos.length) return [];

  if (typeof photos[0] === "object" && photos[0] !== null && !Array.isArray(photos[0])) {
    return photos
      .map((photo) => {
        const caption = String(photo.Name ?? photo.name ?? photo.caption ?? "").trim();
        const url = String(photo.URL ?? photo.url ?? "").trim();
        if (!url) return null;
        return {
          url,
          caption,
          alt: caption ? `${caption} — ${propertyName}` : propertyName || "",
        };
      })
      .filter(Boolean);
  }

  const hasInlineUrls = photos.some((line) => /https?:\/\//i.test(String(line)));

  if (hasInlineUrls) {
    return photos.map((line) => parsePhotoLine(line, propertyName)).filter(Boolean);
  }

  const parsed = [];
  for (let i = 0; i < photos.length; i += 2) {
    const entry = parsePhotoLine(`${photos[i] ?? ""} ${photos[i + 1] ?? ""}`, propertyName);
    if (entry) parsed.push(entry);
  }
  return parsed;
}

function normalizeProperty(raw) {
  const name = raw.name || "";
  const photos = parseSimplePhotos(raw.photos, name);
  const firstPhoto = photos[0];

  return {
    category: raw.category,
    showcase: raw.showcase ?? "no",
    name,
    location: raw.location || "",
    price: raw.price ?? "",
    details: raw.details || "",
    photos,
    image: firstPhoto
      ? { url: firstPhoto.url, alt: firstPhoto.alt || name }
      : { url: "", alt: name },
  };
}

function buildPropertyCategories(config) {
  config.categoryList = parseCategoryList(config);
  config.properties = (config.properties || []).map(normalizeProperty);

  config.categories = config.categoryList.map((name) => ({
    id: slugifyCategoryId(name),
    name,
    items: config.properties
      .filter((property) => property.category === name)
      .map(({ category, ...property }) => property),
  }));

  return config;
}

buildPropertyCategories(PROPERTIES_CONFIG);
