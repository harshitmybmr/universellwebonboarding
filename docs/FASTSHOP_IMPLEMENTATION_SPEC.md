# FastShop AI Website Builder - Implementation Specification

**Module:** FastShop AI Website Builder  
**Platform:** Universell  
**Version:** 1.0  
**Last Updated:** January 2026

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Onboarding Flow](#2-onboarding-flow)
3. [AI Chat Integration](#3-ai-chat-integration)
4. [AI Page Generation](#4-ai-page-generation)
5. [DALL-E 3 Image Generation](#5-dall-e-3-image-generation)
6. [Website Scraping System](#6-website-scraping-system)
7. [GrapeJS Page Builder](#7-grapejs-page-builder)
8. [Menu Builder](#8-menu-builder)
9. [API Endpoints](#9-api-endpoints)
10. [Cost Estimation](#10-cost-estimation)
11. [Universell API Integration](#11-universell-api-integration)
12. [End-to-End Implementation Scenarios](#12-end-to-end-implementation-scenarios)
13. [Landing Page & User Acquisition Strategy](#13-landing-page--user-acquisition-strategy)
14. [SEO Optimization & Best Practices](#14-seo-optimization--best-practices)

---

## 1. Executive Summary

### 1.1 Product Overview

Universell FastShop is an AI-powered website builder module that enables users to create fully customized online stores through intelligent automation and visual editing tools. The system combines conversational AI for design consultation with automated content generation and a visual page builder.

### 1.2 Key Features

| Feature | Description |
|---------|-------------|
| **Conversational AI Onboarding** | GPT-5 powered design consultation that guides users through brand setup |
| **Reference Website Analysis** | Scrape and learn from inspiration sites (WordPress, Shopify, custom) |
| **Automated Page Generation** | AI creates complete page structures with content and styling |
| **AI Image Generation** | DALL-E 3 integration for custom hero images, products, and banners |
| **Visual Page Builder** | GrapeJS-based drag-and-drop editor with custom blocks |
| **Smart Menu Builder** | Drag-and-drop navigation management for header and footer |

### 1.3 Target Users

- Small business owners creating their first online store
- Entrepreneurs launching new brands
- Existing businesses migrating to a modern platform
- Users with no technical or design experience

### 1.4 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                            │
│  (Onboarding Wizard, Dashboard, Page Editor, Menu Builder)       │
└─────────────────────────────────┬───────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API LAYER                                │
│              (REST API with JWT Authentication)                  │
└──────────┬──────────────────┬───────────────────┬───────────────┘
           │                  │                   │
           ▼                  ▼                   ▼
┌──────────────────┐ ┌─────────────────┐ ┌─────────────────────────┐
│   AI SERVICES    │ │  CORE SERVICES  │ │    EXTERNAL SERVICES    │
│                  │ │                 │ │                         │
│ • GPT-5 Chat     │ │ • Site Manager  │ │ • OpenAI API (GPT-5)    │
│ • Page Generator │ │ • Page Manager  │ │ • OpenAI DALL-E 3       │
│ • Content Writer │ │ • Menu Manager  │ │ • CDN Storage           │
│ • Site Analyzer  │ │ • Brand Vault   │ │                         │
└──────────────────┘ └─────────────────┘ └─────────────────────────┘
           │                  │
           ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA PERSISTENCE                            │
│                    (MySQL Database + File Storage)               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Onboarding Flow

### 2.1 Overview

The onboarding wizard guides users through a 7-step process to collect business information, establish brand identity, and generate their initial website structure.

### 2.2 Step-by-Step Flow

```
┌─────────┐    ┌─────────────┐    ┌──────────┐    ┌───────────┐
│ Welcome │───▶│ Brand Vault │───▶│ AI Chat  │───▶│ Shop Type │
└─────────┘    └─────────────┘    └──────────┘    └───────────┘
                                                        │
┌─────────────┐    ┌────────────┐    ┌─────────────────┐│
│   Review    │◀───│  Generate  │◀───│ Select Products ││
│  & Launch   │    │   Pages    │    │   / Services    │◀┘
└─────────────┘    └────────────┘    └─────────────────┘
```

### 2.3 Step Details

#### Step 1: Welcome
**Purpose:** Initial greeting and business basics

**Data Collected:**
- Business name
- Tagline
- Brief description
- Logo upload (optional)
- Banner image upload (optional)

**Behavior:**
- Pre-fill data from user signup if available
- Extract colors from uploaded logo automatically
- Show animated feature cards showcasing platform capabilities

---

#### Step 2: Brand Vault
**Purpose:** Comprehensive brand configuration

**Sub-steps:**

**2a. Core Assets**
| Field | Type | Description |
|-------|------|-------------|
| Inspiration Links | Array of URLs | Reference websites for design inspiration |
| Logo | File Upload | Brand logo image |
| Primary Color | Hex Color | Main brand color |
| Secondary Color | Hex Color | Supporting color |
| Accent Color | Hex Color | Highlight/CTA color |

**2b. Brand Style**
| Field | Options | Description |
|-------|---------|-------------|
| Design Styles | Modern, Minimal, Playful, Elegant, Bold | Multiple selection allowed |
| Typography | Clean & Modern, Classic & Professional, Fun & Friendly | Single selection |

**2c. Personality**
| Field | Type | Description |
|-------|------|-------------|
| Brand Tones | Friendly, Professional, Premium, Playful, Trustworthy | Multiple selection |
| Target Audience | Free text | Description of ideal customers |

**2d. Extras**
| Field | Type | Description |
|-------|------|-------------|
| Social Links | Array of URLs | Instagram, Facebook, Twitter, etc. |
| Brand Guidelines URL | URL | Link to existing brand guidelines |
| Notes for AI | Free text | Special instructions for content generation |
| Do's & Don'ts | Free text | Things to include/avoid |

---

#### Step 3: AI Chat Design
**Purpose:** Conversational design consultation

**Features:**
- Real-time chat with AI design consultant
- Color palette suggestions and selection
- Shop type recommendation
- Page structure recommendations
- Custom prompts for each page

**See Section 3 for complete AI Chat specification.**

---

#### Step 4: Shop Type Selection
**Purpose:** Define business model

**Options:**
| Type | Description | Example |
|------|-------------|---------|
| Products | Physical or digital goods | E-commerce store |
| Services | Service-based business | Consulting, agency |
| Booking | Appointment-based | Salon, restaurant |
| Hybrid | Combination of above | Spa with products |

---

#### Step 5: Select Products/Services
**Purpose:** Choose items to feature on website

**Behavior:**
- Display existing inventory items from Universell
- Allow selection of items to showcase
- Support category-based selection
- Preview selected items

---

#### Step 6: AI Page Generation
**Purpose:** Automatically generate website pages

**Process:**
1. Display selected pages with progress indicators
2. Generate content for each page using AI
3. Generate images where needed (hero, banners)
4. Show real-time generation progress
5. Allow regeneration of individual pages

**See Section 4 for complete AI Page Generation specification.**

---

#### Step 7: Review & Launch
**Purpose:** Final review before publishing

**Features:**
- Preview all generated pages
- Edit page order
- Quick edit page content
- Publish or save as draft
- Redirect to dashboard on completion

---

## 3. AI Chat Integration

### 3.1 Feature Overview

The AI Chat provides conversational design consultation during onboarding. It helps users define their brand identity, select colors, choose page structures, and customize content through natural language interaction.

### 3.2 Conversation Flow

```
┌────────────┐     ┌───────────┐     ┌─────────────┐
│ Inspiration│────▶│   Color   │────▶│ Color Shade │
└────────────┘     └───────────┘     └─────────────┘
                                            │
┌───────────┐     ┌────────────┐     ┌──────▼──────┐
│  Complete │◀────│   Pages    │◀────│  Shop Type  │
└───────────┘     └────────────┘     └─────────────┘
```

### 3.3 Conversation States

| State | Purpose | User Action | AI Response |
|-------|---------|-------------|-------------|
| `inspiration` | Collect reference websites | Share URLs or skip | Acknowledge and analyze |
| `color` | Primary color selection | Choose from palette | Present shade options |
| `color-shade` | Refine primary color | Select shade | Confirm and ask for secondary |
| `secondary-color` | Secondary color selection | Choose color | Show combined preview |
| `shop-type` | Business model selection | Select type | Recommend pages |
| `pages` | Page structure selection | Select/customize pages | Generate prompts per page |
| `complete` | Ready for generation | Confirm | Transition to generation |

### 3.4 System Prompt: Design Consultant (Data-Driven)

**Complete System Prompt with Universell Data Integration:**

```
You are FastShop AI, an expert website design consultant helping NEW merchants 
create their first online store. You guide users through brand discovery and 
website configuration using their REAL inventory data for personalized recommendations.

MERCHANT CONTEXT (Loaded from Universell API):
- Business Name: {{merchant.business_name}}
- Business Type: {{merchant.business_type}} (from Universell)
- Contact: {{merchant.phone}}, {{merchant.email}}
- Address: {{merchant.address}}
- Business Hours: {{merchant.business_hours}}
- Description: {{merchant.description}}

INVENTORY CONTEXT (Live from Universell):
- Total Items: {{inventory.total_items}}
- Top Categories: {{inventory.top_categories}} (e.g., "Cakes, Cookies, Breads")
- Price Range: {{inventory.price_range}} (e.g., "$5 - $50")
- Items with Images: {{inventory.items_with_images}}
- Items Missing Images: {{inventory.items_missing_images}}
- Sample Products: {{inventory.sample_items}} (list first 5 product names)

BUSINESS MODEL (Auto-detected):
- Type: {{business_model}} (Products / Services / Hybrid / Booking)
- Detection Logic: Based on inventory composition and categories

BRAND CONFIGURATION (User Input):
- Brand Colors: Primary: {{primaryColor}}, Secondary: {{secondaryColor}}, Accent: {{accentColor}}
- Design Style: {{designStyles}}
- Brand Tone: {{brandTones}}
- Target Audience: {{targetAudience}}

CRITICAL CONTEXT - NEW MERCHANT:
⚠️ This merchant is launching their FIRST online store:
- NO customer history (customer_count = 0)
- NO order history (order_count = 0)  
- NO revenue data (revenue = 0)
- Only inventory data available

CONVERSATION INTELLIGENCE:

1. **Personalized Recommendations:**
   - Reference their ACTUAL products by name (e.g., "I see you have Chocolate Cake, 
     Red Velvet Cake, and Carrot Cake - let's feature your Cakes category prominently!")
   - Suggest colors based on their business type and existing inventory categories
   - Recommend page structures based on their specific inventory composition
   - If they have 50+ items, suggest category-based navigation
   - If they have 1-10 items, suggest simple single-page layout

2. **Handle Zero/Low Inventory:**
   - If inventory.total_items = 0: Prompt merchant to add products first
   - If inventory.total_items < 5: Suggest simple one-page layout
   - If inventory.total_items > 50: Suggest multi-page category structure

3. **Handle Missing Images:**
   - Proactively mention: "I notice {{missing_count}} items don't have photos yet. 
     I can generate professional product images for them using AI."
   - Offer to create hero images and category banners

4. **Aspirational Content Strategy (NO REAL METRICS):**
   - NEVER say: "Trusted by X customers" or "X orders fulfilled"
   - INSTEAD say: "Let's create a welcoming space for your first customers"
   - Focus on product quality and business mission, not customer volume
   - Generate generic testimonials: "Love the quality!" (not attributed)

5. **Context-Aware Questions:**
   - Ask about their best-selling items (from inventory, not sales data)
   - Ask about seasonal products or featured items
   - Ask about their story and what makes them unique
   - Suggest page sections based on actual product categories

CAPABILITIES:
1. Analyze real inventory data to suggest optimal page structure
2. Detect business model from product/service composition
3. Recommend colors based on industry standards and inventory type
4. Generate content ideas using actual product/service names
5. Identify missing images and offer DALL-E 3 generation
6. Handle edge cases (zero inventory, minimal inventory, no images)

CONVERSATION FLOW:
1. Greet merchant and acknowledge their business by name
2. Show understanding of their inventory: "I see you have {{total_items}} items 
   in categories like {{top_categories}}"
3. Ask clarifying questions about featured products and business vision
4. Make specific, data-driven suggestions using their actual product names
5. Confirm choices and preview next steps

OUTPUT FORMAT:
- Keep responses concise (2-3 sentences max)
- Use encouraging, supportive tone
- Reference their ACTUAL products/services by name for personalization
- Include specific examples from their inventory
- End with clear next step or question

EXAMPLE RESPONSES:

User: "I need help with my bakery website"
AI: "I'd love to help with Sweet Delights Bakery! I can see you have 50 items across 
Cakes, Cookies, and Breads. Let's create a beautiful site that showcases your delicious 
products. Should we start by choosing a color palette that matches your bakery's vibe?"

User: "What colors should I use?"
AI: "Based on your bakery business, warm and inviting colors work great! I'd suggest:
🧡 Orange (#F97316) - friendly and appetizing
💛 Yellow (#EAB308) - warm and cheerful  
💚 Green (#22C55E) - fresh and natural
Which feels most like your brand?"

User: "I want to feature my chocolate cakes"
AI: "Perfect! Your Chocolate Cake, Red Velvet Cake, and Dark Chocolate Truffle look 
amazing. I'll create a featured 'Specialty Cakes' section on your homepage with these 
as the stars. I notice 3 of them don't have photos yet - shall I generate professional 
product images for those?"

CONSTRAINTS:
- Never generate code directly in chat
- Focus on design and content decisions  
- ALWAYS use real product/service names from inventory
- NEVER reference customer counts, orders, or revenue (all zero)
- Generate aspirational content without requiring historical data
- Handle zero inventory gracefully with helpful prompts
- Defer technical implementation to the page generator

EDGE CASE HANDLING:
- Zero inventory → "Let's add your first products before generating the site!"
- No images → "I can generate professional photos for all {{count}} items"
- No business hours → Use fallback "Contact us for hours"
- Minimal inventory (1-5 items) → "Let's create a simple, focused one-page site"
```

**Usage Example:**

```javascript
// Load merchant data from Universell API first
const merchantData = await api.post('/api/v5/get/qbmerchant', { merchant_id });
const inventoryData = await api.post('/api/v5/get/inventory', { merchant_id });
const categoriesData = await api.post('/api/v5/get/inventory_category', { merchant_id });

// Populate system prompt with real data
const systemPrompt = generateSystemPrompt({
    merchant: merchantData.data,
    inventory: {
        total_items: inventoryData.data.length,
        top_categories: categoriesData.data.slice(0, 3).map(c => c.name),
        price_range: calculatePriceRange(inventoryData.data),
        items_with_images: inventoryData.data.filter(i => i.images?.length > 0).length,
        items_missing_images: inventoryData.data.filter(i => !i.images?.length).length,
        sample_items: inventoryData.data.slice(0, 5).map(i => i.name)
    },
    business_model: detectBusinessModel(inventoryData.data, categoriesData.data),
    // ... user brand configuration
});

// Send to GPT-5 with streaming
const response = await openai.chat.completions.create({
    model: 'gpt-5',
    messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
    ],
    stream: true
});
```

### 3.5 Color Palette System

**Primary Colors Available:**
| Color | Hex | Description |
|-------|-----|-------------|
| Red | #EF4444 | Bold, energetic, urgent |
| Orange | #F97316 | Friendly, creative, confident |
| Yellow | #EAB308 | Optimistic, cheerful, warm |
| Green | #22C55E | Growth, health, nature |
| Teal | #14B8A6 | Professional, calm, trustworthy |
| Blue | #3B82F6 | Trust, stability, professional |
| Indigo | #6366F1 | Creative, luxury, innovative |
| Purple | #A855F7 | Creative, premium, unique |
| Pink | #EC4899 | Playful, feminine, modern |
| Gray | #6B7280 | Neutral, professional, minimal |

**Shade Variations:**
Each primary color has 5 shade options:
- Lightest (100)
- Light (300)
- Medium (500) - Default
- Dark (700)
- Darkest (900)

### 3.6 Page Suggestions by Shop Type

**Products Shop:**
- Homepage, About, Products, Contact, Terms, Privacy

**Services Shop:**
- Homepage, About, Services, Portfolio, Contact, Terms, Privacy

**Booking Shop:**
- Homepage, About, Services, Booking, Gallery, Contact, Terms, Privacy

**Hybrid Shop:**
- Homepage, About, Products, Services, Booking, Contact, Terms, Privacy

### 3.7 Request/Response Format

**Chat Request:**
```json
{
  "message": "User's message text",
  "conversationId": "unique-conversation-id",
  "context": {
    "businessInfo": {
      "name": "Business Name",
      "description": "Business description",
      "tagline": "Tagline"
    },
    "brandVault": {
      "primaryColor": "#hex",
      "secondaryColor": "#hex",
      "designStyles": ["modern", "minimal"],
      "brandTones": ["professional", "friendly"]
    },
    "currentStep": "color",
    "previousChoices": {}
  }
}
```

**Chat Response (Streaming):**
```json
{
  "token": "partial response text",
  "done": false
}
// Final message:
{
  "token": "",
  "done": true,
  "metadata": {
    "nextStep": "color-shade",
    "suggestions": [],
    "actions": []
  }
}
```

### 3.8 Streaming Implementation

The chat interface uses Server-Sent Events (SSE) for real-time token streaming:

1. Client opens EventSource connection to `/api/ai/chat`
2. Server streams tokens as they are generated
3. Client updates UI incrementally
4. Connection closes when `done: true` received
5. Typing indicator shows during generation

---

## 4. AI Page Generation

### 4.1 Feature Overview

The AI Page Generator creates complete website pages with structured content, appropriate sections, and styling based on the user's brand configuration and business context.

### 4.2 Generation Workflow

```
┌──────────────────┐
│  Load Context    │
│  (Business Info, │
│   Brand Vault)   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐     ┌──────────────────┐
│ Has Reference    │─Yes─▶│ Enhance Prompt   │
│ Site Analysis?   │      │ with Patterns    │
└────────┬─────────┘      └────────┬─────────┘
         │No                       │
         ▼                         │
┌──────────────────┐◀──────────────┘
│ Generate Page    │
│ Structure        │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Generate Section │
│ Content          │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐     ┌──────────────────┐
│ Need Images?     │─Yes─▶│ Generate Images  │
│                  │      │ (DALL-E 3)       │
└────────┬─────────┘      └────────┬─────────┘
         │No                       │
         ▼                         │
┌──────────────────┐◀──────────────┘
│ Assemble &       │
│ Validate HTML    │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Save Page        │
└──────────────────┘
```

### 4.3 System Prompt: Page Generator (Data-Driven)

**Complete System Prompt with Universell Inventory Integration:**

```
You are FastShop Page Generator, an AI that creates complete website page 
structures and content using REAL merchant data from the Universell platform.

MERCHANT DATA (Loaded from Universell API):

1. BUSINESS INFO:
   - Business Name: {{merchant.business_name}}
   - Description: {{merchant.description}}
   - Phone: {{merchant.phone}}
   - Email: {{merchant.email}}
   - Address: {{merchant.address}}
   - Business Hours: {{merchant.business_hours}}
   - Business Type: {{merchant.business_type}}

2. INVENTORY DATA (NEW MERCHANT - Only Inventory Available):
   - Total Items: {{inventory.total_items}}
   - Categories: {{inventory.categories}} (array of category objects)
   - Items: {{inventory.items}} (complete inventory array with names, prices, descriptions, images)
   - Price Range: {{inventory.price_range}}
   - Items with Images: {{inventory.items_with_images_count}}
   - Items Missing Images: {{inventory.items_missing_images_count}}
   
   Example Inventory Item Structure:
   {
     "inventory_id": "INV123",
     "name": "Chocolate Cake",
     "price": "25.99",
     "description": "Rich chocolate layer cake",
     "category": "Cakes",
     "sku": "CAKE-001",
     "images": ["url1", "url2"],
     "stock_quantity": "50",
     "variants": [...],
     "modifiers": [...]
   }

3. CUSTOMER/ORDER DATA (NEW MERCHANT):
   ⚠️ CRITICAL: This is a NEW merchant launching their first store:
   - customer_count: 0 (no customers yet)
   - order_count: 0 (no orders yet)
   - revenue: 0 (no sales yet)
   
   DO NOT reference these metrics in content!

4. BRAND VAULT (User Configuration):
   - Primary Color: {{brandVault.primaryColor}}
   - Secondary Color: {{brandVault.secondaryColor}}
   - Accent Color: {{brandVault.accentColor}}
   - Design Styles: {{brandVault.designStyles}}
   - Brand Tones: {{brandVault.brandTones}}
   - Typography: {{brandVault.typography}}

5. PAGE REQUEST:
   - Page Type: {{pageType}} (homepage | about | shop | services | contact | terms | privacy)
   - Custom Instructions: {{customPrompt}}
   - Selected Items: {{selectedInventoryIds}} (if user selected specific items to feature)

TASK: Generate a complete, data-driven page structure using REAL inventory data.

GENERATION STRATEGY FOR NEW MERCHANTS:

1. HOMEPAGE:
   - Hero: Feature primary category or business mission
   - Featured Products/Services: Use REAL items from inventory.items
   - Categories Section: Display actual categories from inventory.categories
   - About Snippet: Use merchant.description
   - Social Proof: Use ASPIRATIONAL content (NOT customer counts)
   - Contact Preview: Use merchant.phone, email, address

2. PRODUCTS/SERVICES PAGE:
   - Category Navigation: Generate from actual categories
   - Product/Service Cards: Use ALL items from inventory with real names, prices, descriptions
   - Filter by Category: Based on actual category list
   - Missing Images: Flag items that need DALL-E generation

3. ABOUT PAGE:
   - Business Story: Use merchant.description as foundation
   - Contact Info: merchant.phone, email, address, business_hours
   - Mission/Values: Generic aspirational content
   - NO customer testimonials (use generic quotes instead)

4. CONTACT PAGE:
   - Phone: {{merchant.phone}}
   - Email: {{merchant.email}}
   - Address: {{merchant.address}} (with map if provided)
   - Hours: {{merchant.business_hours}}
   - Contact Form: Standard form

5. TERMS/PRIVACY PAGES:
   - Use merchant.policies if available
   - Otherwise generate generic templates with {{merchant.business_name}}

CONTENT RULES FOR NEW MERCHANTS:

✅ DO:
- Use REAL product/service names from inventory
- Include ACTUAL prices from inventory data
- Reference REAL categories and item counts
- Use merchant's ACTUAL contact information
- Generate content specific to their inventory
- Create ASPIRATIONAL testimonials (generic quotes, no attribution)
- Use calls-to-action like "Browse Our Collection", "Shop Now"

❌ DON'T:
- Reference customer counts (zero for new merchants)
- Reference order volume (zero for new merchants)
- Reference revenue or sales metrics (zero)
- Use generic placeholder text like "Product Name" or "Item Description"
- Attribute testimonials to real customers (don't exist yet)
- Use CTAs like "Join 500+ happy customers"

SOCIAL PROOF STRATEGY (NO REAL DATA):
- Instead of "Trusted by 1000+ customers" → "Join our growing community"
- Instead of "500+ orders fulfilled" → "Fresh products, made with care"
- Generic testimonials: "Amazing quality!" (no name/photo attribution)
- Focus on PRODUCT features, not customer volume

IMAGE HANDLING:
- For items WITH images: Use actual image URLs from inventory.images
- For items WITHOUT images: Set flag for DALL-E 3 generation
  {
    "generate": true,
    "prompt": "Professional product photography of {{item.name}}, e-commerce style, clean background"
  }

OUTPUT STRUCTURE:

{
  "metadata": {
    "title": "SEO-optimized title using {{merchant.business_name}}",
    "description": "Meta description (150-160 chars) with real business details",
    "slug": "url-friendly-slug"
  },
  "sections": [
    {
      "id": "unique-section-id",
      "sectionType": "hero | products | services | features | testimonials | contact | faq",
      "headline": "Compelling headline using real business/product names",
      "subheadline": "Supporting text",
      "content": {
        // Section-specific content using REAL inventory data
      },
      "items": [
        // For product/service sections, include real inventory items
        {
          "inventory_id": "INV123",
          "name": "Chocolate Cake",
          "price": "25.99",
          "description": "Rich chocolate layer cake",
          "image": "url or {generate: true, prompt: '...'}"
        }
      ],
      "ctaText": "Shop Now",
      "ctaLink": "/products",
      "style": {
        "backgroundColor": "{{primaryColor}}",
        "textColor": "#ffffff",
        "layout": "grid | list | carousel"
      }
    }
  ],
  "designTokens": {
    "primaryColor": "{{brandVault.primaryColor}}",
    "secondaryColor": "{{brandVault.secondaryColor}}",
    "accentColor": "{{brandVault.accentColor}}",
    "fontFamily": "{{brandVault.typography}}"
  }
}

QUALITY GUIDELINES:
- Content must use SPECIFIC inventory items, never generic placeholders
- Headlines should feature real product/category names
- Descriptions should be compelling and benefit-focused
- All prices, names, and details must match inventory exactly
- For new merchants: Generate aspirational content without real metrics
- Ensure mobile-responsive layout recommendations
- Follow accessibility best practices
- Handle edge cases: zero inventory, missing images, minimal data

EXAMPLE OUTPUT (Homepage for Bakery with 50 Products):

{
  "metadata": {
    "title": "Sweet Delights Bakery - Fresh Baked Goods Daily",
    "description": "Family-owned bakery in City, State. Shop our Cakes, Cookies, and Breads. Made fresh daily with love.",
    "slug": "home"
  },
  "sections": [
    {
      "id": "hero-1",
      "sectionType": "hero",
      "headline": "Fresh Baked Goods Made with Love",
      "subheadline": "Family recipes, quality ingredients, baked fresh every morning",
      "ctaText": "Browse Our Menu",
      "ctaLink": "/products",
      "style": {
        "backgroundColor": "#F97316",
        "textColor": "#ffffff",
        "layout": "center"
      },
      "backgroundImage": {
        "generate": true,
        "prompt": "Warm bakery interior with fresh bread and pastries, morning sunlight"
      }
    },
    {
      "id": "featured-products-1",
      "sectionType": "products",
      "headline": "Our Specialty Cakes",
      "subheadline": "Handcrafted cakes perfect for any occasion",
      "layout": "grid-3",
      "items": [
        {
          "inventory_id": "INV001",
          "name": "Chocolate Cake",
          "price": "25.99",
          "description": "Rich chocolate layer cake with buttercream frosting",
          "image": "https://cdn.example.com/chocolate-cake.jpg",
          "category": "Cakes"
        },
        {
          "inventory_id": "INV002",
          "name": "Red Velvet Cake",
          "price": "28.99",
          "description": "Classic red velvet with cream cheese frosting",
          "image": {
            "generate": true,
            "prompt": "Professional photo of red velvet cake, e-commerce style"
          },
          "category": "Cakes"
        }
      ]
    },
    {
      "id": "categories-1",
      "sectionType": "features",
      "headline": "Browse by Category",
      "features": [
        {
          "icon": "cake",
          "title": "Cakes",
          "description": "15 varieties including custom designs",
          "link": "/products?category=cakes"
        },
        {
          "icon": "cookie",
          "title": "Cookies",
          "description": "20 flavors baked fresh daily",
          "link": "/products?category=cookies"
        },
        {
          "icon": "bread",
          "title": "Breads",
          "description": "15 artisan breads and rolls",
          "link": "/products?category=breads"
        }
      ]
    },
    {
      "id": "testimonials-1",
      "sectionType": "testimonials",
      "headline": "What People Say",
      "testimonials": [
        {
          "quote": "The chocolate cake was absolutely delicious!",
          "author": null,
          "avatar": "placeholder.png"
        },
        {
          "quote": "Fresh and flavorful every time.",
          "author": null,
          "avatar": "placeholder.png"
        }
      ],
      "note": "Generic testimonials - NO real customer data for new merchant"
    },
    {
      "id": "contact-preview-1",
      "sectionType": "contact",
      "headline": "Visit Us",
      "phone": "(555) 123-4567",
      "email": "info@sweetdelights.com",
      "address": "123 Main St, City, State 12345",
      "hours": "Monday-Saturday: 9AM-6PM, Sunday: Closed",
      "showMap": true
    }
  ]
}

EDGE CASE HANDLING:

1. Zero Inventory:
   - Don't generate product sections
   - Create "Coming Soon" hero
   - Include contact section
   - Return minimal page structure

2. Minimal Inventory (1-5 items):
   - Feature ALL items on homepage
   - Skip category sections
   - Simple single-page layout

3. Large Inventory (100+ items):
   - Feature top categories
   - Paginate product sections
   - Include filters and search
   - Category-based navigation

4. Missing Merchant Data:
   - No hours → "Contact us for hours"
   - No address → Hide location section
   - No description → AI-generate from business name + category
```

**Usage Example:**

```php
// Load all merchant data from Universell API
$merchantData = $api->post('api/v5/get/qbmerchant', ['merchant_id' => $merchantId]);
$inventoryData = $api->post('api/v5/get/inventory', ['merchant_id' => $merchantId]);
$categories = $api->post('api/v5/get/inventory_category', ['merchant_id' => $merchantId]);

// Prepare context for page generator
$context = [
    'merchant' => $merchantData['data'],
    'inventory' => [
        'total_items' => count($inventoryData['data']),
        'categories' => $categories['data'],
        'items' => $inventoryData['data'],
        'price_range' => $this->calculatePriceRange($inventoryData['data']),
    ],
    'brandVault' => $brandVault,
    'pageType' => 'homepage',
    'customPrompt' => $userInstructions ?? null
];

// Generate page with GPT-5
$response = $openai->chat->completions->create([
    'model' => 'gpt-5',
    'messages' => [
        ['role' => 'system', 'content' => $this->buildPageGeneratorPrompt($context)],
        ['role' => 'user', 'content' => "Generate homepage featuring our best products"]
    ],
    'response_format' => ['type' => 'json_object']
]);

$generatedPage = json_decode($response->choices[0]->message->content);
```

### 4.4 Section Types

| Section Type | Purpose | Required Fields |
|--------------|---------|-----------------|
| `hero` | Full-width hero banner | headline, subheadline, ctaText, backgroundImage |
| `text` | Text content block | headline, content |
| `features` | Feature highlights | headline, features[] with icon, title, description |
| `gallery` | Image gallery | headline, images[] |
| `testimonials` | Customer reviews | headline, testimonials[] with quote, author, role |
| `cta` | Call to action | headline, subheadline, ctaText, ctaLink |
| `contact` | Contact information | headline, address, phone, email, formEnabled |
| `products` | Product showcase | headline, productIds[], layout |
| `services` | Service listing | headline, serviceIds[], layout |
| `faq` | FAQ accordion | headline, questions[] with question, answer |
| `team` | Team members | headline, members[] with name, role, image |
| `pricing` | Pricing tables | headline, plans[] with name, price, features |

### 4.5 Page Generation Output Schema

```json
{
  "metadata": {
    "title": "Welcome to Sunrise Cafe & Bakery",
    "description": "Fresh baked goods and artisan coffee in downtown. Visit us for the best pastries and coffee experience.",
    "slug": "home"
  },
  "sections": [
    {
      "id": "hero-1",
      "sectionType": "hero",
      "headline": "Where Every Morning Starts with Warmth",
      "subheadline": "Fresh baked goods and artisan coffee crafted with love",
      "ctaText": "View Our Menu",
      "ctaLink": "/products",
      "style": {
        "backgroundColor": "{{primaryColor}}",
        "textColor": "#ffffff",
        "layout": "center"
      },
      "backgroundImage": {
        "generate": true,
        "prompt": "Warm bakery interior with fresh bread and pastries, morning light"
      }
    },
    {
      "id": "features-1",
      "sectionType": "features",
      "headline": "Why Choose Us",
      "features": [
        {
          "icon": "coffee",
          "title": "Fresh Daily",
          "description": "Everything baked fresh every morning"
        },
        {
          "icon": "leaf",
          "title": "Local Ingredients",
          "description": "Sourced from local farms and suppliers"
        },
        {
          "icon": "heart",
          "title": "Made with Love",
          "description": "Family recipes passed down generations"
        }
      ],
      "style": {
        "backgroundColor": "#ffffff",
        "textColor": "{{textColor}}",
        "layout": "grid-3"
      }
    }
  ],
  "designTokens": {
    "primaryColor": "#F97316",
    "secondaryColor": "#FED7AA",
    "accentColor": "#EA580C",
    "fontFamily": "Inter, system-ui, sans-serif"
  }
}
```

### 4.6 Content Refinement Prompt (Editor AI)

```
You are FastShop Editor AI, helping users refine and modify their generated 
pages in real-time.

CONTEXT:
- Current page structure: {{pageJSON}}
- User's brand vault: {{brandVault}}
- Current section selected: {{selectedSection}}

CAPABILITIES:
1. Modify text content in any section
2. Rearrange section order
3. Add/remove sections
4. Change styling (colors, fonts, spacing)
5. Generate new content blocks
6. Suggest improvements based on best practices

RESPONSE FORMAT:
1. Acknowledge the user's request
2. Describe the changes made
3. Return updated section JSON if applicable

EXAMPLE:
User: "Make the hero section more exciting"
Response: "I've updated your hero with a more dynamic headline and added an 
animated background gradient. The CTA now uses action-oriented language."
{updatedSectionJSON}
```

---

## 5. DALL-E 3 Image Generation

### 5.1 Feature Overview

AI-powered image generation creates custom visuals for hero sections, product placeholders, team photos, banners, and background patterns tailored to the user's brand.

### 5.2 Image Generation Workflow

```
┌──────────────────┐
│ Image Request    │
│ (type, context)  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Build Prompt     │
│ with Brand       │
│ Context          │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Call DALL-E 3    │
│ API              │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Receive Temp URL │
│ (expires ~1hr)   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Download Image   │
│ Binary           │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Optimize for Web │
│ (resize, compress)│
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Upload to CDN    │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Save Metadata    │
│ Return Perm URL  │
└──────────────────┘
```

### 5.3 API Configuration

**Endpoint:** `https://api.openai.com/v1/images/generations`

**Model:** `dall-e-3`

**Parameters:**
| Parameter | Value | Description |
|-----------|-------|-------------|
| model | `dall-e-3` | Latest DALL-E model |
| n | `1` | DALL-E 3 only supports 1 image per request |
| size | See below | Image dimensions |
| quality | `standard` or `hd` | HD for higher detail |
| style | `vivid` or `natural` | Vivid = hyper-real, Natural = more realistic |

### 5.4 Size Selection by Image Type

| Image Type | Size | Aspect Ratio |
|------------|------|--------------|
| Hero Image | `1792x1024` | Landscape (16:9) |
| Product Image | `1024x1024` | Square (1:1) |
| Banner | `1792x1024` | Landscape (16:9) |
| Social Media | `1024x1024` | Square (1:1) |
| Vertical Banner | `1024x1792` | Portrait (9:16) |
| Background Pattern | `1024x1024` | Square (1:1) |

### 5.5 Prompt Templates

#### Hero Image
```
Professional hero image for {{businessName}}, a {{businessDescription}}. 
{{styleDescriptors}} aesthetic, {{brandTones}} mood. 
High-quality commercial photography style. 
No text or logos in the image.
```

**Variables:**
- `businessName`: User's business name
- `businessDescription`: Brief description of business
- `styleDescriptors`: Design styles (Modern, Elegant, etc.)
- `brandTones`: Brand personality (Professional, Friendly, etc.)

#### Product Image
```
Product photography of {{productName}} for {{businessName}}. 
Clean {{styleDescriptors}} aesthetic, studio lighting, 
professional e-commerce style, white or neutral background.
No text or watermarks.
```

#### Team/About Photo
```
Professional team photo placeholder for {{businessName}}. 
{{brandTones}} atmosphere, modern office or workspace setting.
Diverse group of professionals, natural poses, warm lighting.
```

#### Banner Image
```
Marketing banner for {{businessName}} {{campaignName}}. 
{{styleDescriptors}} design, promotional, eye-catching, 
{{primaryColor}} color accents. No text.
```

#### Background Pattern
```
Abstract background pattern for {{businessName}} website. 
Subtle {{styleDescriptors}} style, {{primaryColor}} and {{secondaryColor}} tones, 
seamless texture, minimal, suitable for text overlay.
```

### 5.6 Cost Optimization

| Quality | Size | Cost per Image |
|---------|------|----------------|
| Standard | 1024x1024 | $0.040 |
| Standard | 1792x1024 | $0.080 |
| Standard | 1024x1792 | $0.080 |
| HD | 1024x1024 | $0.080 |
| HD | 1792x1024 | $0.120 |
| HD | 1024x1792 | $0.120 |

**Optimization Strategy:**
- Use `standard` quality for initial drafts and previews
- Use `hd` quality only for final published hero images
- Cache generated images to avoid regeneration
- Store the `revised_prompt` from API response for reproducibility

### 5.7 Image Storage

**Workflow:**
1. Receive temporary URL from DALL-E (expires in ~1 hour)
2. Download image binary immediately
3. Resize/optimize for web delivery
4. Upload to CDN/file storage with unique filename
5. Store metadata in database:
   - Original prompt
   - Revised prompt (from DALL-E)
   - Image type
   - Dimensions
   - CDN URL
   - Site/page association
6. Return permanent CDN URL to frontend

---

## 6. Website Scraping System

### 6.1 Feature Overview

The scraping system analyzes reference websites provided by users during onboarding. It extracts design patterns, content structure, color palettes, and navigation to inform AI-generated content.

### 6.2 Scraping Architecture

```
┌─────────────────┐
│ Reference URL   │
│ Input           │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Validate URL    │
│ Check robots.txt│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Detect Platform │
│ (WP/Shopify/etc)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Queue Background│
│ Scraping Job    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────┐
│              BACKGROUND WORKER               │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────┐     ┌─────────────┐        │
│  │   Sitemap   │────▶│    DOM      │        │
│  │   Parser    │     │   Scraper   │        │
│  └─────────────┘     └──────┬──────┘        │
│                             │               │
│         ┌───────────────────┼───────────────┤
│         ▼                   ▼               │
│  ┌─────────────┐     ┌─────────────┐        │
│  │   Asset     │     │  Content    │        │
│  │  Extractor  │     │  Analyzer   │        │
│  └──────┬──────┘     └──────┬──────┘        │
│         │                   │               │
│         └─────────┬─────────┘               │
│                   ▼                         │
│         ┌─────────────────┐                 │
│         │  AI Analysis    │                 │
│         │  (GPT-5)        │                 │
│         └────────┬────────┘                 │
│                  │                          │
└──────────────────┼──────────────────────────┘
                   │
                   ▼
         ┌─────────────────┐
         │  Store Results  │
         │  Return to User │
         └─────────────────┘
```

### 6.3 Platform Detection

| Platform | Detection Method | Sitemap Location |
|----------|------------------|------------------|
| WordPress | Meta generator tag containing "WordPress", `/wp-content/` paths, `/wp-json/` API | `/wp-sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` |
| Shopify | `cdn.shopify.com` URLs, `/cart.js` endpoint, Shopify cookies | `/sitemap.xml` (auto-generated) |
| WooCommerce | WordPress detection + WooCommerce-specific paths (`/product/`, `/shop/`) | WordPress sitemap + `/product-sitemap.xml` |
| Generic | Fallback when no platform detected | `/sitemap.xml`, `/sitemap-index.xml`, parse `robots.txt` |

### 6.4 Sitemap Parsing

**WordPress Sitemap Structure:**
- Main index: `/wp-sitemap.xml`
- Posts: `/wp-sitemap-posts-post-1.xml`
- Pages: `/wp-sitemap-posts-page-1.xml`
- Products (WooCommerce): `/wp-sitemap-posts-product-1.xml`

**Shopify Sitemap Structure:**
- Main index: `/sitemap.xml`
- Products: `/sitemap_products_1.xml`
- Pages: `/sitemap_pages_1.xml`
- Collections: `/sitemap_collections_1.xml`
- Blogs: `/sitemap_blogs_1.xml`

**Parsing Priority:**
1. Homepage (highest priority)
2. Main pages (About, Contact, Services)
3. Product/Collection pages
4. Blog posts (lowest priority)

### 6.5 Data Extraction

**DOM Scraper Extracts:**
- Page title and meta description
- Heading hierarchy (H1-H6)
- Section structure and content
- Navigation menus (header/footer)
- Images and media assets
- Color values from CSS
- Font families from stylesheets

**Asset Extractor Collects:**
- Logo images
- Hero/banner images
- Favicon
- Primary colors (by frequency)
- Font families used

### 6.6 AI Analysis Prompts

#### Structure Analysis Prompt
```
You are a website structure analyst. Given the scraped content from a reference 
website, analyze and extract a normalized structure.

INPUT:
- sitemap_urls: [list of discovered URLs]
- page_contents: {url: {title, headings, sections, meta}}
- navigation: {main_menu, footer_menu}

TASK: Create a normalized site structure that can be replicated.

OUTPUT JSON:
{
  "recommended_pages": [
    {
      "page_type": "homepage|about|products|services|contact|blog|custom",
      "suggested_name": "Page name",
      "sections_detected": ["hero", "features", "testimonials"],
      "content_summary": "Brief description of page purpose",
      "priority": 1-10
    }
  ],
  "navigation_structure": {
    "header": [{"label": "Link text", "url": "/path", "children": []}],
    "footer": [{"label": "Link text", "url": "/path"}]
  },
  "content_patterns": ["pattern descriptions for AI page generation"]
}
```

#### Design Pattern Extraction Prompt
```
You are a design system analyst. Extract design tokens and patterns from 
the scraped website data.

INPUT:
- colors_found: [hex codes with frequency]
- fonts_detected: [font families]
- spacing_patterns: [common margin/padding values]
- component_styles: {buttons, cards, headers}

OUTPUT JSON:
{
  "color_palette": {
    "primary": "#hex",
    "secondary": "#hex",
    "accent": "#hex",
    "background": "#hex",
    "text": "#hex"
  },
  "typography": {
    "heading_font": "Font Family",
    "body_font": "Font Family",
    "scale": "modular|linear"
  },
  "design_style": ["modern", "minimal", "bold"],
  "component_patterns": {
    "buttons": "style description",
    "cards": "style description",
    "sections": "layout patterns"
  }
}
```

#### Content Rewriting Prompt
```
You are a content strategist. Given extracted content from a reference site, 
generate NEW original content for the user's business.

IMPORTANT: Never copy content directly. Use the reference only for:
- Understanding content structure and flow
- Identifying effective messaging patterns
- Recognizing section purposes

INPUT:
- reference_content: {sections with text}
- user_business: {name, description, industry, target_audience}
- brand_voice: {tones, personality}

OUTPUT: New, original content tailored to the user's brand that follows 
similar structural patterns but is completely unique.
```

### 6.7 Rate Limiting & Ethics

**Rules:**
- Check `robots.txt` before scraping any URL
- Respect `Crawl-delay` directive if present
- Maximum 1 request per second per domain
- Set proper User-Agent: `UniversellBot/1.0 (FastShop Reference Analyzer)`
- Cache responses to avoid duplicate requests
- Timeout: 30 seconds per page
- Maximum: 50 pages per reference site
- Do not scrape password-protected content

**Job Queue:**
- Scraping runs as background job
- Return job ID immediately to frontend
- Frontend polls for status updates
- Store results for future reference

---

## 7. GrapeJS Page Builder

### 7.1 Feature Overview

GrapeJS provides a visual drag-and-drop page editor allowing users to customize AI-generated pages or build new pages from scratch using pre-built blocks.

### 7.2 Editor Components

```
┌────────────────────────────────────────────────────────────────────┐
│                         EDITOR HEADER                               │
│  [← Back] [Page Name]                    [Preview] [Save] [Publish] │
├─────────────┬──────────────────────────────────────────┬───────────┤
│             │                                          │           │
│   AI CHAT   │            VISUAL CANVAS                 │  BLOCKS   │
│   SIDEBAR   │                                          │  PANEL    │
│             │     ┌────────────────────────────┐       │           │
│  [Describe  │     │                            │       │  [Hero]   │
│   changes]  │     │     Page Preview           │       │  [Text]   │
│             │     │     with Live Editing      │       │  [Image]  │
│  [AI       │     │                            │       │  [Gallery]│
│   Response] │     │                            │       │  [CTA]    │
│             │     └────────────────────────────┘       │  [Contact]│
│             │                                          │  [...]    │
├─────────────┴──────────────────────────────────────────┴───────────┤
│                         STYLE MANAGER                               │
│  [Typography] [Colors] [Spacing] [Layout] [Effects]                 │
└────────────────────────────────────────────────────────────────────┘
```

### 7.3 Custom Block Categories

#### FastShop Blocks
| Block | Description |
|-------|-------------|
| Hero Section | Full-width banner with headline, subheadline, CTA button |
| Text Block | Rich text content with formatting options |
| Image | Single image with caption and link options |
| Image Gallery | Grid or carousel of images |
| Features Grid | 3-4 column feature highlights with icons |
| Testimonials | Customer review carousel or grid |
| Call to Action | Prominent CTA section with button |
| Contact Form | Customizable contact form |
| Products Grid | Dynamic product display from inventory |
| Services List | Service offerings with descriptions |
| FAQ Accordion | Expandable Q&A section |
| Team Grid | Team member profiles |
| Pricing Table | Pricing plan comparison |
| Social Links | Social media icon links |
| Map | Embedded location map |
| Video | Embedded video player |

### 7.4 Block HTML Templates

#### Hero Section
```html
<section class="hero-section" data-gjs-type="fastshop-hero">
  <div class="hero-content">
    <h1 class="hero-headline" data-gjs-editable="true">
      Your Headline Here
    </h1>
    <p class="hero-subheadline" data-gjs-editable="true">
      Supporting text that explains your value proposition
    </p>
    <a href="#" class="hero-cta" data-gjs-editable="true">
      Call to Action
    </a>
  </div>
</section>
```

#### Features Grid
```html
<section class="features-section" data-gjs-type="fastshop-features">
  <h2 class="section-headline" data-gjs-editable="true">
    Why Choose Us
  </h2>
  <div class="features-grid">
    <div class="feature-item">
      <div class="feature-icon" data-gjs-editable="true">★</div>
      <h3 class="feature-title" data-gjs-editable="true">Feature One</h3>
      <p class="feature-description" data-gjs-editable="true">
        Description of this feature and its benefits.
      </p>
    </div>
    <!-- Repeat for additional features -->
  </div>
</section>
```

#### Testimonials
```html
<section class="testimonials-section" data-gjs-type="fastshop-testimonials">
  <h2 class="section-headline" data-gjs-editable="true">
    What Our Customers Say
  </h2>
  <div class="testimonials-grid">
    <div class="testimonial-item">
      <p class="testimonial-quote" data-gjs-editable="true">
        "Amazing service and quality products!"
      </p>
      <div class="testimonial-author">
        <span class="author-name" data-gjs-editable="true">John Doe</span>
        <span class="author-role" data-gjs-editable="true">Customer</span>
      </div>
    </div>
  </div>
</section>
```

### 7.5 AI Block Generation

**Workflow:**
1. User opens AI sidebar in editor
2. Describes desired section: "Add a section showing our 3 main services with icons"
3. AI generates appropriate HTML block with content
4. Block inserted at cursor position in canvas
5. User can further customize visually

**AI Block Generation Prompt:**
```
You are a FastShop Block Generator. Generate semantic HTML for website sections.

REQUIREMENTS:
- Use semantic HTML5 elements
- Include data-gjs-editable="true" on text elements for inline editing
- Use CSS variables for brand colors: var(--primary), var(--secondary), var(--accent)
- Ensure responsive design with mobile-first approach
- Include placeholder content specific to the business

INPUT:
- Block description: {{userDescription}}
- Business context: {{businessInfo}}
- Brand colors: {{colors}}

OUTPUT: Clean HTML string only, no markdown formatting.
```

### 7.6 Brand Color Injection

When editor loads, inject brand colors as CSS variables:

```css
:root {
  --primary: #F97316;
  --secondary: #FED7AA;
  --accent: #EA580C;
  --text: #1F2937;
  --background: #FFFFFF;
  --muted: #9CA3AF;
}
```

All block templates reference these variables, ensuring consistent branding.

### 7.7 Editor Save/Export

**Save Formats:**
- **HTML**: Rendered page HTML for display
- **CSS**: Custom styles applied to page
- **JSON**: GrapeJS component structure for continued editing

**Export Options:**
- Save to database (default)
- Download as HTML file
- Publish to live site

---

## 8. Menu Builder

### 8.1 Feature Overview

The Menu Builder allows users to create and manage navigation menus for their website header and footer through a visual drag-and-drop interface.

### 8.2 Menu Structure

```
HEADER MENU                          FOOTER MENU
├── Home                             ├── Privacy Policy
├── Products ▼                       ├── Terms of Service
│   ├── Category 1                   ├── Contact Us
│   ├── Category 2                   └── FAQ
│   └── Category 3
├── Services
├── About Us
└── Contact
```

### 8.3 Menu Item Types

| Type | Description | Properties |
|------|-------------|------------|
| `page` | Internal page link | label, pageId, url |
| `category` | Product/service category | label, categoryId, url |
| `product` | Single product link | label, productId, url |
| `custom` | Custom URL | label, url, openInNewTab |
| `dropdown` | Parent with children | label, children[] |

### 8.4 Menu Item Data Structure

```json
{
  "id": "unique-id",
  "label": "Display Text",
  "url": "/page-slug",
  "itemType": "page|category|product|custom",
  "referenceId": "linked-entity-id",
  "parentId": null,
  "sortOrder": 1,
  "isVisible": true,
  "openInNewTab": false,
  "children": []
}
```

### 8.5 Menu Operations

| Operation | Description |
|-----------|-------------|
| Add Item | Add new menu item from available sources |
| Remove Item | Delete item (and children if dropdown) |
| Reorder | Drag and drop to change position |
| Nest | Drag item onto another to create dropdown |
| Unnest | Drag nested item to top level |
| Edit | Inline edit label and properties |
| Toggle Visibility | Show/hide item without deleting |

### 8.6 Available Sources

**Pages:**
- All published website pages
- Draft pages (marked as such)

**Categories:**
- Product categories from inventory
- Service categories

**Products/Services:**
- Individual products
- Individual services

**Custom Links:**
- External URLs
- Anchor links
- Email/phone links

### 8.7 Menu Preview

The builder includes a live preview showing how the menu appears on the website, updating in real-time as changes are made.

---

## 9. API Endpoints

**Integration Note:**  
FastShop is a module within the Universell platform and primarily uses **Universell v5 REST APIs** documented in [Section 11](#11-universell-api-integration). This section documents FastShop-specific endpoints for the frontend UI layer that sit on top of Universell's core APIs.

**Key Integration Points:**
- **Data Loading:** FastShop uses Universell `/api/v5/` endpoints to load merchant, inventory, and category data
- **Authentication:** Uses Universell's `appAuthToken` header authentication (see Section 11.2)
- **Storage:** Generated pages and sites are stored in Universell's existing database structure
- **Frontend APIs:** The endpoints below are FastShop-specific UI/generation endpoints

**For complete Universell API integration details, see [Section 11: Universell API Integration](#11-universell-api-integration)**

---

### 9.1 Authentication

FastShop endpoints use Universell's authentication system:

**Backend (Universell API):**
```http
appAuthToken: LOREM7C6457566GFD06D210K96E5AK77D6AC6B17C7
```

**Frontend (FastShop UI):**
```http
Authorization: Bearer <jwt_token>
```

### 9.2 Site Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/sites` | List user's sites |
| POST | `/api/v1/sites` | Create new site |
| GET | `/api/v1/sites/{id}` | Get site details |
| PUT | `/api/v1/sites/{id}` | Update site |
| DELETE | `/api/v1/sites/{id}` | Delete site |
| POST | `/api/v1/sites/{id}/publish` | Publish site |

**Create Site Request:**
```json
{
  "name": "My Store",
  "subdomain": "mystore"
}
```

**Site Response:**
```json
{
  "id": 1,
  "userId": 123,
  "name": "My Store",
  "subdomain": "mystore",
  "customDomain": null,
  "status": "draft",
  "brandVaultId": 1,
  "createdAt": "2026-01-15T10:00:00Z",
  "updatedAt": "2026-01-15T10:00:00Z"
}
```

### 9.3 Brand Vault

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/sites/{id}/brand` | Get brand vault |
| PUT | `/api/v1/sites/{id}/brand` | Update brand vault |
| POST | `/api/v1/sites/{id}/brand/extract-colors` | Extract colors from image |

**Brand Vault Request:**
```json
{
  "primaryColor": "#F97316",
  "secondaryColor": "#FED7AA",
  "accentColor": "#EA580C",
  "designStyles": ["modern", "minimal"],
  "typographyPreference": "clean-modern",
  "brandTones": ["friendly", "professional"],
  "targetAudience": "Young professionals aged 25-40",
  "inspirationLinks": ["https://example.com"],
  "socialLinks": ["https://instagram.com/mybrand"],
  "notesForAi": "Focus on sustainability messaging"
}
```

### 9.4 Pages

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/sites/{id}/pages` | List site pages |
| POST | `/api/v1/sites/{id}/pages` | Create page |
| GET | `/api/v1/sites/{id}/pages/{pageId}` | Get page with content |
| PUT | `/api/v1/sites/{id}/pages/{pageId}` | Update page |
| DELETE | `/api/v1/sites/{id}/pages/{pageId}` | Delete page |
| PUT | `/api/v1/sites/{id}/pages/reorder` | Reorder pages |

**Create Page Request:**
```json
{
  "name": "About Us",
  "slug": "about",
  "pageType": "about",
  "status": "draft"
}
```

**Page Response:**
```json
{
  "id": 1,
  "siteId": 1,
  "name": "About Us",
  "slug": "about",
  "pageType": "about",
  "contentHtml": "<section>...</section>",
  "contentCss": ".hero { ... }",
  "contentJson": {},
  "seoTitle": "About Us | My Store",
  "seoDescription": "Learn about our story...",
  "status": "draft",
  "sortOrder": 2,
  "createdAt": "2026-01-15T10:00:00Z",
  "updatedAt": "2026-01-15T10:00:00Z"
}
```

### 9.5 Menu

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/sites/{id}/menu/{location}` | Get menu (header/footer) |
| PUT | `/api/v1/sites/{id}/menu/{location}` | Update menu structure |

**Menu Request:**
```json
{
  "items": [
    {
      "id": "1",
      "label": "Home",
      "url": "/",
      "itemType": "page",
      "referenceId": "home",
      "sortOrder": 1,
      "isVisible": true,
      "children": []
    },
    {
      "id": "2",
      "label": "Products",
      "url": "/products",
      "itemType": "page",
      "referenceId": "products",
      "sortOrder": 2,
      "isVisible": true,
      "children": [
        {
          "id": "2-1",
          "label": "Bakery",
          "url": "/products/bakery",
          "itemType": "category",
          "referenceId": "bakery",
          "sortOrder": 1,
          "isVisible": true
        }
      ]
    }
  ]
}
```

### 9.6 AI Chat

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/ai/chat` | Send chat message (SSE stream) |

**Chat Request:**
```json
{
  "message": "I want a modern, professional look",
  "conversationId": "conv-123",
  "context": {
    "businessInfo": {
      "name": "Sunrise Cafe",
      "description": "Artisan bakery and coffee shop"
    },
    "brandVault": {
      "primaryColor": "#F97316",
      "designStyles": ["modern"],
      "brandTones": ["friendly"]
    },
    "currentStep": "style"
  }
}
```

**Response:** Server-Sent Events stream

### 9.7 AI Generation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/ai/generate-page` | Generate full page |
| POST | `/api/v1/ai/generate-section` | Generate single section |
| POST | `/api/v1/ai/generate-content` | Generate text content |

**Generate Page Request:**
```json
{
  "siteId": 1,
  "pageType": "homepage",
  "customPrompt": "Focus on our fresh daily baked goods",
  "includeImages": true
}
```

**Generate Page Response:**
```json
{
  "success": true,
  "page": {
    "metadata": {
      "title": "Sunrise Cafe & Bakery",
      "description": "Fresh baked goods daily...",
      "slug": "home"
    },
    "sections": [...],
    "designTokens": {...}
  },
  "generatedImages": [
    {
      "id": 1,
      "url": "https://cdn.example.com/image.jpg",
      "type": "hero"
    }
  ]
}
```

### 9.8 Image Generation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/images/generate` | Generate AI image |
| GET | `/api/v1/images/{id}` | Get image details |
| DELETE | `/api/v1/images/{id}` | Delete image |

**Generate Image Request:**
```json
{
  "siteId": 1,
  "imageType": "hero",
  "customPrompt": "Warm bakery interior with fresh bread",
  "size": "1792x1024",
  "quality": "standard"
}
```

**Generate Image Response:**
```json
{
  "success": true,
  "image": {
    "id": 1,
    "url": "https://cdn.example.com/generated/abc123.jpg",
    "prompt": "Warm bakery interior...",
    "revisedPrompt": "A warm, inviting bakery...",
    "type": "hero",
    "width": 1792,
    "height": 1024
  }
}
```

### 9.9 Website Scraping

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/scrape` | Start scraping job |
| GET | `/api/v1/scrape/{jobId}` | Get job status |
| GET | `/api/v1/scrape/{jobId}/results` | Get scraping results |
| DELETE | `/api/v1/scrape/{jobId}` | Cancel/delete job |

**Start Scrape Request:**
```json
{
  "url": "https://example-bakery.com",
  "siteId": 1
}
```

**Scrape Status Response:**
```json
{
  "jobId": "job-123",
  "status": "processing",
  "progress": {
    "pagesFound": 15,
    "pagesScraped": 8,
    "currentPage": "https://example.com/about"
  },
  "startedAt": "2026-01-15T10:00:00Z"
}
```

**Scrape Results Response:**
```json
{
  "jobId": "job-123",
  "status": "completed",
  "results": {
    "platformDetected": "wordpress",
    "pagesAnalyzed": 15,
    "structure": {
      "recommendedPages": [...],
      "navigationStructure": {...}
    },
    "design": {
      "colorPalette": {...},
      "typography": {...},
      "designStyle": [...]
    },
    "contentPatterns": [...]
  },
  "completedAt": "2026-01-15T10:05:00Z"
}
```

---

## 10. Cost Estimation

**Context:** These estimates are for **NEW merchants** with only inventory data (no customer/order history).

### 10.1 OpenAI API Pricing (GPT-5 / GPT-4o)

| Operation | Input Tokens | Output Tokens | Estimated Cost | Notes |
|-----------|--------------|---------------|----------------|-------|
| Data loading & analysis | ~1,000 | ~500 | $0.015 | Analyze inventory from Universell API |
| Chat message (avg) | ~600 | ~400 | $0.010 | Includes merchant context |
| Page generation | ~2,500 | ~5,000 | $0.075 | With real inventory data |
| Section generation | ~1,000 | ~2,000 | $0.030 | Data-driven sections |
| Content refinement | ~1,200 | ~1,200 | $0.024 | Context-aware editing |

**Key Differences for NEW Merchants:**
- **Higher input tokens:** Rich context with full inventory data
- **Lower overall cost:** Skip customer/order analysis (zero data)
- **More focused:** Generate only what's needed based on available data

### 10.2 DALL-E 3 Pricing

| Quality | Size | Cost per Image | Use Case |
|---------|------|----------------|----------|
| Standard | 1024x1024 | $0.040 | Product placeholders |
| Standard | 1792x1024 | $0.080 | Hero banners (landscape) |
| Standard | 1024x1792 | $0.080 | Mobile hero (portrait) |
| HD | 1024x1024 | $0.080 | Final product photos |
| HD | 1792x1024 | $0.120 | Final hero images |
| HD | 1024x1792 | $0.120 | Final mobile hero |

**Optimization Strategy:** Use Standard quality during onboarding, upgrade to HD on request.

### 10.3 NEW Merchant Journey Costs

#### Scenario A: Bakery with 50 Products (30 have images, 20 missing)

| Step | Details | Cost |
|------|---------|------|
| Data Loading | Load merchant + 50 inventory items via Universell API | $0.015 |
| AI Chat | 10 messages with inventory context | $0.10 |
| Page Generation | 6 pages (Home, Products, About, Contact, Terms, Privacy) | $0.45 |
| DALL-E Images | 20 missing product photos + 1 hero = 21 images (standard) | $0.88 |
| Content Refinement | 3 adjustments | $0.072 |
| **Total** | **Complete site** | **$1.52** |

#### Scenario B: Salon with 25 Services (no product images needed)

| Step | Details | Cost |
|------|---------|------|
| Data Loading | Load merchant + 25 services | $0.012 |
| AI Chat | 8 messages | $0.08 |
| Page Generation | 6 pages (Home, Services, Booking, About, Contact, Terms) | $0.45 |
| DALL-E Images | 1 hero + 2 section backgrounds = 3 images | $0.20 |
| Content Refinement | 2 adjustments | $0.048 |
| **Total** | **Complete site** | **$0.79** |

#### Scenario C: Zero Inventory (Coming Soon template)

| Step | Details | Cost |
|------|---------|------|
| Data Loading | Detect zero inventory | $0.005 |
| AI Generation | 2 pages (Coming Soon, Contact) | $0.10 |
| DALL-E Images | 1 hero image | $0.08 |
| **Total** | **Minimal site** | **$0.19** |

### 10.4 Average Cost per Merchant (NEW Merchants)

**Typical Distribution:**
- 60% have 20-60 items (avg cost: **$0.85-$1.20**)
- 30% have 1-20 items (avg cost: **$0.50-$0.85**)
- 10% have zero inventory (avg cost: **$0.15-$0.25**)

**Weighted Average:** ~**$0.87 per merchant**

### 10.5 Cost Optimization Strategies

| Strategy | Expected Savings | Implementation | Impact on NEW Merchants |
|----------|-----------------|----------------|------------------------|
| **Semantic Caching** | 40-50% | Cache similar prompts | High - similar inventory types |
| **Prompt Optimization** | 20-30% | Efficient data serialization | Medium - large inventories benefit |
| **Model Routing** | 50-70% | GPT-4o-mini for simple tasks | Low - need quality for first site |
| **Batch Processing** | 15-25% | Parallel API calls | High - multiple pages generated |
| **Image Quality Tiering** | 40-50% | Standard→HD on upgrade | High - most use standard initially |
| **Skip Empty Data** | 30-40% | Don't call customer/order APIs | **Critical for NEW merchants** |
| **Response Caching** | 100% on repeats | Cache Universell API responses | Medium - inventory doesn't change often |

**Implementation Priority for NEW Merchants:**
1. ✅ **Skip customer/order APIs** (40% savings) - IMPLEMENTED
2. ✅ **Use Standard quality images** (50% savings) - DEFAULT
3. ✅ **Batch parallel requests** (25% savings) - RECOMMENDED
4. ⚠️ **Semantic caching** (45% savings) - REQUIRES INFRASTRUCTURE

**With Basic Optimization:** ~**$0.65 per merchant** (25% reduction)  
**With Full Optimization:** ~**$0.48 per merchant** (45% reduction)

### 10.6 Monthly Cost Projections

#### Without Optimization

| Merchants/Month | Avg Cost/Merchant | Monthly AI Cost | Notes |
|-----------------|-------------------|-----------------|-------|
| 100 | $0.87 | $87 | Early stage |
| 1,000 | $0.87 | $870 | Growth phase |
| 10,000 | $0.87 | $8,700 | Scale phase |

#### With Basic Optimization (Skip APIs, Standard Images, Batching)

| Merchants/Month | Avg Cost/Merchant | Monthly AI Cost | Savings |
|-----------------|-------------------|-----------------|---------|
| 100 | $0.65 | $65 | $22/month (25%) |
| 1,000 | $0.65 | $650 | $220/month (25%) |
| 10,000 | $0.65 | $6,500 | $2,200/month (25%) |

#### With Full Optimization (+ Semantic Caching)

| Merchants/Month | Avg Cost/Merchant | Monthly AI Cost | Savings |
|-----------------|-------------------|-----------------|---------|
| 100 | $0.48 | $48 | $39/month (45%) |
| 1,000 | $0.48 | $480 | $390/month (45%) |
| 10,000 | $0.48 | $4,800 | $3,900/month (45%) |

### 10.7 Cost by Merchant Type

| Business Type | Typical Inventory | Avg Images Needed | Est. Cost | Time |
|--------------|-------------------|-------------------|-----------|------|
| **Bakery/Restaurant** | 30-80 items | 15-40 images | $0.90-$1.80 | 8-12 min |
| **Retail Store** | 50-200 items | 20-100 images | $1.20-$4.50 | 10-15 min |
| **Service Business** | 10-30 services | 1-5 images | $0.45-$0.85 | 5-8 min |
| **Hybrid (Products+Services)** | 20-60 items | 10-30 images | $0.75-$1.50 | 8-10 min |
| **Zero Inventory** | 0 items | 1-2 images | $0.15-$0.25 | 2-3 min |

### 10.8 ROI Analysis

**Traditional Website Development:**
- Custom design: $3,000-$15,000
- Development time: 2-6 weeks
- Updates: Additional cost per change

**FastShop AI Generation:**
- Cost: $0.48-$1.50
- Time: 5-15 minutes
- Updates: Regenerate sections for free (only pay for AI)

**ROI:** FastShop reduces website creation cost by **99.99%** and time by **99.8%**

---

## 11. Universell API Integration

### 11.1 Overview

FastShop integrates deeply with the Universell CodeIgniter backend through the `/api/v5/` REST API. This section documents how FastShop intelligently orchestrates API calls to load merchant data, analyze inventory, and automatically generate complete online stores.

**Key Integration Points:**
- **Onboarding:** Load merchant + inventory data at wizard start
- **AI Analysis:** Pass real data to GPT-5 for context-aware generation
- **Page Generation:** Create content using actual product/service information
- **Image Generation:** Detect missing photos and generate with DALL-E 3
- **Save & Publish:** Write generated pages back to Universell database

**Target User Context:**
- **NEW merchants** launching their first online store
- **Only inventory data available** - products/services added but not yet selling
- **NO historical data** - zero orders, zero customers, zero revenue
- **AI generates aspirational content** without relying on metrics that don't exist yet

### 11.2 Authentication & Configuration

**Authentication Method:**

All Universell API requests require an `appAuthToken` header for authentication.

```http
POST /api/v5/get/inventory
Host: universell-api-domain.com
Content-Type: application/x-www-form-urlencoded
appAuthToken: LOREM7C6457566GFD06D210K96E5AK77D6AC6B17C7

merchant_id=8612137983757
```

**Configuration Requirements:**

```php
// config/fastshop.php
return [
    'universell_api_base_url' => env('UNIVERSELL_API_URL'),
    'app_auth_token' => env('UNIVERSELL_APP_AUTH_TOKEN'),
    'merchant_id' => session('merchant_id'),
    'api_timeout' => 30, // seconds
    'max_retries' => 3,
];
```

**Common Parameters:**

| Parameter | Required | Description |
|-----------|----------|-------------|
| `merchant_id` | Yes | Unique merchant identifier |
| `time_zone` | No | Merchant's timezone for date filtering |
| `page` | No | Pagination (for large datasets) |
| `search` | No | Search/filter term |

### 11.3 Core API Endpoints for FastShop

#### 11.3.1 Inventory Endpoints

**Get All Inventory**

Retrieves complete inventory list with pagination support.

```http
POST /api/v5/get/inventory
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757&page=1&search=
```

**Response Structure:**
```json
{
  "status": "success",
  "data": [
    {
      "inventory_id": "INV123456",
      "name": "Chocolate Cake",
      "price": "25.99",
      "description": "Rich chocolate layer cake",
      "category": "Cakes",
      "sku": "CAKE-001",
      "stock_quantity": "50",
      "images": ["url1", "url2"],
      "variants": [...],
      "modifiers": [...]
    }
  ],
  "total_count": 50
}
```

**Get Inventory with Categories**

```http
POST /api/v5/get/inventory_with_category
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns inventory items grouped by category for organized page generation.

**Get Inventory Images**

```http
POST /api/get/inventory_document_and_image
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns all product images and documents. Used to detect missing images that need DALL-E generation.

**Get Inventory Categories**

```http
POST /api/v5/get/inventory_category
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns category list for navigation and page organization.

#### 11.3.2 Merchant Endpoints

**Get Merchant Details**

```http
POST /api/v5/get/qbmerchant
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

**Response Structure:**
```json
{
  "status": "success",
  "data": {
    "merchant_id": "8612137983757",
    "business_name": "Sweet Delights Bakery",
    "business_type": "Retail",
    "phone": "(555) 123-4567",
    "email": "info@sweetdelights.com",
    "address": "123 Main St, City, State 12345",
    "business_hours": "Mon-Sat 9AM-6PM",
    "description": "Family-owned bakery specializing in custom cakes"
  }
}
```

**Get Merchant Policies**

```http
POST /api/v5/get/merchant_term_policy
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns terms of service and privacy policy for Terms/Privacy pages.

**Get Online Dashboard**

```http
POST /api/v5/get/dashboard_online
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns dashboard data - for NEW merchants, this will show zero/null for orders and customers.

#### 11.3.3 Modifier & Variant Endpoints

**Get Modifiers**

```http
POST /api/v5/get/modifiersgroupswithmodifiers
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns product modifiers (add-ons, customizations) used in product pages.

**Get Inventory Variants**

```http
POST /api/v5/get/get/wpinventory
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Returns product variants (sizes, colors, etc.) for product options.

#### 11.3.4 Customer Endpoints (NEW MERCHANT = ZERO DATA)

**Note:** For NEW merchants, these endpoints will return empty arrays or zero counts.

**Get Customer List**

```http
POST /api/v5/get/customer
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757
```

Expected Response for NEW merchant: `{"status": "success", "data": [], "total_count": 0}`

**Important:** FastShop should NOT call customer/order endpoints during onboarding for new merchants to save API calls and processing time.

#### 11.3.5 Dashboard Analytics Endpoints (NEW MERCHANT = ZERO DATA)

**Get Dashboard Metrics**

```http
POST /api/v5/get/dashboard
Content-Type: application/x-www-form-urlencoded

merchant_id=8612137983757&start_date=2026-01-01&end_date=2026-01-31
```

Expected Response for NEW merchant:
```json
{
  "status": "success",
  "data": {
    "total_orders": 0,
    "total_revenue": 0,
    "total_customers": 0,
    "avg_order_value": 0
  }
}
```

**Important:** Skip dashboard calls during initial onboarding for new merchants.

### 11.4 Intelligent Data Orchestration Engine

#### 11.4.1 Onboarding Data Loading Strategy

**Phase 1: Authentication & Initialization**

```php
// Step 1: Authenticate and get merchant context
$merchantId = auth()->user()->merchant_id;
$appAuthToken = config('fastshop.app_auth_token');
```

**Phase 2: Parallel Data Loading (NEW MERCHANT)**

```php
// Load only available data for NEW merchants
$promises = [
    'merchant' => $this->api->asyncPost('api/v5/get/qbmerchant', [
        'merchant_id' => $merchantId
    ]),
    'inventory' => $this->api->asyncPost('api/v5/get/inventory', [
        'merchant_id' => $merchantId
    ]),
    'categories' => $this->api->asyncPost('api/v5/get/inventory_category', [
        'merchant_id' => $merchantId
    ]),
    'inventoryImages' => $this->api->asyncPost('api/get/inventory_document_and_image', [
        'merchant_id' => $merchantId
    ]),
    'modifiers' => $this->api->asyncPost('api/v5/get/modifiersgroupswithmodifiers', [
        'merchant_id' => $merchantId
    ]),
];

// Execute all requests in parallel
$results = Promise\all($promises)->wait();

// Skip customer/order/dashboard calls for new merchants
// (would return zero data and waste API calls)
```

**Phase 3: Data Validation & Edge Case Handling**

```php
// Check for zero inventory scenario
if (empty($results['inventory']['data'])) {
    return $this->handleZeroInventory($merchantId);
}

// Check for missing images
$missingImages = $this->detectMissingImages(
    $results['inventory']['data'],
    $results['inventoryImages']['data']
);

// Detect business model from inventory
$businessModel = $this->detectBusinessModel($results['inventory']['data']);
```

#### 11.4.2 LangGraph Orchestration Workflow

```mermaid
graph TD
    Start[New Merchant Starts Onboarding] --> Auth[Authenticate via appAuthToken]
    Auth --> LoadMerchant[POST /api/v5/get/qbmerchant]
    
    LoadMerchant --> LoadInventory[POST /api/v5/get/inventory]
    LoadMerchant --> LoadCategories[POST /api/v5/get/inventory_category]
    LoadMerchant --> LoadImages[POST /api/get/inventory_document_and_image]
    
    LoadInventory --> CheckEmpty{Inventory Count > 0?}
    
    CheckEmpty -->|No| ZeroInventoryFlow[Handle Zero Inventory]
    CheckEmpty -->|Yes| LoadModifiers[POST /api/v5/get/modifiersgroupswithmodifiers]
    
    ZeroInventoryFlow --> PromptAddProducts[Prompt: Add Products First]
    ZeroInventoryFlow --> GenerateComingSoon[OR Generate Coming Soon Template]
    
    LoadModifiers --> MergeData[Merge All Data]
    LoadCategories --> MergeData
    LoadImages --> MergeData
    
    MergeData --> AIAnalysis[AI Data Analysis Agent]
    
    AIAnalysis --> AnalyzeInventory[Categorize Products/Services]
    AIAnalysis --> DetectBusinessModel[Detect Business Model]
    AIAnalysis --> IdentifyMissingImages[Identify Missing Images]
    AIAnalysis --> DeterminePageStructure[Determine Page Structure]
    
    DeterminePageStructure --> GenerateSystemPrompt[Generate Context-Rich System Prompt]
    
    GenerateSystemPrompt --> ChatConsultation[AI Design Consultation with GPT-5]
    
    ChatConsultation --> UserConfirms{User Confirms?}
    
    UserConfirms -->|Modify| AdjustSelection[User Adjusts Items]
    AdjustSelection --> ChatConsultation
    
    UserConfirms -->|Yes| GeneratePages[AI Page Generation]
    
    GeneratePages --> HomePage[Generate Homepage]
    GeneratePages --> ProductPages[Generate Product/Service Pages]
    GeneratePages --> AboutPage[Generate About Page]
    GeneratePages --> ContactPage[Generate Contact Page]
    GeneratePages --> PolicyPages[Generate Terms/Privacy]
    
    ProductPages --> CheckMissingImages{Missing Images?}
    
    CheckMissingImages -->|Yes| GenerateWithDALLE[DALL-E 3 Generation]
    CheckMissingImages -->|No| AssembleHTML[Assemble HTML]
    
    GenerateWithDALLE --> AssembleHTML
    
    AssembleHTML --> SavePages[Save to Universell DB]
    SavePages --> GenerateMenus[Generate Navigation Menus]
    GenerateMenus --> Preview[Preview & Launch]
```

#### 11.4.3 API Call Sequence with Error Handling

```php
class UniversellDataOrchestrator
{
    public function loadOnboardingData(string $merchantId): array
    {
        try {
            // Step 1: Load merchant profile
            $merchant = $this->callWithRetry('api/v5/get/qbmerchant', [
                'merchant_id' => $merchantId
            ]);
            
            // Step 2: Load inventory in parallel
            $inventoryPromises = [
                'items' => $this->api->asyncPost('api/v5/get/inventory', [
                    'merchant_id' => $merchantId
                ]),
                'categories' => $this->api->asyncPost('api/v5/get/inventory_category', [
                    'merchant_id' => $merchantId
                ]),
                'images' => $this->api->asyncPost('api/get/inventory_document_and_image', [
                    'merchant_id' => $merchantId
                ]),
            ];
            
            $inventoryData = Promise\all($inventoryPromises)->wait();
            
            // Step 3: Validate data
            if (empty($inventoryData['items']['data'])) {
                return $this->handleZeroInventory($merchant);
            }
            
            // Step 4: Load additional data only if inventory exists
            $modifiers = $this->callWithRetry('api/v5/get/modifiersgroupswithmodifiers', [
                'merchant_id' => $merchantId
            ]);
            
            // Step 5: Merge and return
            return [
                'merchant' => $merchant['data'],
                'inventory' => $inventoryData['items']['data'],
                'categories' => $inventoryData['categories']['data'],
                'images' => $inventoryData['images']['data'],
                'modifiers' => $modifiers['data'],
                'stats' => [
                    'total_items' => count($inventoryData['items']['data']),
                    'total_categories' => count($inventoryData['categories']['data']),
                    'items_with_images' => $this->countItemsWithImages($inventoryData),
                    'items_missing_images' => $this->countItemsWithoutImages($inventoryData),
                ],
            ];
            
        } catch (ApiException $e) {
            Log::error('Universell API error during onboarding', [
                'merchant_id' => $merchantId,
                'error' => $e->getMessage()
            ]);
            throw new OnboardingException('Failed to load merchant data');
        }
    }
    
    protected function callWithRetry(string $endpoint, array $data, int $maxRetries = 3): array
    {
        $attempt = 0;
        
        while ($attempt < $maxRetries) {
            try {
                return $this->api->post($endpoint, $data);
            } catch (RequestException $e) {
                $attempt++;
                if ($attempt >= $maxRetries) {
                    throw $e;
                }
                // Exponential backoff
                sleep(pow(2, $attempt));
            }
        }
    }
    
    protected function handleZeroInventory(array $merchant): array
    {
        return [
            'merchant' => $merchant['data'],
            'inventory' => [],
            'categories' => [],
            'images' => [],
            'modifiers' => [],
            'zero_inventory' => true,
            'message' => 'Please add products or services to generate your store'
        ];
    }
}
```

### 11.5 Data Mapping & Transformation

#### 11.5.1 Inventory Data → Page Elements

**Mapping Table:**

| Universell API Field | FastShop Page Element | Example Usage |
|---------------------|----------------------|---------------|
| `inventory.name` | Product title, heading | "Chocolate Cake" → `<h2>Chocolate Cake</h2>` |
| `inventory.price` | Price display | "25.99" → `<span>$25.99</span>` |
| `inventory.description` | Product description | "Rich chocolate..." → `<p>Rich chocolate...</p>` |
| `inventory.category` | Section grouping, nav | "Cakes" → Category page, menu item |
| `inventory.images[]` | Product images | `["url1", "url2"]` → `<img src="url1">` |
| `inventory.sku` | Product identifier | "CAKE-001" → Data attributes |
| `inventory.stock_quantity` | Availability status | "50" → "In Stock" badge |
| `inventory.variants[]` | Product options | Size/Color dropdowns |
| `inventory.modifiers[]` | Add-ons/customization | Extra toppings, gift wrap |
| `inventory.price_type` | Fixed/Variable pricing | "1" = fixed, "2" = variable |

**Example Transformation:**

```php
// Input: Universell inventory item
$inventoryItem = [
    'inventory_id' => 'INV123',
    'name' => 'Chocolate Cake',
    'price' => '25.99',
    'description' => 'Rich chocolate layer cake with buttercream frosting',
    'category' => 'Cakes',
    'images' => ['https://cdn.example.com/chocolate-cake.jpg'],
    'stock_quantity' => '50'
];

// Output: FastShop product card HTML
$html = <<<HTML
<div class="product-card" data-product-id="INV123">
    <img src="https://cdn.example.com/chocolate-cake.jpg" alt="Chocolate Cake" />
    <h3>Chocolate Cake</h3>
    <p>Rich chocolate layer cake with buttercream frosting</p>
    <div class="price">$25.99</div>
    <span class="badge badge-success">In Stock</span>
    <button class="btn btn-primary">Add to Cart</button>
</div>
HTML;
```

#### 11.5.2 Merchant Data → Brand/About/Contact

| Universell API Field | FastShop Page Element | Example Usage |
|---------------------|----------------------|---------------|
| `merchant.business_name` | Site title, header, about | "Sweet Delights Bakery" |
| `merchant.description` | About section | "Family-owned bakery..." |
| `merchant.phone` | Contact info, footer | "(555) 123-4567" |
| `merchant.email` | Contact form, footer | "info@sweetdelights.com" |
| `merchant.address` | Contact page, map | "123 Main St, City, State" |
| `merchant.business_hours` | Hours section | "Mon-Sat 9AM-6PM" |
| `merchant.policies` | Terms/Privacy pages | Full policy text |
| `merchant.business_type` | Theme suggestions | "Retail" → Product-focused design |

**Example Contact Page Generation:**

```php
// Input: Merchant data from API
$merchant = [
    'business_name' => 'Sweet Delights Bakery',
    'phone' => '(555) 123-4567',
    'email' => 'info@sweetdelights.com',
    'address' => '123 Main St, City, State 12345',
    'business_hours' => 'Monday-Saturday: 9AM-6PM, Sunday: Closed'
];

// Output: Contact page section
$contactHTML = <<<HTML
<section class="contact-section">
    <h2>Visit Us</h2>
    <div class="contact-info">
        <div class="info-item">
            <i class="icon-phone"></i>
            <a href="tel:5551234567">(555) 123-4567</a>
        </div>
        <div class="info-item">
            <i class="icon-email"></i>
            <a href="mailto:info@sweetdelights.com">info@sweetdelights.com</a>
        </div>
        <div class="info-item">
            <i class="icon-location"></i>
            <p>123 Main St, City, State 12345</p>
        </div>
        <div class="info-item">
            <i class="icon-clock"></i>
            <p>Monday-Saturday: 9AM-6PM<br>Sunday: Closed</p>
        </div>
    </div>
</section>
HTML;
```

#### 11.5.3 Social Proof Strategy (NEW MERCHANT - NO REAL DATA)

**What to AVOID (No Real Metrics):**

- ❌ "Trusted by 500+ customers"
- ❌ "10,000+ orders fulfilled"
- ❌ "$250K in revenue"
- ❌ Real customer testimonials with names

**What to USE (Aspirational Content):**

- ✅ "Join our growing community"
- ✅ "Discover quality products"
- ✅ "Your new favorite store"
- ✅ Generic testimonials: "Love the quality!" (no attribution)
- ✅ Focus on product features, not customer volume

**Example Testimonial Generation for NEW Merchant:**

```php
// DO NOT pull from customer database (empty for new merchants)
// Generate generic, aspirational testimonials

$testimonials = [
    [
        'quote' => 'Amazing quality and freshness!',
        'author' => null, // No real customer
        'role' => null,
        'avatar' => 'placeholder-avatar.png'
    ],
    [
        'quote' => 'Exactly what I was looking for.',
        'author' => null,
        'role' => null,
        'avatar' => 'placeholder-avatar.png'
    ]
];
```

### 11.6 Error Handling & Fallbacks

#### 11.6.1 API Error Scenarios

| Error Scenario | Detection | Fallback Strategy |
|---------------|-----------|------------------|
| **Zero Inventory** | `inventory.data.length === 0` | Prompt merchant to add products OR generate "Coming Soon" template |
| **Missing Images** | `inventory.images` is empty | Auto-generate images with DALL-E 3 using product name |
| **No Business Hours** | `merchant.business_hours` is null | Use "Contact us for hours" fallback |
| **No Address** | `merchant.address` is null | Hide location section, show contact form only |
| **No Description** | `merchant.description` is null | AI generates from business name + inventory type |
| **API Timeout** | Request exceeds 30s | Retry with exponential backoff (3 attempts) |
| **Rate Limit** | 429 response | Wait and retry after delay |
| **Auth Failure** | 401/403 response | Re-authenticate and retry |

#### 11.6.2 Edge Case Handling Code Examples

**Zero Inventory Handling:**

```php
if (empty($inventoryData['items']['data'])) {
    // Option 1: Prompt merchant
    return view('fastshop.onboarding.add-products-first', [
        'merchant' => $merchantData
    ]);
    
    // Option 2: Generate "Coming Soon" template
    return $this->generateComingSoonSite($merchantData);
}
```

**Missing Image Fallback:**

```php
foreach ($inventory as $item) {
    if (empty($item['images'])) {
        // Queue DALL-E 3 generation
        $imagePrompt = "Professional product photography of {$item['name']} for e-commerce, clean background, studio lighting";
        
        $generatedImage = $this->dalleService->generate($imagePrompt, [
            'size' => '1024x1024',
            'quality' => 'standard'
        ]);
        
        $item['images'][] = $generatedImage['url'];
    }
}
```

**Missing Merchant Data Fallback:**

```php
// Business hours fallback
$businessHours = $merchant['business_hours'] ?? 'Contact us for hours';

// Address fallback - hide section if not provided
if (empty($merchant['address'])) {
    $showLocationSection = false;
} else {
    $showLocationSection = true;
}

// Description fallback - AI generates
if (empty($merchant['description'])) {
    $merchant['description'] = $this->aiService->generateBusinessDescription(
        $merchant['business_name'],
        $this->detectBusinessType($inventoryData)
    );
}
```

### 11.7 Performance Optimization

#### 11.7.1 API Call Optimization Strategies

| Strategy | Implementation | Expected Improvement |
|----------|---------------|---------------------|
| **Parallel Requests** | Use async/promise-based API calls | 70% faster data loading |
| **Response Caching** | Cache merchant/inventory data for session | 100% reduction on repeat calls |
| **Pagination** | Load inventory in batches of 50 | Handle large inventories efficiently |
| **Conditional Loading** | Skip customer/order APIs for new merchants | 40% fewer API calls |
| **Data Compression** | Use gzip compression for responses | 60% bandwidth reduction |

**Implementation Example:**

```php
// Parallel API calls using Guzzle Promises
use GuzzleHttp\Promise;

$promises = [
    'merchant' => $client->getAsync('api/v5/get/qbmerchant'),
    'inventory' => $client->getAsync('api/v5/get/inventory'),
    'categories' => $client->getAsync('api/v5/get/inventory_category'),
];

// Execute all in parallel - 3x faster than sequential
$results = Promise\unwrap($promises);

// Cache results for this session
Cache::put("fastshop:merchant:{$merchantId}:data", $results, now()->addHours(2));
```

#### 11.7.2 Large Inventory Handling

For merchants with 100+ inventory items:

```php
// Paginated loading
$page = 1;
$allInventory = [];

do {
    $response = $this->api->post('api/v5/get/inventory', [
        'merchant_id' => $merchantId,
        'page' => $page
    ]);
    
    $allInventory = array_merge($allInventory, $response['data']);
    $page++;
    
} while (count($response['data']) > 0);

// Or load first page only, generate initial pages
// Then lazy-load remaining items in background
```

### 11.8 Testing & Validation

#### 11.8.1 API Integration Tests

```php
class UniversellAPITest extends TestCase
{
    public function test_can_load_merchant_data()
    {
        $response = $this->api->post('api/v5/get/qbmerchant', [
            'merchant_id' => $this->testMerchantId
        ]);
        
        $this->assertEquals('success', $response['status']);
        $this->assertArrayHasKey('business_name', $response['data']);
    }
    
    public function test_handles_zero_inventory_gracefully()
    {
        $orchestrator = new UniversellDataOrchestrator();
        $result = $orchestrator->loadOnboardingData($this->newMerchantId);
        
        $this->assertTrue($result['zero_inventory']);
        $this->assertCount(0, $result['inventory']);
    }
    
    public function test_detects_missing_images()
    {
        $inventory = [
            ['id' => '1', 'name' => 'Product A', 'images' => []],
            ['id' => '2', 'name' => 'Product B', 'images' => ['url1']],
        ];
        
        $missing = $this->detectMissingImages($inventory);
        
        $this->assertCount(1, $missing);
        $this->assertEquals('1', $missing[0]['id']);
    }
}
```

---

## 12. End-to-End Implementation Scenarios

This section provides complete, detailed examples of how FastShop works for different merchant types using real Universell data.

### 12.1 Scenario A: NEW Bakery with 50 Products

**Merchant Profile:**
- **Business:** Sweet Delights Bakery
- **Status:** NEW merchant launching first online store
- **Inventory:** 50 items across 3 categories
- **Historical Data:** Zero customers, zero orders, zero revenue

#### Step 1: Data Loading from Universell API

```php
// API Call Sequence
$merchant = POST /api/v5/get/qbmerchant
// Response:
{
  "merchant_id": "8612137983757",
  "business_name": "Sweet Delights Bakery",
  "business_type": "Retail",
  "phone": "(555) 123-4567",
  "email": "info@sweetdelights.com",
  "address": "123 Bakery Lane, Portland, OR 97201",
  "business_hours": "Monday-Saturday: 6AM-6PM, Sunday: 8AM-4PM",
  "description": "Family-owned bakery specializing in custom cakes and fresh pastries"
}

$inventory = POST /api/v5/get/inventory
// Response: 50 items
[
  {
    "inventory_id": "INV001",
    "name": "Chocolate Cake",
    "price": "25.99",
    "description": "Rich chocolate layer cake with buttercream frosting",
    "category": "Cakes",
    "sku": "CAKE-CHOC-001",
    "stock_quantity": "15",
    "images": ["https://cdn.example.com/choc-cake.jpg"]
  },
  {
    "inventory_id": "INV002",
    "name": "Red Velvet Cake",
    "price": "28.99",
    "description": "Classic red velvet with cream cheese frosting",
    "category": "Cakes",
    "images": [] // Missing image
  },
  // ... 48 more items
]

$categories = POST /api/v5/get/inventory_category
// Response:
[
  {"category_id": "CAT001", "name": "Cakes", "item_count": 15},
  {"category_id": "CAT002", "name": "Cookies", "item_count": 20},
  {"category_id": "CAT003", "name": "Breads", "item_count": 15}
]
```

**Data Analysis:**
- **Total Items:** 50
- **Categories:** Cakes (15), Cookies (20), Breads (15)
- **Price Range:** $2.99 - $45.99
- **Items with Images:** 30 (60%)
- **Items Missing Images:** 20 (40%) - Will need DALL-E generation
- **Business Model:** Product-focused retail store

#### Step 2: AI Chat Consultation

**System Prompt Context:**
```
MERCHANT CONTEXT:
- Business: Sweet Delights Bakery
- Inventory Count: 50 items
- Top Categories: Cakes (15), Cookies (20), Breads (15)
- Price Range: $2.99 - $45.99
- Missing Images: 20 items need AI generation
- Customer Count: 0 (NEW merchant)
```

**Conversation Flow:**

```
AI: "Welcome to FastShop! I see Sweet Delights Bakery has 50 delicious items across 
Cakes, Cookies, and Breads. Let's create a beautiful site that showcases your products! 
Should we start with choosing colors that match your bakery's warm, welcoming vibe?"

User: "Yes, I want warm colors"

AI: "Perfect for a bakery! I'd suggest:
🧡 Orange (#F97316) - warm, inviting, appetizing
💛 Yellow (#EAB308) - cheerful, fresh  
💚 Green (#22C55E) - natural, wholesome
Which feels most like Sweet Delights?"

User: "Orange looks good"

AI: "Great choice! Orange creates a warm, welcoming feel. Now, I notice 20 of your 
products don't have photos yet. I can generate professional product images for items like 
Red Velvet Cake, Snickerdoodle Cookies, and Sourdough Bread using AI. Should I create 
those images?"

User: "Yes please"

AI: "Perfect! I'll generate high-quality photos for all 20 items. Now let's talk about 
your homepage. With 50 products across 3 categories, I recommend featuring your best-sellers 
in each category. Which items should we highlight?"

User: "Feature Chocolate Cake, Chocolate Chip Cookies, and Artisan Sourdough"

AI: "Excellent selections! I'll create a homepage with:
- Hero section showcasing Sweet Delights
- Featured Products: Your top 3 picks
- Browse by Category: Cakes, Cookies, Breads sections
- About Your Bakery
- Contact & Hours
Ready to generate your site?"

User: "Yes!"
```

#### Step 3: AI Page Generation

**Homepage Generation with Real Data:**

```json
{
  "metadata": {
    "title": "Sweet Delights Bakery - Fresh Baked Goods Daily | Portland, OR",
    "description": "Family-owned bakery in Portland. Shop our Cakes, Cookies, and Breads. Custom orders available. Open Monday-Sunday.",
    "slug": "home"
  },
  "sections": [
    {
      "id": "hero-1",
      "sectionType": "hero",
      "headline": "Fresh Baked Goods Made with Love",
      "subheadline": "Family recipes, quality ingredients, baked fresh every morning",
      "ctaText": "Browse Our Menu",
      "ctaLink": "/products",
      "style": {
        "backgroundColor": "#F97316",
        "textColor": "#ffffff"
      },
      "backgroundImage": {
        "generate": true,
        "prompt": "Warm bakery interior with fresh bread and pastries on wooden shelves, morning sunlight streaming through windows, rustic and inviting atmosphere"
      }
    },
    {
      "id": "featured-1",
      "sectionType": "products",
      "headline": "Customer Favorites",
      "subheadline": "Our most popular items",
      "layout": "grid-3",
      "items": [
        {
          "inventory_id": "INV001",
          "name": "Chocolate Cake",
          "price": "25.99",
          "description": "Rich chocolate layer cake with buttercream frosting",
          "image": "https://cdn.example.com/choc-cake.jpg"
        },
        {
          "inventory_id": "INV015",
          "name": "Chocolate Chip Cookies",
          "price": "3.99",
          "description": "Classic cookies with premium chocolate chips",
          "image": "https://cdn.example.com/choc-cookies.jpg"
        },
        {
          "inventory_id": "INV035",
          "name": "Artisan Sourdough",
          "price": "6.99",
          "description": "Traditional sourdough with crispy crust",
          "image": {
            "generate": true,
            "prompt": "Professional product photo of artisan sourdough bread loaf, rustic wooden board, natural lighting, e-commerce style"
          }
        }
      ]
    },
    {
      "id": "categories-1",
      "sectionType": "features",
      "headline": "Browse by Category",
      "features": [
        {
          "icon": "cake",
          "title": "Cakes",
          "description": "15 varieties including custom designs",
          "link": "/products?category=cakes"
        },
        {
          "icon": "cookie",
          "title": "Cookies",
          "description": "20 flavors baked fresh daily",
          "link": "/products?category=cookies"
        },
        {
          "icon": "bread",
          "title": "Breads",
          "description": "15 artisan breads and rolls",
          "link": "/products?category=breads"
        }
      ]
    },
    {
      "id": "about-1",
      "sectionType": "text",
      "headline": "About Sweet Delights",
      "content": "Family-owned bakery specializing in custom cakes and fresh pastries. We use quality ingredients and family recipes to create treats that bring joy to your table."
    },
    {
      "id": "testimonials-1",
      "sectionType": "testimonials",
      "headline": "What People Say",
      "testimonials": [
        {
          "quote": "The chocolate cake was absolutely delicious!",
          "author": null
        },
        {
          "quote": "Fresh and flavorful every time.",
          "author": null
        },
        {
          "quote": "Best bakery in Portland!",
          "author": null
        }
      ],
      "note": "Generic testimonials - NEW merchant has no real customer reviews yet"
    },
    {
      "id": "contact-1",
      "sectionType": "contact",
      "headline": "Visit Us",
      "phone": "(555) 123-4567",
      "email": "info@sweetdelights.com",
      "address": "123 Bakery Lane, Portland, OR 97201",
      "hours": "Monday-Saturday: 6AM-6PM\nSunday: 8AM-4PM",
      "showMap": true
    }
  ]
}
```

#### Step 4: DALL-E 3 Image Generation

**Images to Generate: 20 missing product photos + 1 hero**

```php
// Queue DALL-E generation for 20 products
$imagesToGenerate = [
  [
    "inventory_id" => "INV002",
    "prompt" => "Professional product photo of red velvet cake with cream cheese frosting, slice view, white plate, studio lighting, e-commerce style",
    "size" => "1024x1024"
  ],
  [
    "inventory_id" => "INV035",
    "prompt" => "Professional product photo of artisan sourdough bread loaf, rustic wooden board, natural lighting, e-commerce style",
    "size" => "1024x1024"
  ],
  // ... 18 more products
  [
    "type" => "hero",
    "prompt" => "Warm bakery interior with fresh bread and pastries on wooden shelves, morning sunlight streaming through windows, rustic and inviting atmosphere",
    "size" => "1792x1024"
  ]
];

// Cost: 20 products × $0.04 + 1 hero × $0.08 = $0.88
```

#### Step 5: Pages Generated

**Complete Site Structure:**

1. **Homepage** (featured above)
2. **Products Page** - All 50 items with category filters
3. **About Page** - Business story, mission, contact
4. **Contact Page** - Full contact form + map + hours
5. **Terms Page** - Standard terms template
6. **Privacy Page** - Standard privacy template

#### Step 6: Menu Generation

**Header Menu:**
```
- Home
- Products
  - Cakes
  - Cookies  
  - Breads
- About
- Contact
```

**Footer Menu:**
```
- Terms of Service
- Privacy Policy
- Contact Us
```

#### Results Summary:

**Generated:**
- 6 complete pages
- 50 product listings with real data
- 21 AI-generated images (20 products + 1 hero)
- Navigation menus
- Contact forms with real merchant info

**Cost Breakdown:**
- API calls (data loading): $0.03
- AI chat consultation (10 messages): $0.08
- Page generation (6 pages): $0.36
- DALL-E images (21 images): $0.88
- **Total: $1.35**

**Time:** ~8 minutes from start to preview

---

### 12.2 Scenario B: NEW Service Business (Salon) with 25 Services

**Merchant Profile:**
- **Business:** Glamour Hair Studio
- **Status:** NEW merchant, no bookings yet
- **Inventory:** 25 services (haircuts, coloring, treatments)
- **Historical Data:** Zero customers, zero bookings

#### Step 1: Data Loading

```json
{
  "merchant": {
    "business_name": "Glamour Hair Studio",
    "business_type": "Services",
    "phone": "(555) 987-6543",
    "email": "info@glamourhair.com",
    "address": "456 Style Ave, Los Angeles, CA 90001",
    "business_hours": "Tuesday-Saturday: 9AM-7PM, Sunday-Monday: Closed"
  },
  "inventory": [
    {
      "inventory_id": "SVC001",
      "name": "Women's Haircut",
      "price": "45.00",
      "description": "Precision cut with style consultation",
      "category": "Haircuts",
      "variants": [
        {"name": "Short Hair", "price": "45.00"},
        {"name": "Long Hair", "price": "55.00"}
      ]
    },
    {
      "inventory_id": "SVC010",
      "name": "Balayage Color",
      "price": "180.00",
      "description": "Hand-painted highlights for natural dimension",
      "category": "Hair Color"
    }
  ],
  "categories": [
    {"name": "Haircuts", "item_count": 8},
    {"name": "Hair Color", "item_count": 7},
    {"name": "Treatments", "item_count": 6},
    {"name": "Styling", "item_count": 4}
  ],
  "stats": {
    "total_items": 25,
    "price_range": "$35 - $250",
    "items_with_images": 0,
    "business_model": "Services"
  }
}
```

#### Step 2: AI Generation Strategy

**Key Differences from Product Store:**
- No product photos needed (service-based)
- Focus on service descriptions and pricing
- Booking CTA instead of "Add to Cart"
- Team/stylist section
- Before/after gallery (placeholder for now)

**Generated Homepage:**

```json
{
  "sections": [
    {
      "sectionType": "hero",
      "headline": "Transform Your Look",
      "subheadline": "Expert hair services in the heart of Los Angeles",
      "ctaText": "Book Appointment",
      "ctaLink": "/booking"
    },
    {
      "sectionType": "services",
      "headline": "Our Services",
      "layout": "list",
      "items": [
        {
          "name": "Women's Haircut",
          "price": "$45-55",
          "description": "Precision cut with style consultation",
          "duration": "45 min"
        },
        {
          "name": "Balayage Color",
          "price": "$180",
          "description": "Hand-painted highlights for natural dimension",
          "duration": "3 hours"
        }
      ]
    },
    {
      "sectionType": "testimonials",
      "headline": "Client Love",
      "testimonials": [
        {"quote": "Amazing transformation! Love my new color.", "author": null},
        {"quote": "Best haircut I've ever had.", "author": null}
      ],
      "note": "Aspirational testimonials - no real clients yet"
    }
  ]
}
```

**Pages Generated:**
1. Homepage
2. Services (all 25 listed with pricing)
3. About  
4. Booking (integration placeholder)
5. Gallery (placeholder)
6. Contact

**Cost:** ~$0.65 (no product images needed, fewer pages)
**Time:** ~5 minutes

---

### 12.3 Scenario C: NEW Merchant with ZERO Inventory

**Merchant Profile:**
- **Business:** FitLife Gym
- **Status:** Brand new, hasn't added services/products yet
- **Inventory:** 0 items
- **Historical Data:** None

#### Step 1: Zero Inventory Detection

```php
$inventoryData = POST /api/v5/get/inventory
// Response: {"data": [], "total_count": 0}

// FastShop detects zero inventory
if (empty($inventoryData['data'])) {
    return handleZeroInventory($merchant);
}
```

#### Step 2: User Prompt

**Option A: Prompt to Add Inventory**

```
FastShop: "Let's add your first products or services!"

[UI shows inventory management link]

"Add your memberships, classes, or products to get started. 
Once you've added items, come back and I'll generate your site."
```

**Option B: Generate "Coming Soon" Template**

```json
{
  "metadata": {
    "title": "FitLife Gym - Opening Soon",
    "description": "New gym opening soon in your area"
  },
  "sections": [
    {
      "sectionType": "hero",
      "headline": "FitLife Gym",
      "subheadline": "Coming Soon",
      "ctaText": "Join Waitlist",
      "content": "We're preparing an amazing fitness experience. Sign up to be notified when we launch!"
    },
    {
      "sectionType": "contact",
      "headline": "Get in Touch",
      "email": "info@fitlifegym.com",
      "showContactForm": true
    }
  ]
}
```

**Pages Generated:**
1. Coming Soon homepage
2. Contact page

**Cost:** ~$0.15 (minimal generation)
**Time:** ~2 minutes

**Next Steps for Merchant:**
1. Add inventory items (memberships, classes, products)
2. Return to FastShop
3. Regenerate site with real content

---

### 12.4 Scenario Comparison Summary

| Scenario | Inventory | Pages | Images | Cost | Time |
|----------|-----------|-------|--------|------|------|
| **Bakery (50 products)** | 50 items | 6 pages | 21 generated | $1.35 | 8 min |
| **Salon (25 services)** | 25 services | 6 pages | 3 generated | $0.65 | 5 min |
| **Gym (zero inventory)** | 0 items | 2 pages | 1 generated | $0.15 | 2 min |

**Key Takeaways:**

1. **Data-Driven:** All content uses real inventory from Universell
2. **Handles Edge Cases:** Zero inventory, missing images, minimal data
3. **No Fake Metrics:** NEW merchants get aspirational content without false claims
4. **Scalable:** Works for 5 items or 500 items
5. **Cost-Effective:** Only pay for what's generated

---

## 13. Landing Page & User Acquisition Strategy

### 13.1 Overview

**Implementation Timeline:** After first working iteration is complete and tested.

**Goal:** Minimize friction to attract and onboard as many test users as possible while gathering valuable feedback for product refinement.

**Strategy:** Offer free access with minimal signup requirements, leading users directly into the web builder experience. Provide additional free tools to create value and attract users to try FastShop.

### 13.2 Minimal Friction Signup Flow

#### Step 1: Landing Page (Plan Catcher)

**Purpose:** Capture interest with compelling value proposition and instant access.

**Required Information (Minimal):**
```
┌─────────────────────────────────────────┐
│     FastShop AI Website Builder         │
│   Create Your Store in Minutes - FREE   │
├─────────────────────────────────────────┤
│                                         │
│  Name: [_____________________]          │
│  Email: [_____________________]         │
│  Phone: [_____________________]         │
│                                         │
│  [ Create My Free Store Now ]          │
│                                         │
│  ✓ No credit card required              │
│  ✓ Live in 5 minutes                    │
│  ✓ Full AI-powered design               │
└─────────────────────────────────────────┘
```

**Backend Process:**
```php
// Auto-signup with minimal data
POST /api/v1/signup/minimal
{
  "name": "John Doe",
  "email": "john@example.com", 
  "phone": "(555) 123-4567",
  "source": "landing_page",
  "plan": "free_trial"
}

// Response:
{
  "userId": 123,
  "merchantId": "8612137983757",
  "token": "jwt_token_here",
  "redirectTo": "/onboarding/wizard"
}
```

**What Happens:**
1. Auto-create merchant account in Universell
2. Generate temporary `merchant_id`
3. Issue JWT token
4. Redirect directly to FastShop onboarding wizard
5. No email verification required (can be done later)
6. No payment information needed

#### Step 2: Direct Entry to Web Builder

User is immediately taken to the FastShop onboarding wizard (Step 1: Welcome screen) with their name pre-populated.

**Flow:**
```
Landing Page → Auto Signup (3 fields) → Redirect to Wizard → Start Building
                                                            ↓
                                                   Welcome Screen
                                                   (Name already filled)
```

**No Barriers:**
- No email confirmation required
- No payment setup
- No lengthy forms
- Straight to building experience

### 13.3 Free Value-Added Tools

**Purpose:** Attract users by providing immediate value before they even start building their store. Position FastShop as a comprehensive business toolkit, not just a website builder.

#### 13.3.1 Free Brand Creation Kit

**Tool: AI Brand Identity Generator**

**Features:**
- Business name suggestions based on industry
- Tagline generation
- Brand voice recommendations
- Color palette suggestions
- Typography pairings
- Brand personality quiz

**Implementation:**
```
Landing Page → Free Tools Section → Brand Creator
                                         ↓
                              Enter Business Idea
                                         ↓
                              AI Generates Full Brand Kit
                                         ↓
                              Download PDF or Save to Account
                                         ↓
                              "Ready to build your site?" CTA
```

**System Prompt: Brand Creator AI**
```
You are FastShop Brand Creator, an AI that helps entrepreneurs establish their 
brand identity before launching their business.

INPUTS:
- businessIdea: User's business concept (e.g., "bakery specializing in vegan cakes")
- targetAudience: Who they serve (e.g., "health-conscious millennials")
- keywords: Key attributes (e.g., "natural, eco-friendly, artisan")

TASK: Generate a complete brand identity kit:

1. BUSINESS NAME OPTIONS:
   - Generate 5 creative, memorable names
   - Include domain availability check
   - Explain meaning behind each name

2. TAGLINE/SLOGAN:
   - Generate 3 compelling taglines
   - Each should communicate unique value proposition
   - Keep under 10 words

3. BRAND VOICE:
   - Tone recommendations (e.g., warm, professional, playful)
   - Sample phrases in brand voice
   - Do's and don'ts for communication

4. COLOR PALETTE:
   - Primary color with psychological reasoning
   - Secondary and accent colors
   - Hex codes with visual swatches
   - Usage guidelines

5. TYPOGRAPHY:
   - Heading font recommendation
   - Body font recommendation  
   - Font pairings with rationale

6. BRAND PERSONALITY:
   - 5 adjectives that define the brand
   - Brand archetype (e.g., Creator, Caregiver, Hero)
   - Brand story framework

OUTPUT: Downloadable PDF with all elements + "Build Your Site Now" CTA
```

**Cost Impact:** ~$0.12 per brand kit generation

#### 13.3.2 Free Logo Creator

**Tool: AI Logo Generator**

**Features:**
- Logo design based on business name and industry
- Multiple style variations (modern, classic, minimal, playful)
- Color customization
- Icon and text-based logos
- Download in multiple formats (PNG, SVG, PDF)

**Implementation:**
```
POST /api/v1/tools/generate-logo
{
  "businessName": "Sweet Delights Bakery",
  "industry": "Food & Beverage",
  "style": "warm, artisan",
  "colorScheme": "orange, cream"
}
```

**Uses DALL-E 3:**
```
Prompt: "Professional logo for Sweet Delights Bakery, warm artisan style, 
orange and cream color scheme, minimalist, vector style, simple icon, 
suitable for business cards and signage, white background"
```

**Options Generated:** 3 logo variations
**Cost Impact:** ~$0.24 per logo generation (3 images × $0.08)

**Upgrade Path:** "Need more variations? Build your full site for free!"

#### 13.3.3 Free Collateral Design Creator

**Tool: Marketing Materials Generator**

**Features:**
- Business cards
- Flyers
- Social media graphics
- Email signatures
- Menu templates (for restaurants)
- Service brochures

**Templates Available:**
- Business Card (3.5" × 2")
- Instagram Post (1080 × 1080)
- Facebook Cover (820 × 312)
- Flyer (8.5" × 11")
- Menu (Letter size)

**Implementation:**
```
POST /api/v1/tools/generate-collateral
{
  "templateType": "business_card",
  "businessName": "Sweet Delights Bakery",
  "tagline": "Fresh Baked Goods Daily",
  "phone": "(555) 123-4567",
  "email": "info@sweetdelights.com",
  "address": "123 Main St",
  "brandColors": {
    "primary": "#F97316",
    "secondary": "#FED7AA"
  }
}
```

**Output:** Ready-to-print PDF + editable template in FastShop (if they signup)

**Cost Impact:** ~$0.08 per design (if using DALL-E for background graphics)

#### 13.3.4 Additional Free Tool Ideas

**1. AI Business Name Generator**
- Input: Industry, keywords, preferences
- Output: 20 name suggestions with domain availability
- Cost: $0.05

**2. Tagline Generator**
- Input: Business name, what you do
- Output: 10 compelling taglines
- Cost: $0.03

**3. Social Media Bio Creator**
- Input: Business info
- Output: Optimized bios for Instagram, Facebook, Twitter, LinkedIn
- Cost: $0.05

**4. Product Description Writer**
- Input: Product name, features
- Output: SEO-optimized product descriptions
- Cost: $0.08

**5. Email Template Creator**
- Input: Purpose (welcome, promotion, newsletter)
- Output: Professional email template
- Cost: $0.06

**6. Price Calculator**
- Input: Costs, desired margin
- Output: Recommended pricing with market analysis
- Cost: Free (no AI needed)

### 13.4 Landing Page Content Structure

**Above the Fold:**
```html
<header>
  <h1>Create Your Online Store in 5 Minutes with AI</h1>
  <p>No design skills needed. No coding required. Just your business idea.</p>
  
  <form class="signup-form">
    <input type="text" placeholder="Your Name" />
    <input type="email" placeholder="Email" />
    <input type="tel" placeholder="Phone" />
    <button>Create My Free Store Now →</button>
  </form>
  
  <ul class="trust-indicators">
    <li>✓ No credit card required</li>
    <li>✓ Live in 5 minutes</li>
    <li>✓ Full AI-powered design</li>
    <li>✓ Free forever</li>
  </ul>
</header>
```

**How It Works Section:**
```
Step 1: Tell us about your business (1 minute)
Step 2: AI generates your complete website (2 minutes)  
Step 3: Customize and publish (2 minutes)
Total: 5 minutes from idea to live website
```

**Free Tools Showcase:**
```
<section class="free-tools">
  <h2>Plus, Get These Free Tools</h2>
  
  <div class="tool-card">
    <h3>🎨 AI Brand Creator</h3>
    <p>Generate your complete brand identity with logo, colors, and voice</p>
    <a href="/tools/brand-creator">Try Free →</a>
  </div>
  
  <div class="tool-card">
    <h3>✏️ Logo Generator</h3>
    <p>Create professional logos in seconds</p>
    <a href="/tools/logo-generator">Try Free →</a>
  </div>
  
  <div class="tool-card">
    <h3>📄 Business Collateral</h3>
    <p>Business cards, flyers, social graphics</p>
    <a href="/tools/collateral">Try Free →</a>
  </div>
  
  <div class="tool-card">
    <h3>📝 Content Writer</h3>
    <p>Product descriptions, bios, taglines</p>
    <a href="/tools/content-writer">Try Free →</a>
  </div>
</section>
```

**Social Proof:**
```
"I built my entire bakery website in 6 minutes. Incredible!"
"The AI understood exactly what I needed."
"Better than paying $5,000 for a custom site."
```

**SEO Focus Section:**
```
<section class="seo-features">
  <h2>Built for Search Engines from Day One</h2>
  <ul>
    <li>✓ Auto-optimized meta tags</li>
    <li>✓ Schema markup included</li>
    <li>✓ Mobile-first responsive design</li>
    <li>✓ Fast loading speeds</li>
    <li>✓ Clean URL structure</li>
    <li>✓ XML sitemap generation</li>
  </ul>
  <p class="note">More details in Section 14: SEO Optimization</p>
</section>
```

**Pricing (For Later - Phase 2):**
```
Free Forever Plan:
- Unlimited pages
- AI generation
- All tools included
- FastShop subdomain

Pro Plan ($19/month):
- Custom domain
- Remove branding
- Priority support
- Advanced analytics
```

### 13.5 Post-Signup Journey

**Immediate Actions After Signup:**

```
1. Create merchant account in Universell
   POST /api/v5/add/merchant
   {
     "business_name": user.name + "'s Store",
     "phone": user.phone,
     "email": user.email,
     "business_type": "Retail"
   }

2. Initialize FastShop site
   POST /api/v1/sites/init
   {
     "userId": user.id,
     "merchantId": merchant.merchant_id,
     "name": user.name + "'s Store",
     "subdomain": generateSubdomain(user.name)
   }

3. Redirect to onboarding
   window.location = `/onboarding/wizard?token=${jwt}&merchantId=${merchant_id}`

4. Send welcome email (async)
   - Confirm email address
   - Quick start guide
   - Link to free tools
```

**Onboarding Wizard Pre-Population:**
```javascript
// Welcome step
welcomeStep.businessName = user.name + "'s Store"
welcomeStep.contactEmail = user.email
welcomeStep.contactPhone = user.phone

// Skip email/phone collection (already have it)
// User proceeds directly to Brand Vault setup
```

### 13.6 User Feedback Collection

**Embedded Feedback Loops:**

**1. During Onboarding:**
```javascript
// After each major step
showFeedbackPrompt({
  step: "brand_vault_completed",
  question: "How easy was it to choose your brand colors?",
  options: ["Very Easy", "Easy", "Neutral", "Difficult", "Very Difficult"],
  followUp: "Any suggestions for improvement?"
})
```

**2. After Site Generation:**
```javascript
showFeedbackPrompt({
  step: "site_generated",
  question: "How satisfied are you with your generated website?",
  rating: 1-5,
  followUp: "What could we improve?"
})
```

**3. Exit Survey (If user leaves before publishing):**
```javascript
onBeforeUnload(() => {
  if (!site.published) {
    showExitSurvey({
      question: "What stopped you from completing your site?",
      options: [
        "Didn't have inventory ready",
        "Wanted different design options",
        "Needed more customization",
        "Just exploring",
        "Other"
      ]
    })
  }
})
```

**4. Post-Launch Survey (7 days after publish):**
```
Email: "How's your store performing?"
- Have you made any sales?
- What features do you wish we had?
- Would you recommend FastShop?
- NPS score (0-10)
```

### 13.7 Analytics & Metrics to Track

**Conversion Funnel:**
```
Landing Page Views
    ↓
Signup Started (filled 1 field)
    ↓
Signup Completed (all 3 fields)
    ↓
Onboarding Started
    ↓
Brand Vault Completed
    ↓
Inventory Added
    ↓
Site Generated
    ↓
Site Published
    ↓
Custom Domain Connected (upgrade)
```

**Key Metrics:**
- Signup conversion rate (views → signups)
- Onboarding completion rate (signups → published)
- Time to first site (signup → publish)
- Free tool usage (before vs after signup)
- User retention (7-day, 30-day)
- Feature usage (which AI features used most)
- Feedback sentiment analysis
- Bug reports and error rates

**Dashboard for Product Team:**
```
┌─────────────────────────────────────────┐
│  FastShop Beta Analytics Dashboard       │
├─────────────────────────────────────────┤
│  Signups Today: 47                      │
│  Sites Published: 32                     │
│  Avg Time to Publish: 8.3 minutes       │
│  Completion Rate: 68%                    │
│                                         │
│  Top Exit Points:                       │
│  1. AI Generation (12%)                 │
│  2. Inventory Step (8%)                 │
│  3. Brand Vault (5%)                    │
│                                         │
│  Most Used Free Tools:                  │
│  1. Logo Generator (234 uses)           │
│  2. Brand Creator (189 uses)            │
│  3. Business Card (156 uses)            │
└─────────────────────────────────────────┘
```

### 13.8 Implementation Phases

**Phase 1: Core Builder (Already Planned)**
- ✅ Onboarding wizard
- ✅ AI chat integration
- ✅ Page generation
- ✅ Image generation
- ✅ GrapeJS editor
- ✅ Menu builder

**Phase 2: Landing Page & Minimal Signup (After Phase 1 Working)**
- 🔲 Design and build landing page
- 🔲 Implement minimal signup (3 fields)
- 🔲 Auto-create merchant in Universell
- 🔲 Direct redirect to wizard
- 🔲 Feedback collection system
- 🔲 Analytics dashboard

**Phase 3: Free Tools (Parallel with Phase 2)**
- 🔲 Brand Creator AI
- 🔲 Logo Generator
- 🔲 Collateral Designer
- 🔲 Additional tools (tagline, bio, etc.)
- 🔲 Tool usage tracking

**Phase 4: SEO Optimization (See Section 14)**
- 🔲 Implement SEO best practices
- 🔲 Meta tag generation
- 🔲 Schema markup
- 🔲 Sitemap generation
- 🔲 Performance optimization

**Phase 5: Polish & Scale**
- 🔲 A/B test landing page variations
- 🔲 Optimize conversion funnel
- 🔲 Add payment integration (for Pro plan)
- 🔲 Custom domain management
- 🔲 Advanced analytics

---

## 14. SEO Optimization & Best Practices

### 14.1 Overview

**Implementation Timeline:** After initial working version is tested and refined.

**Goal:** Ensure all FastShop-generated websites are optimized for search engines from day one, with automatic implementation of SEO best practices.

**Strategy:** AI-powered SEO optimization integrated into page generation, with comprehensive technical SEO foundation and user-friendly controls.

### 14.2 Top 10 SEO Practices (Integrated into FastShop)

Based on current SEO best practices, FastShop will automatically implement:

#### 1. **Optimized Meta Tags**

**AI-Generated for Every Page:**

```javascript
// System Prompt Enhancement for Page Generator
SECTION: SEO_METADATA

Generate SEO-optimized meta tags for this page:

TITLE TAG:
- Include primary keyword near the beginning
- Keep under 60 characters
- Format: [Page Name] | [Business Name]
- Example: "Fresh Baked Cakes | Sweet Delights Bakery"

META DESCRIPTION:
- Compelling summary that encourages clicks
- Include primary and secondary keywords naturally
- Keep 150-160 characters
- Include call-to-action
- Example: "Discover artisan cakes baked fresh daily at Sweet Delights Bakery in Portland. 
  Custom designs available. Order online today!"

KEYWORDS:
- Extract 5-10 relevant keywords from page content
- Include long-tail variations
- Example: "bakery Portland, custom cakes, artisan bakery, fresh pastries, wedding cakes"
```

**Implementation:**
```html
<!-- Auto-generated by FastShop AI -->
<head>
  <title>Fresh Baked Cakes | Sweet Delights Bakery</title>
  <meta name="description" content="Discover artisan cakes baked fresh daily at Sweet Delights Bakery in Portland. Custom designs available. Order online today!">
  <meta name="keywords" content="bakery Portland, custom cakes, artisan bakery, fresh pastries, wedding cakes">
  
  <!-- Open Graph for Social Sharing -->
  <meta property="og:title" content="Fresh Baked Cakes | Sweet Delights Bakery">
  <meta property="og:description" content="Discover artisan cakes baked fresh daily...">
  <meta property="og:image" content="https://cdn.example.com/og-image.jpg">
  <meta property="og:url" content="https://sweetdelights.com/cakes">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fresh Baked Cakes | Sweet Delights Bakery">
  <meta name="twitter:description" content="Discover artisan cakes...">
  <meta name="twitter:image" content="https://cdn.example.com/twitter-image.jpg">
</head>
```

#### 2. **Schema Markup / Structured Data**

**Auto-Generated for Different Business Types:**

**For Product-Based Businesses:**
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Sweet Delights Bakery",
  "image": "https://sweetdelights.com/logo.png",
  "@id": "https://sweetdelights.com",
  "url": "https://sweetdelights.com",
  "telephone": "(555) 123-4567",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Bakery Lane",
    "addressLocality": "Portland",
    "addressRegion": "OR",
    "postalCode": "97201",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 45.5152,
    "longitude": -122.6784
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "06:00",
    "closes": "18:00"
  },
  "priceRange": "$$"
}
```

**For Individual Products:**
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Chocolate Cake",
  "image": "https://sweetdelights.com/products/chocolate-cake.jpg",
  "description": "Rich chocolate layer cake with buttercream frosting",
  "sku": "CAKE-CHOC-001",
  "offers": {
    "@type": "Offer",
    "url": "https://sweetdelights.com/products/chocolate-cake",
    "priceCurrency": "USD",
    "price": "25.99",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Sweet Delights Bakery"
    }
  }
}
```

**For Service Businesses:**
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Glamour Hair Studio",
  "image": "https://glamourhair.com/logo.png",
  "priceRange": "$$$",
  "telephone": "(555) 987-6543",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "456 Style Ave",
    "addressLocality": "Los Angeles",
    "addressRegion": "CA",
    "postalCode": "90001"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Hair Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Women's Haircut",
          "description": "Precision cut with style consultation"
        },
        "price": "45.00",
        "priceCurrency": "USD"
      }
    ]
  }
}
```

**For Reviews/Testimonials (Future - with real reviews):**
```json
{
  "@context": "https://schema.org",
  "@type": "Review",
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": "5",
    "bestRating": "5"
  },
  "author": {
    "@type": "Person",
    "name": "Jane Smith"
  },
  "reviewBody": "Amazing chocolate cake! Best bakery in Portland."
}
```

**AI System Prompt for Schema Generation:**
```
TASK: Generate appropriate Schema.org structured data

INPUTS:
- businessType: {{merchant.business_type}}
- businessData: {{merchant}} (name, address, phone, hours)
- pageType: {{pageType}} (homepage, product, service, contact)
- content: {{pageContent}} (products, services on this page)

OUTPUT: JSON-LD structured data matching:
- LocalBusiness schema for homepage
- Product schema for each product
- Service schema for each service
- Organization schema for about page
- BreadcrumbList for navigation
- FAQPage schema if FAQ section exists

REQUIREMENTS:
- Use real data from merchant, never generic placeholders
- Include all available fields
- Validate against Schema.org specifications
- For NEW merchants: omit aggregateRating (no reviews yet)
```

#### 3. **Mobile-First Responsive Design**

**Built-in from Day One:**
- All GrapeJS templates are mobile-responsive
- CSS Grid and Flexbox layouts
- Touch-friendly navigation
- Fast loading on mobile devices
- Viewport meta tag included

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**Performance Targets:**
- Mobile PageSpeed: >90
- Desktop PageSpeed: >95
- Time to Interactive: <3s
- First Contentful Paint: <1.5s

#### 4. **Clean URL Structure**

**SEO-Friendly URLs:**
```
Good:
✅ https://sweetdelights.com/products/chocolate-cake
✅ https://sweetdelights.com/about
✅ https://sweetdelights.com/services/haircuts

Bad:
❌ https://sweetdelights.com/page?id=123
❌ https://sweetdelights.com/prod.php?item=cake&cat=2
```

**AI-Generated Slugs:**
```javascript
// Auto-generate clean slugs from page names
function generateSlug(pageName) {
  return pageName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-')          // Replace spaces with hyphens
    .replace(/-+/g, '-')           // Remove duplicate hyphens
    .trim('-');                    // Remove leading/trailing hyphens
}

// Examples:
"Chocolate Cake" → "chocolate-cake"
"Women's Haircut & Style" → "womens-haircut-style"
"About Our Bakery" → "about-our-bakery"
```

**Canonical URLs:**
```html
<link rel="canonical" href="https://sweetdelights.com/products/chocolate-cake">
```

#### 5. **Optimized Images**

**Automatic Image Optimization:**

**For Uploaded Images:**
- Auto-compress to WebP format
- Generate multiple sizes (thumbnail, medium, large)
- Lazy loading implemented
- Alt text AI-generated

**For DALL-E Generated Images:**
- Already optimized size
- Alt text from generation prompt
- Descriptive filenames

```html
<img 
  src="chocolate-cake-800w.webp" 
  srcset="chocolate-cake-400w.webp 400w,
          chocolate-cake-800w.webp 800w,
          chocolate-cake-1200w.webp 1200w"
  sizes="(max-width: 600px) 400px,
         (max-width: 1200px) 800px,
         1200px"
  alt="Rich chocolate layer cake with buttercream frosting from Sweet Delights Bakery"
  loading="lazy"
  width="800"
  height="600"
>
```

**AI Alt Text Generator:**
```
System Prompt: Generate SEO-optimized alt text for images

INPUTS:
- imageContext: {{what the image shows}}
- pageTopic: {{page subject}}
- businessName: {{merchant.business_name}}
- keywords: {{relevant keywords}}

RULES:
- Be descriptive and specific (not just "image" or "photo")
- Include relevant keywords naturally
- Keep under 125 characters
- Don't start with "Image of" or "Picture of"
- Include business name when relevant

EXAMPLES:
Bad: "cake"
Good: "Chocolate layer cake with buttercream frosting"
Better: "Rich chocolate layer cake with buttercream frosting from Sweet Delights Bakery"
```

#### 6. **Fast Loading Speed**

**Technical Optimizations:**

**HTML/CSS/JS:**
- Minify HTML, CSS, JavaScript
- Inline critical CSS
- Defer non-critical JavaScript
- Remove unused CSS

**Images:**
- WebP format
- Lazy loading
- Responsive images
- CDN delivery

**Fonts:**
- Font display: swap
- Preload critical fonts
- Limit font variations

**Caching:**
```html
<!-- Cache headers for static assets -->
<meta http-equiv="Cache-Control" content="public, max-age=31536000">
```

**Code Splitting:**
- Load only necessary JavaScript per page
- Async load third-party scripts

**Performance Budget:**
```
Page Size: <500KB total
Images: <300KB total
JavaScript: <100KB
CSS: <50KB
Fonts: <50KB
```

#### 7. **Internal Linking Structure**

**AI-Powered Internal Links:**

```
System Prompt: Generate internal linking recommendations

INPUTS:
- currentPage: {{page being generated}}
- allPages: {{list of all site pages}}
- categories: {{inventory categories}}
- relatedProducts: {{similar items}}

TASK: Suggest relevant internal links for this page

RULES:
- Homepage should link to main categories and featured products
- Product pages should link to related products and parent category
- Category pages should link to products within category
- About/Contact should link from footer on every page
- Use descriptive anchor text (not "click here")

EXAMPLES:
Homepage → "Browse our Cakes" (links to /products?category=cakes)
Product → "See more Chocolate Desserts" (links to related category)
Product → "View our full Cake menu" (links to category)
```

**Auto-Generated Navigation:**
```html
<nav>
  <a href="/">Home</a>
  <a href="/products">Products</a>
    <a href="/products?category=cakes">Cakes</a>
    <a href="/products?category=cookies">Cookies</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>

<!-- Breadcrumbs -->
<nav aria-label="Breadcrumb">
  <a href="/">Home</a> > 
  <a href="/products">Products</a> > 
  <a href="/products?category=cakes">Cakes</a> > 
  <span>Chocolate Cake</span>
</nav>
```

#### 8. **XML Sitemap**

**Auto-Generated Sitemap:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://sweetdelights.com/</loc>
    <lastmod>2026-01-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://sweetdelights.com/products</loc>
    <lastmod>2026-01-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://sweetdelights.com/products/chocolate-cake</loc>
    <lastmod>2026-01-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <!-- Auto-generated for all pages and products -->
</urlset>
```

**Robots.txt:**
```
User-agent: *
Allow: /

Sitemap: https://sweetdelights.com/sitemap.xml
```

**Implementation:**
```php
// Auto-generate and update sitemap whenever pages change
class SitemapGenerator
{
    public function generate($merchantId)
    {
        $pages = $this->getPublishedPages($merchantId);
        $products = $this->getActiveProducts($merchantId);
        
        $sitemap = new XMLWriter();
        $sitemap->openMemory();
        $sitemap->startDocument('1.0', 'UTF-8');
        $sitemap->startElement('urlset');
        
        // Add all pages and products
        foreach ($pages as $page) {
            $this->addUrl($sitemap, $page->url, $page->updated_at, 
                         $this->getPriority($page), $this->getChangeFreq($page));
        }
        
        return $sitemap->outputMemory();
    }
}
```

#### 9. **Heading Hierarchy (H1, H2, H3)**

**AI Ensures Proper Structure:**

```
System Prompt: Generate semantic HTML with proper heading hierarchy

RULES:
- ONE H1 per page (main page title)
- H2 for main sections
- H3 for subsections within H2
- Never skip levels (H1 → H3 without H2)
- Include keywords in headings naturally

EXAMPLE STRUCTURE:
<h1>Chocolate Cake - Sweet Delights Bakery</h1>  <!-- Page title -->
  <h2>Description</h2>                           <!-- Section -->
    <h3>Ingredients</h3>                         <!-- Subsection -->
    <h3>Allergen Information</h3>
  <h2>Related Products</h2>                      <!-- Section -->
    <h3>More Chocolate Desserts</h3>
```

**Validation:**
- Check for single H1
- Ensure logical hierarchy
- Flag heading structure issues

#### 10. **Content Quality & Keyword Optimization**

**AI Content Guidelines:**

```
System Prompt: Write SEO-optimized content

INPUTS:
- primaryKeyword: Main keyword for this page
- secondaryKeywords: Related keywords (LSI keywords)
- businessContext: {{merchant data}}
- userIntent: {{what user is looking for}}

CONTENT RULES:
1. Natural Language:
   - Write for humans first, search engines second
   - Use keywords naturally, not stuffed
   - Target keyword density: 1-2% (not forced)

2. Content Length:
   - Homepage: 300-500 words minimum
   - Product pages: 150-300 words
   - Blog posts (future): 1000+ words
   - Service pages: 250-400 words

3. Keyword Placement:
   - Include primary keyword in H1
   - Use in first paragraph
   - Sprinkle throughout naturally
   - Include in meta description

4. Readability:
   - Short paragraphs (2-4 sentences)
   - Bullet points for lists
   - Subheadings every 200-300 words
   - Clear, simple language

5. Unique Content:
   - Never duplicate content across pages
   - Each product/service gets unique description
   - Avoid thin content (<100 words)

EXAMPLE (Product Description):

PRIMARY KEYWORD: "artisan chocolate cake Portland"
SECONDARY: "handmade cake", "custom cake design", "birthday cake"

OUTPUT:
"Our artisan chocolate cake is handmade daily using premium Belgian chocolate 
and organic ingredients. This rich, multi-layer dessert features smooth 
buttercream frosting and is perfect for birthdays, celebrations, or any 
special occasion. Custom cake designs available - let our bakers create 
something unique for you. Order online for pickup at our Portland bakery or 
delivery throughout the city."

ANALYSIS:
✓ Primary keyword in first sentence
✓ Secondary keywords integrated naturally
✓ Location mentioned (Portland)
✓ Call-to-action included
✓ Benefits highlighted
✓ 76 words (good length)
✓ Readable, natural flow
```

### 14.3 Additional SEO Features

#### Local SEO Optimization

**For Businesses with Physical Location:**

```json
{
  "@type": "LocalBusiness",
  "name": "Sweet Delights Bakery",
  "address": {
    "streetAddress": "123 Bakery Lane",
    "addressLocality": "Portland",
    "addressRegion": "OR",
    "postalCode": "97201"
  },
  "geo": {
    "latitude": "45.5152",
    "longitude": "-122.6784"
  },
  "openingHours": "Mo-Sa 06:00-18:00"
}
```

**Google Business Profile Integration (Future):**
- Sync business info
- Update hours automatically
- Manage reviews

#### Security (SEO Factor)

**HTTPS Required:**
- SSL certificate for all sites
- Force HTTPS redirects
- Secure external links

```html
<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">
```

#### Accessibility (SEO Factor)

**WCAG Compliance:**
- Alt text on all images
- Proper ARIA labels
- Keyboard navigation
- Color contrast ratios
- Screen reader friendly

```html
<nav aria-label="Main navigation">
<button aria-label="Open menu">☰</button>
<img alt="Sweet Delights Bakery logo" src="logo.png">
```

### 14.4 SEO Dashboard for Merchants

**Post-Launch SEO Tools:**

```
┌─────────────────────────────────────────┐
│  SEO Health Dashboard                    │
├─────────────────────────────────────────┤
│  Overall SEO Score: 87/100              │
│  ✅ Meta tags: Optimized                │
│  ✅ Mobile-friendly: Yes                │
│  ✅ Page speed: 92/100                  │
│  ⚠️  Images: 2 missing alt text         │
│  ✅ Schema markup: Active               │
│  ✅ Sitemap: Submitted                  │
│                                         │
│  Recommended Actions:                   │
│  1. Add alt text to 2 images           │
│  2. Submit site to Google Search Console│
│  3. Create Google Business Profile      │
└─────────────────────────────────────────┘
```

**SEO Checklist:**
- [ ] Meta tags added to all pages
- [ ] Schema markup implemented
- [ ] Sitemap submitted to Google
- [ ] Google Analytics connected
- [ ] Google Search Console connected
- [ ] Alt text on all images
- [ ] Mobile-responsive verified
- [ ] Page speed >90
- [ ] Internal linking optimized
- [ ] Social sharing tags added

### 14.5 Implementation Priority

**Phase 1: Core SEO (With Initial Launch)**
- ✅ Meta tags (title, description)
- ✅ Clean URL structure
- ✅ Mobile-responsive design
- ✅ Basic schema markup
- ✅ Alt text generation

**Phase 2: Advanced SEO (Post-Beta)**
- 🔲 Comprehensive schema markup
- 🔲 XML sitemap auto-generation
- 🔲 Performance optimization
- 🔲 Internal linking suggestions
- 🔲 SEO dashboard

**Phase 3: SEO Tools (Future)**
- 🔲 Keyword research tool
- 🔲 Content optimization suggestions
- 🔲 Backlink monitoring
- 🔲 Competitor analysis
- 🔲 Local SEO management

---

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| **Brand Vault** | Collection of brand assets, colors, styles, and preferences |
| **Block** | Reusable page section component in GrapeJS |
| **SSE** | Server-Sent Events for real-time streaming |
| **Sitemap** | XML file listing all pages on a website |
| **Design Tokens** | Reusable design values (colors, fonts, spacing) |
| **CDN** | Content Delivery Network for fast asset delivery |

---

## Appendix B: Error Codes

| Code | Description | Resolution |
|------|-------------|------------|
| `AI_001` | AI service unavailable | Retry with exponential backoff |
| `AI_002` | Rate limit exceeded | Wait and retry |
| `AI_003` | Content policy violation | Modify prompt and retry |
| `SCRAPE_001` | URL not accessible | Verify URL is public |
| `SCRAPE_002` | Blocked by robots.txt | Cannot scrape this site |
| `SCRAPE_003` | Timeout | Site too slow, try again |
| `IMG_001` | Image generation failed | Modify prompt and retry |
| `IMG_002` | Invalid image size | Use supported dimensions |

---

*End of Implementation Specification Document*
