import type { OnboardAnswers, Industry, BusinessSize, ThreeWay } from "./onboard-types";
import type { ModuleRecommendation } from "./onboard-types";

/**
 * Static demo presets - each scenario has pre-defined module recommendations.
 * No calculation - for demo/presentation only.
 *
 * SCENARIO REASONING RUBRIC (when to mark Essential vs Recommended):
 *
 * ESSENTIAL (score 50+):
 * - Direct pain-point match: User explicitly selected this as a challenge (e.g. pain point "inventory" → inventory module)
 * - Prerequisite for another essential: If module B requires module A and B is essential, A is essential (e.g. agreements requires crm)
 * - Core to daily operations: Without it the business cannot run (e.g. employees when hasEmployees=true for scheduling)
 * - Primary revenue channel: The main way the business makes money (e.g. fastshop for e-commerce-only)
 *
 * RECOMMENDED (score 25-49):
 * - Supports a selected goal: User chose a goal that this module helps achieve (e.g. goal "efficiency" → analytics)
 * - Enhancement or growth lever: Improves operations but business could run short-term without it
 * - Secondary industry use case: Useful for this industry but not the primary pain point
 *
 * MODULE PREREQUISITES (must include prerequisite when dependent module is essential):
 * - fastshop → inventory (need products before selling online)
 * - invoices, agreements, appointments, estimates → crm (need customers before billing/contracts/booking)
 * - marketing, rewards → crm (need customers before campaigns/loyalty)
 */
export type ScenarioPreset = {
  name: string;
  businessName: string;
  description: string;
  answers: OnboardAnswers;
  recommendations: ModuleRecommendation[];
  /** Detailed reasoning for each module recommendation - shown on preview page */
  reasoning: {
    context: string;
    modules: Array<{ moduleId: string; rationale: string }>;
  };
};

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  // RETAIL STORE (Corner Mart)
  // Context: Small retail, physical store, has employees, sells products. Pain: inventory tracking, analytics. Goals: sales, efficiency.
  //   inventory: ESSENTIAL - Direct pain-point match. Physical retail cannot operate without accurate stock; user said "inventory" is a challenge.
  //   crm: ESSENTIAL - Prerequisite for invoices. Retail needs customer history for personalized service; required before any invoicing module.
  //   employees: ESSENTIAL - Core ops. hasEmployees=true; scheduling shifts and managing team is non-optional for a staffed store.
  //   fastshop: ESSENTIAL - Goal "sales" + expansion path. Physical store may add online; fastshop directly supports revenue growth.
  //   invoices: RECOMMENDED - Not a pain point but useful for B2B/wholesale. Secondary use case; many retailers sell to other businesses.
  //   analytics: RECOMMENDED - Pain point match but secondary. User wants analytics; ops modules (inventory, employees) take priority for daily function.
  {
    name: "Retail Store",
    businessName: "Corner Mart",
    description: "Retail • Small • Sells products, physical store, has employees • Challenges: Inventory, Analytics • Goals: Sales, Efficiency",
    answers: {
      businessName: "Corner Mart",
      industry: "retail" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: true,
      offersServices: false,
      hasPhysicalStore: true,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["inventory", "analytics"],
      goals: ["sales", "efficiency"],
    },
    recommendations: [
      { moduleId: "inventory", score: 70, relevance: "essential", reason: "Track stock and avoid stockouts." },
      { moduleId: "crm", score: 55, relevance: "essential", reason: "Manage customer relationships." },
      { moduleId: "employees", score: 60, relevance: "essential", reason: "Schedule shifts and manage your team." },
      { moduleId: "fastshop", score: 50, relevance: "essential", reason: "Sell in-store and online." },
      { moduleId: "invoices", score: 45, relevance: "recommended", reason: "Send invoices and get paid." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Understand sales and performance." },
    ],
    reasoning: {
      context: "Small retail, physical store, has employees, sells products. Pain: inventory tracking, analytics. Goals: sales, efficiency.",
      modules: [
        { moduleId: "inventory", rationale: "ESSENTIAL - Direct pain-point match. Physical retail cannot operate without accurate stock; user said inventory is a challenge." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for invoices. Retail needs customer history for personalized service; required before any invoicing module." },
        { moduleId: "employees", rationale: "ESSENTIAL - Core ops. hasEmployees=true; scheduling shifts and managing team is non-optional for a staffed store." },
        { moduleId: "fastshop", rationale: "ESSENTIAL - Goal sales + expansion path. Physical store may add online; fastshop directly supports revenue growth." },
        { moduleId: "invoices", rationale: "RECOMMENDED - Not a pain point but useful for B2B/wholesale. Secondary use case; many retailers sell to other businesses." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Pain point match but secondary. User wants analytics; ops modules (inventory, employees) take priority for daily function." },
      ],
    },
  },
  // RESTAURANT (Sunrise Cafe & Bakery)
  // Context: Small restaurant, products+services, physical store, employees. Pain: inventory, employees, orders. Goals: sales, team.
  //   inventory: ESSENTIAL - Direct pain-point match. Ingredients, supplies, menu items; food business cannot run without stock visibility.
  //   crm: ESSENTIAL - Prerequisite for invoices. Know regulars and preferences; catering/B2B requires customer records before invoicing.
  //   employees: ESSENTIAL - Direct pain-point match + hasEmployees. User struggles with employees; staffed restaurant needs shift management.
  //   invoices: ESSENTIAL - Pain "orders" implies fulfillment and billing. Catering, B2B, and large orders require invoicing.
  //   analytics: RECOMMENDED - Supports goal "sales" (trends, peak hours) but not a direct pain. Helps optimize, not blocking daily ops.
  {
    name: "Restaurant",
    businessName: "Sunrise Cafe & Bakery",
    description: "Restaurant • Small • Products + services, physical store, employees • Challenges: Inventory, Employees, Orders • Goals: Sales, Team",
    answers: {
      businessName: "Sunrise Cafe & Bakery",
      industry: "restaurant" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: true,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["inventory", "employees", "orders"],
      goals: ["sales", "team"],
    },
    recommendations: [
      { moduleId: "inventory", score: 70, relevance: "essential", reason: "Track ingredients and menu items." },
      { moduleId: "crm", score: 55, relevance: "essential", reason: "Know your regulars and preferences." },
      { moduleId: "employees", score: 65, relevance: "essential", reason: "Manage shifts and staff." },
      { moduleId: "invoices", score: 50, relevance: "essential", reason: "Bill B2B and catering orders." },
      { moduleId: "analytics", score: 45, relevance: "recommended", reason: "Track sales trends." },
    ],
    reasoning: {
      context: "Small restaurant, products+services, physical store, employees. Pain: inventory, employees, orders. Goals: sales, team.",
      modules: [
        { moduleId: "inventory", rationale: "ESSENTIAL - Direct pain-point match. Ingredients, supplies, menu items; food business cannot run without stock visibility." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for invoices. Know regulars and preferences; catering/B2B requires customer records before invoicing." },
        { moduleId: "employees", rationale: "ESSENTIAL - Direct pain-point match + hasEmployees. User struggles with employees; staffed restaurant needs shift management." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Pain orders implies fulfillment and billing. Catering, B2B, and large orders require invoicing." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal sales (trends, peak hours) but not a direct pain. Helps optimize, not blocking daily ops." },
      ],
    },
  },
  // SALON (Glow Studio)
  // Context: Small salon, services only, physical store, employees. Pain: crm, loyalty, appointments. Goals: customers, loyalty.
  //   crm: ESSENTIAL - Direct pain-point match. Salons live on client history (preferences, allergies, past services). Prerequisite for appointments and rewards.
  //   appointments: ESSENTIAL - Direct pain-point match. Core to salon model; services are booked in advance. Without booking, no revenue.
  //   employees: ESSENTIAL - Core ops. hasEmployees=true; stylists need schedules, commissions, and shift coverage.
  //   rewards: ESSENTIAL - Direct pain-point match. User said "loyalty" is a challenge; rewards module directly addresses repeat visits.
  //   marketing: RECOMMENDED - Supports goal "customers". Promotion helps acquisition but not a stated pain point.
  //   analytics: RECOMMENDED - Supports goal "loyalty". Retention and revenue metrics help optimize; secondary to direct pain fixes.
  {
    name: "Salon",
    businessName: "Glow Studio",
    description: "Salon • Small • Services only, physical store, employees • Challenges: CRM, Loyalty, Appointments • Goals: Customers, Loyalty",
    answers: {
      businessName: "Glow Studio",
      industry: "salon" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["crm", "loyalty", "appointments"],
      goals: ["customers", "loyalty"],
    },
    recommendations: [
      { moduleId: "crm", score: 75, relevance: "essential", reason: "Appointments and client history." },
      { moduleId: "appointments", score: 70, relevance: "essential", reason: "Self-booking for services." },
      { moduleId: "employees", score: 65, relevance: "essential", reason: "Stylist schedules and commissions." },
      { moduleId: "rewards", score: 55, relevance: "essential", reason: "Loyalty rewards for repeat visits." },
      { moduleId: "marketing", score: 45, relevance: "recommended", reason: "Promote services and offers." },
      { moduleId: "analytics", score: 35, relevance: "recommended", reason: "Track retention and revenue." },
    ],
    reasoning: {
      context: "Small salon, services only, physical store, employees. Pain: crm, loyalty, appointments. Goals: customers, loyalty.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain-point match. Salons live on client history (preferences, allergies, past services). Prerequisite for appointments and rewards." },
        { moduleId: "appointments", rationale: "ESSENTIAL - Direct pain-point match. Core to salon model; services are booked in advance. Without booking, no revenue." },
        { moduleId: "employees", rationale: "ESSENTIAL - Core ops. hasEmployees=true; stylists need schedules, commissions, and shift coverage." },
        { moduleId: "rewards", rationale: "ESSENTIAL - Direct pain-point match. User said loyalty is a challenge; rewards module directly addresses repeat visits." },
        { moduleId: "marketing", rationale: "RECOMMENDED - Supports goal customers. Promotion helps acquisition but not a stated pain point." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal loyalty. Retention and revenue metrics help optimize; secondary to direct pain fixes." },
      ],
    },
  },
  // E-COMMERCE (TechHub Online)
  // Context: Medium e-commerce, products only, sells online, has employees. Pain: inventory, online, marketing. Goals: online-store, sales, data.
  //   inventory: ESSENTIAL - Direct pain-point match. Online sellers must prevent overselling; real-time sync across channels is foundational.
  //   fastshop: ESSENTIAL - Primary revenue channel + pain "online". The storefront is the business; no fastshop = no sales.
  //   crm: ESSENTIAL - Prerequisite for marketing. Campaigns need segments; customer data is required before running promotions.
  //   marketing: ESSENTIAL - Direct pain-point match. User struggles with campaigns; email/SMS is core to e-commerce growth.
  //   analytics: ESSENTIAL - Pain point + goal "data". Traffic, conversion, ROI—critical for data-driven e-commerce.
  //   rewards: RECOMMENDED - Supports goal "sales" (repeat buyers) but not a stated pain. Enhancement for growth.
  {
    name: "E-commerce",
    businessName: "TechHub Online",
    description: "E-commerce • Medium • Products, sells online, employees • Challenges: Inventory, Online, Marketing • Goals: Online Store, Sales, Data",
    answers: {
      businessName: "TechHub Online",
      industry: "ecommerce" as Industry,
      businessSize: "medium" as BusinessSize,
      sellsProducts: true,
      offersServices: false,
      hasPhysicalStore: false,
      sellsOnline: "yes" as ThreeWay,
      hasEmployees: true,
      painPoints: ["inventory", "online", "marketing"],
      goals: ["online-store", "sales", "data"],
    },
    recommendations: [
      { moduleId: "inventory", score: 75, relevance: "essential", reason: "Sync stock across channels." },
      { moduleId: "fastshop", score: 80, relevance: "essential", reason: "Your online storefront." },
      { moduleId: "crm", score: 50, relevance: "essential", reason: "Customer data and segments." },
      { moduleId: "marketing", score: 55, relevance: "essential", reason: "Email and promo campaigns." },
      { moduleId: "rewards", score: 45, relevance: "recommended", reason: "Repeat buyer incentives." },
      { moduleId: "analytics", score: 55, relevance: "essential", reason: "Traffic and conversion data." },
    ],
    reasoning: {
      context: "Medium e-commerce, products only, sells online, has employees. Pain: inventory, online, marketing. Goals: online-store, sales, data.",
      modules: [
        { moduleId: "inventory", rationale: "ESSENTIAL - Direct pain-point match. Online sellers must prevent overselling; real-time sync across channels is foundational." },
        { moduleId: "fastshop", rationale: "ESSENTIAL - Primary revenue channel + pain online. The storefront is the business; no fastshop = no sales." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for marketing. Campaigns need segments; customer data is required before running promotions." },
        { moduleId: "marketing", rationale: "ESSENTIAL - Direct pain-point match. User struggles with campaigns; email/SMS is core to e-commerce growth." },
        { moduleId: "analytics", rationale: "ESSENTIAL - Pain point + goal data. Traffic, conversion, ROI—critical for data-driven e-commerce." },
        { moduleId: "rewards", rationale: "RECOMMENDED - Supports goal sales (repeat buyers) but not a stated pain. Enhancement for growth." },
      ],
    },
  },
  // SOLO PROFESSIONAL (Alex Consulting)
  // Context: Solo consultant, services only, no store, no employees. Pain: crm, payments. Goals: customers, efficiency.
  //   crm: ESSENTIAL - Direct pain-point match. Solo pros live on leads and clients. Prerequisite for invoices, agreements, estimates.
  //   invoices: ESSENTIAL - Direct pain "payments". Getting paid on time is a top challenge; invoicing is the primary fix.
  //   agreements: ESSENTIAL - Industry norm. Professional services require contracts and e-signatures for scope and liability.
  //   estimates: ESSENTIAL - Project-based work. Consultants quote before engaging; estimates are standard practice.
  //   analytics: RECOMMENDED - Supports goal "efficiency". Revenue and project insights help optimize; not blocking daily work.
  //   marketing: RECOMMENDED - Supports goal "customers". Outreach helps acquisition. Employees excluded—solo has no staff.
  {
    name: "Solo Professional",
    businessName: "Alex Consulting",
    description: "Professional Services • Solo • Services only, no store, no employees • Challenges: CRM, Payments • Goals: Customers, Efficiency",
    answers: {
      businessName: "Alex Consulting",
      industry: "professional" as Industry,
      businessSize: "solo" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: false,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: false,
      painPoints: ["crm", "payments"],
      goals: ["customers", "efficiency"],
    },
    recommendations: [
      { moduleId: "crm", score: 75, relevance: "essential", reason: "Leads and client management." },
      { moduleId: "invoices", score: 70, relevance: "essential", reason: "Send invoices and track payments." },
      { moduleId: "agreements", score: 65, relevance: "essential", reason: "Digital contracts and e-signatures." },
      { moduleId: "estimates", score: 60, relevance: "essential", reason: "Professional project quotes." },
      { moduleId: "analytics", score: 45, relevance: "recommended", reason: "Revenue and project insights." },
      { moduleId: "marketing", score: 40, relevance: "recommended", reason: "Simple outreach campaigns." },
    ],
    reasoning: {
      context: "Solo consultant, services only, no store, no employees. Pain: crm, payments. Goals: customers, efficiency.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain-point match. Solo pros live on leads and clients. Prerequisite for invoices, agreements, estimates." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Direct pain payments. Getting paid on time is a top challenge; invoicing is the primary fix." },
        { moduleId: "agreements", rationale: "ESSENTIAL - Industry norm. Professional services require contracts and e-signatures for scope and liability." },
        { moduleId: "estimates", rationale: "ESSENTIAL - Project-based work. Consultants quote before engaging; estimates are standard practice." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal efficiency. Revenue and project insights help optimize; not blocking daily work." },
        { moduleId: "marketing", rationale: "RECOMMENDED - Supports goal customers. Outreach helps acquisition. Employees excluded—solo has no staff." },
      ],
    },
  },
  // CONTRACTS & AGREEMENTS FOCUS (Legal Services Co)
  // Context: Solo professional, services only. Pain: agreements only. Goals: efficiency.
  //   agreements: ESSENTIAL - Direct pain-point match. User's primary challenge is contract/agreement management; core to legal services.
  //   crm: ESSENTIAL - Prerequisite for agreements. Must have clients before sending agreements; no crm = no agreements flow.
  //   invoices: ESSENTIAL - Core ops. Solo professional must get paid; invoicing is non-optional regardless of pain points.
  //   analytics: RECOMMENDED - Supports goal "efficiency". Track agreement completions and revenue; improvement lever, not blocker.
  {
    name: "Contracts & Agreements Focus",
    businessName: "Legal Services Co",
    description: "Professional • Solo • Services only • Challenges: Contracts & Agreements only • Goals: Efficiency",
    answers: {
      businessName: "Legal Services Co",
      industry: "professional" as Industry,
      businessSize: "solo" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: false,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: false,
      painPoints: ["agreements"],
      goals: ["efficiency"],
    },
    recommendations: [
      { moduleId: "agreements", score: 75, relevance: "essential", reason: "Digital contracts and e-signatures for client agreements." },
      { moduleId: "crm", score: 55, relevance: "essential", reason: "Prerequisite: manage clients before sending agreements." },
      { moduleId: "invoices", score: 50, relevance: "essential", reason: "Get paid for your services." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Track agreement completions and revenue." },
    ],
    reasoning: {
      context: "Solo professional, services only. Pain: agreements only. Goals: efficiency.",
      modules: [
        { moduleId: "agreements", rationale: "ESSENTIAL - Direct pain-point match. User's primary challenge is contract/agreement management; core to legal services." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for agreements. Must have clients before sending agreements; no crm = no agreements flow." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Core ops. Solo professional must get paid; invoicing is non-optional regardless of pain points." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal efficiency. Track agreement completions and revenue; improvement lever, not blocker." },
      ],
    },
  },
  // HEALTH & FITNESS STUDIO (Peak Performance Gym)
  // Context: Medium gym, services+products, physical store, employees. Pain: appointments, crm, loyalty. Goals: customers, data.
  //   appointments: ESSENTIAL - Direct pain-point match. Classes and personal training are booked; scheduling is core to gym ops.
  //   crm: ESSENTIAL - Direct pain-point match. Member profiles, fitness history, and preferences drive retention.
  //   employees: ESSENTIAL - Core ops. hasEmployees=true; trainers need schedules, commissions, and coverage.
  //   rewards: ESSENTIAL - Direct pain "loyalty". Membership tiers, points, and perks drive retention.
  //   inventory: ESSENTIAL - sellsProducts=true. Supplements and gear are sold; requires stock tracking.
  //   analytics: ESSENTIAL - Goal "data". Attendance, retention, and revenue metrics are critical for gym optimization.
  {
    name: "Health & Fitness Studio",
    businessName: "Peak Performance Gym",
    description: "Health • Medium • Services + products, physical store, employees • Challenges: Appointments, CRM, Loyalty • Goals: Customers, Data",
    answers: {
      businessName: "Peak Performance Gym",
      industry: "health" as Industry,
      businessSize: "medium" as BusinessSize,
      sellsProducts: true,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "planning" as ThreeWay,
      hasEmployees: true,
      painPoints: ["appointments", "crm", "loyalty"],
      goals: ["customers", "data"],
    },
    recommendations: [
      { moduleId: "appointments", score: 75, relevance: "essential", reason: "Class bookings and personal training sessions." },
      { moduleId: "crm", score: 70, relevance: "essential", reason: "Member profiles and fitness history." },
      { moduleId: "employees", score: 65, relevance: "essential", reason: "Trainer schedules and commissions." },
      { moduleId: "rewards", score: 55, relevance: "essential", reason: "Membership tiers and loyalty points." },
      { moduleId: "inventory", score: 55, relevance: "essential", reason: "Supplement and gear sales (sellsProducts=true)." },
      { moduleId: "analytics", score: 50, relevance: "essential", reason: "Attendance and retention metrics (goal: data)." },
    ],
    reasoning: {
      context: "Medium gym, services+products, physical store, employees. Pain: appointments, crm, loyalty. Goals: customers, data.",
      modules: [
        { moduleId: "appointments", rationale: "ESSENTIAL - Direct pain-point match. Classes and personal training are booked; scheduling is core to gym ops." },
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain-point match. Member profiles, fitness history, and preferences drive retention." },
        { moduleId: "employees", rationale: "ESSENTIAL - Core ops. hasEmployees=true; trainers need schedules, commissions, and coverage." },
        { moduleId: "rewards", rationale: "ESSENTIAL - Direct pain loyalty. Membership tiers, points, and perks drive retention." },
        { moduleId: "inventory", rationale: "ESSENTIAL - sellsProducts=true. Supplements and gear are sold; requires stock tracking." },
        { moduleId: "analytics", rationale: "ESSENTIAL - Goal data. Attendance, retention, and revenue metrics are critical for gym optimization." },
      ],
    },
  },
  // HOSPITALITY / B&B (Maple Lane Inn)
  // Context: Small inn, services only, physical store, sells online. Pain: crm, payments, loyalty. Goals: customers, loyalty.
  //   crm: ESSENTIAL - Direct pain-point match. Guest preferences, history, and special requests are core to hospitality.
  //   invoices: ESSENTIAL - Direct pain "payments". Room billing, deposits, and incidentals require invoicing.
  //   rewards: ESSENTIAL - Direct pain "loyalty". Repeat guests are valuable; rewards program addresses retention.
  //   employees: ESSENTIAL - Core ops. hasEmployees=true; staff scheduling for housekeeping, front desk, etc.
  //   marketing: RECOMMENDED - Supports goal "customers". Seasonal promotions and reach help fill rooms.
  //   analytics: RECOMMENDED - Occupancy and revenue trends; supports optimization, not daily blocking.
  {
    name: "Hospitality / B&B",
    businessName: "Maple Lane Inn",
    description: "Hospitality • Small • Services, physical store, employees • Challenges: CRM, Payments, Loyalty • Goals: Customers, Loyalty",
    answers: {
      businessName: "Maple Lane Inn",
      industry: "hospitality" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "yes" as ThreeWay,
      hasEmployees: true,
      painPoints: ["crm", "payments", "loyalty"],
      goals: ["customers", "loyalty"],
    },
    recommendations: [
      { moduleId: "crm", score: 75, relevance: "essential", reason: "Guest preferences and booking history." },
      { moduleId: "invoices", score: 70, relevance: "essential", reason: "Room billing and deposits." },
      { moduleId: "rewards", score: 65, relevance: "essential", reason: "Repeat guest rewards program." },
      { moduleId: "employees", score: 55, relevance: "essential", reason: "Staff scheduling." },
      { moduleId: "marketing", score: 45, relevance: "recommended", reason: "Seasonal promotions." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Occupancy and revenue trends." },
    ],
    reasoning: {
      context: "Small inn, services only, physical store, sells online. Pain: crm, payments, loyalty. Goals: customers, loyalty.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain-point match. Guest preferences, history, and special requests are core to hospitality." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Direct pain payments. Room billing, deposits, and incidentals require invoicing." },
        { moduleId: "rewards", rationale: "ESSENTIAL - Direct pain loyalty. Repeat guests are valuable; rewards program addresses retention." },
        { moduleId: "employees", rationale: "ESSENTIAL - Core ops. hasEmployees=true; staff scheduling for housekeeping, front desk, etc." },
        { moduleId: "marketing", rationale: "RECOMMENDED - Supports goal customers. Seasonal promotions and reach help fill rooms." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Occupancy and revenue trends; supports optimization, not daily blocking." },
      ],
    },
  },
  // CONTRACTOR / TRADES (Smith & Sons Construction)
  // Context: Small construction, products+services, no store, has employees. Pain: payments, orders. Goals: efficiency, sales.
  //   invoices: ESSENTIAL - Direct pain "payments". Project billing, progress payments, and final invoicing are core.
  //   estimates: ESSENTIAL - Industry standard. Job quotes and scope documentation before starting work.
  //   crm: ESSENTIAL - Prerequisite for invoices. Client and project tracking; cannot bill without customer records.
  //   inventory: ESSENTIAL - Pain "orders" + sellsProducts. Materials, equipment, and supplies must be tracked.
  //   employees: ESSENTIAL - Core ops. hasEmployees=true; crew scheduling and time tracking are non-optional.
  //   analytics: RECOMMENDED - Supports goal "efficiency". Project profitability helps optimize; not blocking daily work.
  {
    name: "Contractor / Trades",
    businessName: "Smith & Sons Construction",
    description: "Professional • Small • Products + services, no store, employees • Challenges: Payments, Orders • Goals: Efficiency, Sales",
    answers: {
      businessName: "Smith & Sons Construction",
      industry: "professional" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: true,
      offersServices: true,
      hasPhysicalStore: false,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["payments", "orders"],
      goals: ["efficiency", "sales"],
    },
    recommendations: [
      { moduleId: "invoices", score: 75, relevance: "essential", reason: "Project invoicing and progress billing." },
      { moduleId: "estimates", score: 70, relevance: "essential", reason: "Job quotes and scope documentation." },
      { moduleId: "crm", score: 60, relevance: "essential", reason: "Client and project tracking." },
      { moduleId: "inventory", score: 55, relevance: "essential", reason: "Materials and equipment tracking." },
      { moduleId: "employees", score: 60, relevance: "essential", reason: "Crew scheduling and time tracking." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Project profitability." },
    ],
    reasoning: {
      context: "Small construction, products+services, no store, has employees. Pain: payments, orders. Goals: efficiency, sales.",
      modules: [
        { moduleId: "invoices", rationale: "ESSENTIAL - Direct pain payments. Project billing, progress payments, and final invoicing are core." },
        { moduleId: "estimates", rationale: "ESSENTIAL - Industry standard. Job quotes and scope documentation before starting work." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for invoices. Client and project tracking; cannot bill without customer records." },
        { moduleId: "inventory", rationale: "ESSENTIAL - Pain orders + sellsProducts. Materials, equipment, and supplies must be tracked." },
        { moduleId: "employees", rationale: "ESSENTIAL - Core ops. hasEmployees=true; crew scheduling and time tracking are non-optional." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal efficiency. Project profitability helps optimize; not blocking daily work." },
      ],
    },
  },
  // MARKETING-FIRST BRAND (Urban Essentials)
  // Context: Small e-commerce, solo, sells online. Pain: marketing, online, analytics. Goals: online-store, sales, data.
  //   marketing: ESSENTIAL - Direct pain-point match. User's top challenge is campaigns; email/SMS/promo are core.
  //   fastshop: ESSENTIAL - Direct pain "online" + primary channel. Storefront is the revenue engine.
  //   analytics: ESSENTIAL - Direct pain point + goal "data". Conversion, campaign ROI, and traffic are critical.
  //   inventory: ESSENTIAL - Prerequisite for fastshop. Cannot sell online without product catalog and stock.
  //   crm: ESSENTIAL - Prerequisite for marketing. Campaigns require segments and customer data.
  //   rewards: RECOMMENDED - Growth lever for "sales" goal. Repeat buyers help; not a stated pain point.
  {
    name: "Marketing-First Brand",
    businessName: "Urban Essentials",
    description: "E-commerce • Small • Products, sells online, solo • Challenges: Marketing, Online, Analytics • Goals: Online Store, Sales, Data",
    answers: {
      businessName: "Urban Essentials",
      industry: "ecommerce" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: true,
      offersServices: false,
      hasPhysicalStore: false,
      sellsOnline: "yes" as ThreeWay,
      hasEmployees: false,
      painPoints: ["marketing", "online", "analytics"],
      goals: ["online-store", "sales", "data"],
    },
    recommendations: [
      { moduleId: "marketing", score: 75, relevance: "essential", reason: "Email, SMS, and ad campaigns." },
      { moduleId: "fastshop", score: 70, relevance: "essential", reason: "Online storefront." },
      { moduleId: "analytics", score: 65, relevance: "essential", reason: "Conversion and campaign ROI." },
      { moduleId: "inventory", score: 55, relevance: "essential", reason: "Product catalog and stock." },
      { moduleId: "crm", score: 50, relevance: "essential", reason: "Customer segments for campaigns." },
      { moduleId: "rewards", score: 45, relevance: "recommended", reason: "Repeat buyer incentives." },
    ],
    reasoning: {
      context: "Small e-commerce, solo, sells online. Pain: marketing, online, analytics. Goals: online-store, sales, data.",
      modules: [
        { moduleId: "marketing", rationale: "ESSENTIAL - Direct pain-point match. User's top challenge is campaigns; email/SMS/promo are core." },
        { moduleId: "fastshop", rationale: "ESSENTIAL - Direct pain online + primary channel. Storefront is the revenue engine." },
        { moduleId: "analytics", rationale: "ESSENTIAL - Direct pain point + goal data. Conversion, campaign ROI, and traffic are critical." },
        { moduleId: "inventory", rationale: "ESSENTIAL - Prerequisite for fastshop. Cannot sell online without product catalog and stock." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for marketing. Campaigns require segments and customer data." },
        { moduleId: "rewards", rationale: "RECOMMENDED - Growth lever for sales goal. Repeat buyers help; not a stated pain point." },
      ],
    },
  },
  // PHOTOGRAPHER / CREATIVE (Lens & Light Photography)
  // Context: Solo creative, services only. Pain: agreements, payments. Goals: customers.
  //   crm: ESSENTIAL - Prerequisite for agreements and invoices. Client tracking and contact management required first.
  //   invoices: ESSENTIAL - Direct pain "payments". Project billing, deposits, and final payment collection.
  //   agreements: ESSENTIAL - Direct pain-point match. Usage rights, deliverables, and client contracts are standard.
  //   estimates: ESSENTIAL - Project-based work. Quotes for shoots, packages, and deliverables before engagement.
  //   marketing: RECOMMENDED - Supports goal "customers". Portfolio promotion and lead gen; not a pain point.
  //   analytics: RECOMMENDED - Revenue and project profitability; optimization, not blocking.
  {
    name: "Photographer / Creative",
    businessName: "Lens & Light Photography",
    description: "Professional • Solo • Services only • Challenges: Contracts, Payments • Goals: Customers",
    answers: {
      businessName: "Lens & Light Photography",
      industry: "professional" as Industry,
      businessSize: "solo" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: false,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: false,
      painPoints: ["agreements", "payments"],
      goals: ["customers"],
    },
    recommendations: [
      { moduleId: "crm", score: 70, relevance: "essential", reason: "Client tracking and prerequisite for agreements." },
      { moduleId: "invoices", score: 75, relevance: "essential", reason: "Project billing and payment collection." },
      { moduleId: "agreements", score: 70, relevance: "essential", reason: "Client contracts and usage rights." },
      { moduleId: "estimates", score: 65, relevance: "essential", reason: "Project quotes and scope documentation." },
      { moduleId: "marketing", score: 45, relevance: "recommended", reason: "Portfolio promotion and lead generation." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Revenue and project profitability." },
    ],
    reasoning: {
      context: "Solo creative, services only. Pain: agreements, payments. Goals: customers.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for agreements and invoices. Client tracking and contact management required first." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Direct pain payments. Project billing, deposits, and final payment collection." },
        { moduleId: "agreements", rationale: "ESSENTIAL - Direct pain-point match. Usage rights, deliverables, and client contracts are standard." },
        { moduleId: "estimates", rationale: "ESSENTIAL - Project-based work. Quotes for shoots, packages, and deliverables before engagement." },
        { moduleId: "marketing", rationale: "RECOMMENDED - Supports goal customers. Portfolio promotion and lead gen; not a pain point." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Revenue and project profitability; optimization, not blocking." },
      ],
    },
  },
  // REAL ESTATE AGENT (Summit Realty Group)
  // Context: Small agency, services, physical store, sells online. Pain: crm, marketing, agreements. Goals: customers.
  //   crm: ESSENTIAL - Direct pain-point match. Lead pipeline, client management, and deal tracking are core.
  //   marketing: ESSENTIAL - Direct pain-point match. Listings promotion, lead generation, and outreach are critical.
  //   agreements: ESSENTIAL - Direct pain-point match. Offers, purchase agreements, and e-signatures are standard.
  //   invoices: ESSENTIAL - Commissions and fees. Real estate transactions involve billing; core to revenue.
  //   analytics: RECOMMENDED - Pipeline and conversion tracking; supports optimization.
  //   rewards: RECOMMENDED - Referral and repeat client incentives; enhancement.
  {
    name: "Real Estate Agent",
    businessName: "Summit Realty Group",
    description: "Professional • Small • Services only • Challenges: CRM, Marketing, Agreements • Goals: Customers",
    answers: {
      businessName: "Summit Realty Group",
      industry: "professional" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "yes" as ThreeWay,
      hasEmployees: true,
      painPoints: ["crm", "marketing", "agreements"],
      goals: ["customers"],
    },
    recommendations: [
      { moduleId: "crm", score: 80, relevance: "essential", reason: "Lead pipeline and client management." },
      { moduleId: "marketing", score: 75, relevance: "essential", reason: "Listings promotion and lead generation." },
      { moduleId: "agreements", score: 70, relevance: "essential", reason: "Offers, contracts, and e-signatures." },
      { moduleId: "invoices", score: 55, relevance: "essential", reason: "Commission and fee collection." },
      { moduleId: "analytics", score: 45, relevance: "recommended", reason: "Pipeline and conversion tracking." },
      { moduleId: "rewards", score: 40, relevance: "recommended", reason: "Referral and repeat client incentives." },
    ],
    reasoning: {
      context: "Small agency, services, physical store, sells online. Pain: crm, marketing, agreements. Goals: customers.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain-point match. Lead pipeline, client management, and deal tracking are core." },
        { moduleId: "marketing", rationale: "ESSENTIAL - Direct pain-point match. Listings promotion, lead generation, and outreach are critical." },
        { moduleId: "agreements", rationale: "ESSENTIAL - Direct pain-point match. Offers, purchase agreements, and e-signatures are standard." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Commissions and fees. Real estate transactions involve billing; core to revenue." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Pipeline and conversion tracking; supports optimization." },
        { moduleId: "rewards", rationale: "RECOMMENDED - Referral and repeat client incentives; enhancement." },
      ],
    },
  },
  // TUTORING / EDUCATION (Bright Minds Academy)
  // Context: Small academy, services only, physical store, employees. Pain: appointments, crm, payments. Goals: customers.
  //   crm: ESSENTIAL - Direct pain point + prerequisite. Student and parent contacts; required before appointments and invoices.
  //   appointments: ESSENTIAL - Direct pain-point match. Classes and sessions are booked; scheduling is core revenue driver.
  //   invoices: ESSENTIAL - Direct pain "payments". Session billing, tuition, and package collection.
  //   employees: ESSENTIAL - Core ops. hasEmployees=true; instructor scheduling and coverage.
  //   marketing: RECOMMENDED - Supports goal "customers". Student acquisition; not a stated pain.
  //   analytics: RECOMMENDED - Attendance and retention metrics; helps optimize, not blocking.
  {
    name: "Tutoring / Education",
    businessName: "Bright Minds Academy",
    description: "Other • Small • Services only • Challenges: Appointments, CRM, Payments • Goals: Customers",
    answers: {
      businessName: "Bright Minds Academy",
      industry: "other" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["appointments", "crm", "payments"],
      goals: ["customers"],
    },
    recommendations: [
      { moduleId: "crm", score: 75, relevance: "essential", reason: "Student and parent contacts; prerequisite for appointments." },
      { moduleId: "appointments", score: 75, relevance: "essential", reason: "Class and session booking." },
      { moduleId: "invoices", score: 70, relevance: "essential", reason: "Session billing and tuition collection." },
      { moduleId: "employees", score: 55, relevance: "essential", reason: "Instructor scheduling." },
      { moduleId: "marketing", score: 45, relevance: "recommended", reason: "Student acquisition." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Attendance and retention." },
    ],
    reasoning: {
      context: "Small academy, services only, physical store, employees. Pain: appointments, crm, payments. Goals: customers.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain point + prerequisite. Student and parent contacts; required before appointments and invoices." },
        { moduleId: "appointments", rationale: "ESSENTIAL - Direct pain-point match. Classes and sessions are booked; scheduling is core revenue driver." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Direct pain payments. Session billing, tuition, and package collection." },
        { moduleId: "employees", rationale: "ESSENTIAL - Core ops. hasEmployees=true; instructor scheduling and coverage." },
        { moduleId: "marketing", rationale: "RECOMMENDED - Supports goal customers. Student acquisition; not a stated pain." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Attendance and retention metrics; helps optimize, not blocking." },
      ],
    },
  },
  // DENTAL / MEDICAL PRACTICE (Valley Dental Associates)
  // Context: Medium practice, services+products, physical store, employees. Pain: appointments, employees, agreements. Goals: efficiency.
  //   crm: ESSENTIAL - Prerequisite for appointments and agreements. Patient records and history required first.
  //   appointments: ESSENTIAL - Direct pain-point match. Patient scheduling and reminders are core to practice ops.
  //   employees: ESSENTIAL - Direct pain-point match. Staff scheduling, clinical assignments, and coverage.
  //   agreements: ESSENTIAL - Direct pain-point match. Consent forms, treatment agreements, and compliance docs.
  //   inventory: RECOMMENDED - Supplies and equipment; secondary to clinical and scheduling ops.
  //   analytics: RECOMMENDED - Supports goal "efficiency". Operational metrics; optimization lever.
  {
    name: "Dental / Medical Practice",
    businessName: "Valley Dental Associates",
    description: "Health • Medium • Services + products • Challenges: Appointments, Employees, Agreements • Goals: Efficiency",
    answers: {
      businessName: "Valley Dental Associates",
      industry: "health" as Industry,
      businessSize: "medium" as BusinessSize,
      sellsProducts: true,
      offersServices: true,
      hasPhysicalStore: true,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["appointments", "employees", "agreements"],
      goals: ["efficiency"],
    },
    recommendations: [
      { moduleId: "crm", score: 75, relevance: "essential", reason: "Patient records; prerequisite for appointments and agreements." },
      { moduleId: "appointments", score: 80, relevance: "essential", reason: "Patient scheduling and reminders." },
      { moduleId: "employees", score: 70, relevance: "essential", reason: "Staff scheduling and clinical assignments." },
      { moduleId: "agreements", score: 65, relevance: "essential", reason: "Consent forms and treatment agreements." },
      { moduleId: "inventory", score: 45, relevance: "recommended", reason: "Supplies and equipment tracking." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Operational efficiency metrics." },
    ],
    reasoning: {
      context: "Medium practice, services+products, physical store, employees. Pain: appointments, employees, agreements. Goals: efficiency.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for appointments and agreements. Patient records and history required first." },
        { moduleId: "appointments", rationale: "ESSENTIAL - Direct pain-point match. Patient scheduling and reminders are core to practice ops." },
        { moduleId: "employees", rationale: "ESSENTIAL - Direct pain-point match. Staff scheduling, clinical assignments, and coverage." },
        { moduleId: "agreements", rationale: "ESSENTIAL - Direct pain-point match. Consent forms, treatment agreements, and compliance docs." },
        { moduleId: "inventory", rationale: "RECOMMENDED - Supplies and equipment; secondary to clinical and scheduling ops." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal efficiency. Operational metrics; optimization lever." },
      ],
    },
  },
  // FOOD TRUCK / MOBILE (Street Eats Kitchen)
  // Context: Small restaurant, products only, no store, employees. Pain: inventory, orders, employees. Goals: efficiency.
  //   inventory: ESSENTIAL - Direct pain-point match. Mobile operations need tight stock control; limited space, high turnover.
  //   employees: ESSENTIAL - Direct pain-point match. Crew scheduling and shifts are critical for food truck ops.
  //   invoices: ESSENTIAL - Pain "orders" implies fulfillment and billing. Catering and B2B require invoicing.
  //   crm: ESSENTIAL - Prerequisite for invoices. Catering contacts and regulars; required before billing.
  //   analytics: RECOMMENDED - Supports goal "efficiency". Sales and ops metrics; optimization, not blocking.
  {
    name: "Food Truck / Mobile",
    businessName: "Street Eats Kitchen",
    description: "Restaurant • Small • Products + services, no store, employees • Challenges: Inventory, Orders, Employees • Goals: Efficiency",
    answers: {
      businessName: "Street Eats Kitchen",
      industry: "restaurant" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: true,
      offersServices: false,
      hasPhysicalStore: false,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: true,
      painPoints: ["inventory", "orders", "employees"],
      goals: ["efficiency"],
    },
    recommendations: [
      { moduleId: "inventory", score: 75, relevance: "essential", reason: "Mobile stock and ingredient tracking." },
      { moduleId: "employees", score: 70, relevance: "essential", reason: "Crew scheduling and shifts." },
      { moduleId: "invoices", score: 60, relevance: "essential", reason: "Catering orders and B2B billing." },
      { moduleId: "crm", score: 50, relevance: "essential", reason: "Prerequisite for invoices; catering contacts." },
      { moduleId: "analytics", score: 45, relevance: "recommended", reason: "Sales and operational efficiency." },
    ],
    reasoning: {
      context: "Small restaurant, products only, no store, employees. Pain: inventory, orders, employees. Goals: efficiency.",
      modules: [
        { moduleId: "inventory", rationale: "ESSENTIAL - Direct pain-point match. Mobile operations need tight stock control; limited space, high turnover." },
        { moduleId: "employees", rationale: "ESSENTIAL - Direct pain-point match. Crew scheduling and shifts are critical for food truck ops." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Pain orders implies fulfillment and billing. Catering and B2B require invoicing." },
        { moduleId: "crm", rationale: "ESSENTIAL - Prerequisite for invoices. Catering contacts and regulars; required before billing." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Supports goal efficiency. Sales and ops metrics; optimization, not blocking." },
      ],
    },
  },
  // EVENT PLANNER (Momentum Events)
  // Context: Small planner, services only, sells online, employees. Pain: crm, payments, agreements. Goals: customers.
  //   crm: ESSENTIAL - Direct pain-point match. Client and event management; multiple events per client.
  //   invoices: ESSENTIAL - Direct pain "payments". Deposits, milestones, and final billing are standard.
  //   agreements: ESSENTIAL - Direct pain-point match. Venue, vendor, and client contracts are core.
  //   marketing: RECOMMENDED - Supports goal "customers". Client acquisition and reach.
  //   analytics: RECOMMENDED - Event profitability and trends; optimization lever.
  {
    name: "Event Planner",
    businessName: "Momentum Events",
    description: "Professional • Small • Services only • Challenges: CRM, Payments, Agreements • Goals: Customers",
    answers: {
      businessName: "Momentum Events",
      industry: "professional" as Industry,
      businessSize: "small" as BusinessSize,
      sellsProducts: false,
      offersServices: true,
      hasPhysicalStore: false,
      sellsOnline: "yes" as ThreeWay,
      hasEmployees: true,
      painPoints: ["crm", "payments", "agreements"],
      goals: ["customers"],
    },
    recommendations: [
      { moduleId: "crm", score: 80, relevance: "essential", reason: "Client and event management." },
      { moduleId: "invoices", score: 75, relevance: "essential", reason: "Deposits, final billing, and vendor payments." },
      { moduleId: "agreements", score: 70, relevance: "essential", reason: "Venue and vendor contracts." },
      { moduleId: "marketing", score: 45, relevance: "recommended", reason: "Client acquisition." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Event profitability and trends." },
    ],
    reasoning: {
      context: "Small planner, services only, sells online, employees. Pain: crm, payments, agreements. Goals: customers.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Direct pain-point match. Client and event management; multiple events per client." },
        { moduleId: "invoices", rationale: "ESSENTIAL - Direct pain payments. Deposits, milestones, and final billing are standard." },
        { moduleId: "agreements", rationale: "ESSENTIAL - Direct pain-point match. Venue, vendor, and client contracts are core." },
        { moduleId: "marketing", rationale: "RECOMMENDED - Supports goal customers. Client acquisition and reach." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Event profitability and trends; optimization lever." },
      ],
    },
  },
  // MINIMAL SETUP (New Venture)
  // Context: Solo, no products, no services, no store, no employees. Pain: none. Goals: none. Starter defaults.
  //   crm: ESSENTIAL - Universal starting point. Every business needs contacts; foundation for future modules.
  //   invoices: RECOMMENDED - Get paid. Core to revenue; recommended even without explicit pain.
  //   analytics: RECOMMENDED - Basic insights once data exists; low barrier to add later.
  {
    name: "Minimal Setup",
    businessName: "New Venture",
    description: "Other • Solo • No products, no services, no store, no employees • Challenges: (none) • Goals: (none)",
    answers: {
      businessName: "New Venture",
      industry: "other" as Industry,
      businessSize: "solo" as BusinessSize,
      sellsProducts: false,
      offersServices: false,
      hasPhysicalStore: false,
      sellsOnline: "no" as ThreeWay,
      hasEmployees: false,
      painPoints: [],
      goals: [],
    },
    recommendations: [
      { moduleId: "crm", score: 50, relevance: "essential", reason: "Start with customer contacts." },
      { moduleId: "invoices", score: 45, relevance: "recommended", reason: "Get paid for your work." },
      { moduleId: "analytics", score: 40, relevance: "recommended", reason: "Basic business insights." },
    ],
    reasoning: {
      context: "Solo, no products, no services, no store, no employees. Pain: none. Goals: none. Starter defaults.",
      modules: [
        { moduleId: "crm", rationale: "ESSENTIAL - Universal starting point. Every business needs contacts; foundation for future modules." },
        { moduleId: "invoices", rationale: "RECOMMENDED - Get paid. Core to revenue; recommended even without explicit pain." },
        { moduleId: "analytics", rationale: "RECOMMENDED - Basic insights once data exists; low barrier to add later." },
      ],
    },
  },
];
