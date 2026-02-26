# FastShop AI Website Builder - LangGraph & LangChain Implementation

**Module:** FastShop AI Website Builder  
**Platform:** Universell  
**Version:** 1.0  
**Framework:** LangGraph + LangChain  
**Last Updated:** February 2026

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Core Dependencies](#2-core-dependencies)
3. [State Management](#3-state-management)
4. [AI Chat Graph](#4-ai-chat-graph)
5. [Page Generation Graph](#5-page-generation-graph)
6. [Website Scraping Graph](#6-website-scraping-graph)
7. [Image Generation Workflow](#7-image-generation-workflow)
8. [Prompt Templates](#8-prompt-templates)
9. [Memory & Context Management](#9-memory--context-management)
10. [Error Handling & Retries](#10-error-handling--retries)
11. [Implementation Examples](#11-implementation-examples)
12. [Deployment Architecture](#12-deployment-architecture)

---

## 1. Architecture Overview

### 1.1 LangGraph Integration Points

```
┌─────────────────────────────────────────────────────────────────┐
│                    FASTSHOP LANGGRAPH SYSTEM                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │   AI CHAT      │  │  PAGE GEN      │  │  SITE SCRAPER   │   │
│  │   GRAPH        │  │  GRAPH         │  │  GRAPH          │   │
│  │                │  │                │  │                 │   │
│  │ • State Flow   │  │ • Multi-step   │  │ • URL Parse     │   │
│  │ • Conversation │  │ • Content Gen  │  │ • DOM Extract   │   │
│  │ • Decisions    │  │ • Image Gen    │  │ • AI Analysis   │   │
│  └────────┬───────┘  └────────┬───────┘  └────────┬────────┘   │
│           │                   │                    │            │
│           └───────────────────┼────────────────────┘            │
│                               │                                 │
│  ┌────────────────────────────▼──────────────────────────────┐  │
│  │              SHARED LANGCHAIN COMPONENTS                   │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ • LLM (GPT-5 via OpenAI)                                  │  │
│  │ • Prompt Templates                                         │  │
│  │ • Output Parsers (JSON, Structured)                       │  │
│  │ • Memory (Conversation, Context)                          │  │
│  │ • Tools (DALL-E, Scraper, Validators)                     │  │
│  │ • Embeddings & Vector Store (for semantic search)         │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 1.2 Why LangGraph?

**LangGraph** is ideal for FastShop because:

1. **Stateful Workflows**: Onboarding wizard requires complex state transitions
2. **Human-in-the-Loop**: Users make decisions at each step
3. **Conditional Logic**: Different paths based on shop type, design choices
4. **Error Recovery**: Graceful handling of AI failures with retries
5. **Streaming Support**: Real-time token streaming for chat interface
6. **Checkpointing**: Save progress and resume later

### 1.3 System Flow

```mermaid
graph TD
    A[User Starts Onboarding] --> B[Initialize Chat Graph]
    B --> C[Collect Brand Info]
    C --> D[AI Design Consultation]
    D --> E{User Satisfied?}
    E -->|No| D
    E -->|Yes| F[Initialize Page Gen Graph]
    F --> G[Generate Pages in Parallel]
    G --> H[Generate Images via DALL-E]
    H --> I[Save to Database]
    I --> J[Launch Site]
```

---

## 2. Core Dependencies

### 2.1 Package Requirements

```json
{
  "dependencies": {
    "@langchain/core": "^0.2.0",
    "@langchain/openai": "^0.2.0",
    "@langchain/community": "^0.2.0",
    "langgraph": "^0.0.25",
    "zod": "^3.22.0",
    "axios": "^1.6.0",
    "cheerio": "^1.0.0-rc.12",
    "robotsparser": "^3.0.0",
    "sharp": "^0.33.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.3.0"
  }
}
```

### 2.2 Environment Configuration

```typescript
// config/langchain.config.ts
import { ChatOpenAI } from "@langchain/openai";

export const llmConfig = {
  // GPT-5 for complex tasks
  gpt5: new ChatOpenAI({
    modelName: "gpt-5",
    temperature: 0.7,
    maxTokens: 4000,
    openAIApiKey: process.env.OPENAI_API_KEY,
    streaming: true,
  }),
  
  // GPT-4o for faster tasks
  gpt4o: new ChatOpenAI({
    modelName: "gpt-4o",
    temperature: 0.6,
    maxTokens: 2000,
    openAIApiKey: process.env.OPENAI_API_KEY,
  }),
  
  // GPT-4o-mini for simple tasks (cost optimization)
  gpt4oMini: new ChatOpenAI({
    modelName: "gpt-4o-mini",
    temperature: 0.5,
    maxTokens: 1000,
    openAIApiKey: process.env.OPENAI_API_KEY,
  }),
};

export const dalleConfig = {
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.openai.com/v1",
};
```

---

## 3. State Management

### 3.1 Onboarding State Schema

```typescript
// types/onboarding-state.ts
import { z } from "zod";

export const BusinessInfoSchema = z.object({
  name: z.string(),
  description: z.string(),
  tagline: z.string().optional(),
  logo: z.string().url().optional(),
  banner: z.string().url().optional(),
});

export const BrandVaultSchema = z.object({
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  secondaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  designStyles: z.array(z.enum([
    "modern", "minimal", "playful", "elegant", "bold"
  ])),
  typography: z.enum([
    "clean-modern", "classic-professional", "fun-friendly"
  ]),
  brandTones: z.array(z.enum([
    "friendly", "professional", "premium", "playful", "trustworthy"
  ])),
  targetAudience: z.string(),
  inspirationLinks: z.array(z.string().url()).optional(),
  socialLinks: z.array(z.string().url()).optional(),
  notesForAi: z.string().optional(),
});

export const OnboardingStateSchema = z.object({
  // Session
  sessionId: z.string(),
  userId: z.string(),
  siteId: z.string().optional(),
  
  // Current step
  currentStep: z.enum([
    "welcome",
    "brand-vault",
    "ai-chat",
    "shop-type",
    "select-items",
    "generate-pages",
    "review-launch"
  ]),
  
  // Collected data
  businessInfo: BusinessInfoSchema.optional(),
  brandVault: BrandVaultSchema.optional(),
  shopType: z.enum(["products", "services", "booking", "hybrid"]).optional(),
  selectedItems: z.array(z.string()).optional(),
  
  // AI Chat
  conversationHistory: z.array(z.object({
    role: z.enum(["user", "assistant", "system"]),
    content: z.string(),
    timestamp: z.string(),
  })).default([]),
  
  // Generated pages
  generatedPages: z.array(z.object({
    pageType: z.string(),
    status: z.enum(["pending", "generating", "complete", "error"]),
    data: z.any().optional(),
  })).default([]),
  
  // Scraping
  scrapingJobId: z.string().optional(),
  scrapingResults: z.any().optional(),
  
  // Metadata
  createdAt: z.string(),
  updatedAt: z.string(),
  errors: z.array(z.string()).default([]),
});

export type OnboardingState = z.infer<typeof OnboardingStateSchema>;
```

### 3.2 State Annotations

```typescript
// graphs/state.ts
import { Annotation } from "@langchain/langgraph";
import type { OnboardingState } from "../types/onboarding-state";

export const OnboardingStateAnnotation = Annotation.Root({
  sessionId: Annotation<string>,
  userId: Annotation<string>,
  siteId: Annotation<string | undefined>,
  currentStep: Annotation<OnboardingState["currentStep"]>,
  businessInfo: Annotation<OnboardingState["businessInfo"]>,
  brandVault: Annotation<OnboardingState["brandVault"]>,
  shopType: Annotation<OnboardingState["shopType"]>,
  selectedItems: Annotation<string[]>,
  conversationHistory: Annotation<OnboardingState["conversationHistory"]>,
  generatedPages: Annotation<OnboardingState["generatedPages"]>,
  scrapingJobId: Annotation<string | undefined>,
  scrapingResults: Annotation<any>,
  createdAt: Annotation<string>,
  updatedAt: Annotation<string>,
  errors: Annotation<string[]>,
});
```

---

## 4. AI Chat Graph

### 4.1 Chat State Graph Architecture

```
┌─────────────┐
│   START     │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│ Load Context    │
│ (Brand, Business)│
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│ Classify Intent │◄────────┐
│ (Current Step)  │         │
└──────┬──────────┘         │
       │                    │
       ▼                    │
┌─────────────────┐         │
│ Route to Handler│         │
└──────┬──────────┘         │
       │                    │
       ├──────────┬─────────┼─────────┬──────────┐
       ▼          ▼         ▼         ▼          ▼
   ┌────┐    ┌────┐   ┌────┐    ┌────┐    ┌────┐
   │Color│    │Shade│   │Shop│    │Pages│    │Done│
   │Pick │    │Pick │   │Type│    │Select│   │    │
   └──┬─┘    └──┬─┘   └──┬─┘    └──┬─┘    └──┬─┘
      │         │        │          │          │
      └─────────┴────────┴──────────┴──────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Generate Response│
                │ (Stream Tokens)  │
                └────────┬─────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Update State     │
                └────────┬─────────┘
                         │
                         ▼
                    ┌────────┐
                    │  END   │
                    └────────┘
```

### 4.2 Chat Graph Implementation

```typescript
// graphs/ai-chat-graph.ts
import { StateGraph, END } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";
import { OnboardingStateAnnotation } from "./state";
import { 
  loadContextNode, 
  classifyIntentNode,
  routeToHandlerNode,
  colorPickerNode,
  shadePickerNode,
  shopTypeNode,
  pageSelectNode,
  generateResponseNode,
  updateStateNode 
} from "./nodes/chat-nodes";

// Initialize LLM
const llm = new ChatOpenAI({
  modelName: "gpt-5",
  temperature: 0.7,
  streaming: true,
});

// Create the graph
const chatGraph = new StateGraph(OnboardingStateAnnotation)
  // Add nodes
  .addNode("loadContext", loadContextNode)
  .addNode("classifyIntent", classifyIntentNode)
  .addNode("routeHandler", routeToHandlerNode)
  .addNode("colorPicker", colorPickerNode)
  .addNode("shadePicker", shadePickerNode)
  .addNode("shopType", shopTypeNode)
  .addNode("pageSelect", pageSelectNode)
  .addNode("generateResponse", generateResponseNode)
  .addNode("updateState", updateStateNode)
  
  // Define edges
  .addEdge("__start__", "loadContext")
  .addEdge("loadContext", "classifyIntent")
  .addEdge("classifyIntent", "routeHandler")
  
  // Conditional routing
  .addConditionalEdges(
    "routeHandler",
    (state) => state.currentStep,
    {
      "color": "colorPicker",
      "color-shade": "shadePicker",
      "shop-type": "shopType",
      "pages": "pageSelect",
      "complete": END,
    }
  )
  
  // All handlers go to response generation
  .addEdge("colorPicker", "generateResponse")
  .addEdge("shadePicker", "generateResponse")
  .addEdge("shopType", "generateResponse")
  .addEdge("pageSelect", "generateResponse")
  
  // Final steps
  .addEdge("generateResponse", "updateState")
  .addEdge("updateState", END);

// Compile the graph
export const compiledChatGraph = chatGraph.compile({
  checkpointer: memoryCheckpointer, // For conversation persistence
});
```

### 4.3 Chat Node Implementations

```typescript
// graphs/nodes/chat-nodes.ts
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";
import type { OnboardingState } from "../../types/onboarding-state";

const llm = new ChatOpenAI({ modelName: "gpt-5", streaming: true });

// Load Context Node
export async function loadContextNode(state: OnboardingState) {
  console.log("Loading context for session:", state.sessionId);
  
  // Load additional context from database if needed
  // For now, just return state
  return {
    ...state,
    updatedAt: new Date().toISOString(),
  };
}

// Classify Intent Node
export async function classifyIntentNode(state: OnboardingState) {
  const lastUserMessage = state.conversationHistory
    .filter(msg => msg.role === "user")
    .slice(-1)[0]?.content || "";
  
  const classificationPrompt = PromptTemplate.fromTemplate(`
You are a conversation classifier for FastShop AI onboarding.

Current Step: {currentStep}
User Message: {userMessage}
Business Context: {businessContext}

Determine what the user is trying to do:
- Provide color preference
- Refine color shade
- Select shop type
- Customize page selection
- Complete the conversation

Return ONLY the next step name: color | color-shade | shop-type | pages | complete
  `);
  
  const chain = RunnableSequence.from([
    classificationPrompt,
    llm,
    new StringOutputParser(),
  ]);
  
  const result = await chain.invoke({
    currentStep: state.currentStep,
    userMessage: lastUserMessage,
    businessContext: JSON.stringify(state.businessInfo),
  });
  
  return {
    ...state,
    currentStep: result.trim() as OnboardingState["currentStep"],
  };
}

// Route Handler Node (just passes through, routing handled by graph)
export async function routeToHandlerNode(state: OnboardingState) {
  return state;
}

// Color Picker Node
export async function colorPickerNode(state: OnboardingState) {
  const colorPalette = [
    { name: "Red", hex: "#EF4444", description: "Bold, energetic" },
    { name: "Orange", hex: "#F97316", description: "Friendly, creative" },
    { name: "Yellow", hex: "#EAB308", description: "Optimistic, cheerful" },
    { name: "Green", hex: "#22C55E", description: "Growth, nature" },
    { name: "Blue", hex: "#3B82F6", description: "Trust, professional" },
    { name: "Purple", hex: "#A855F7", description: "Creative, premium" },
  ];
  
  const lastMessage = state.conversationHistory.slice(-1)[0]?.content;
  
  // Use LLM to extract color preference
  const extractionPrompt = PromptTemplate.fromTemplate(`
Based on this message, which color is the user most interested in?
Message: {message}

Available colors: {colors}

Return ONLY the color name that best matches their preference.
  `);
  
  const chain = RunnableSequence.from([
    extractionPrompt,
    llm,
    new StringOutputParser(),
  ]);
  
  const selectedColorName = await chain.invoke({
    message: lastMessage,
    colors: colorPalette.map(c => `${c.name} (${c.description})`).join(", "),
  });
  
  const selectedColor = colorPalette.find(
    c => c.name.toLowerCase() === selectedColorName.toLowerCase()
  );
  
  return {
    ...state,
    brandVault: {
      ...state.brandVault,
      primaryColor: selectedColor?.hex || "#3B82F6",
    },
    currentStep: "color-shade" as const,
  };
}

// Shade Picker Node
export async function shadePickerNode(state: OnboardingState) {
  const shades = {
    lightest: "100",
    light: "300",
    medium: "500",
    dark: "700",
    darkest: "900",
  };
  
  // Similar extraction logic for shade preference
  // Simplified for brevity
  
  return {
    ...state,
    currentStep: "shop-type" as const,
  };
}

// Shop Type Node
export async function shopTypeNode(state: OnboardingState) {
  const lastMessage = state.conversationHistory.slice(-1)[0]?.content;
  
  const extractionPrompt = PromptTemplate.fromTemplate(`
Based on this business description and user input, what shop type is most appropriate?

Business: {businessName}
Description: {businessDescription}
User Message: {message}

Return ONLY one of: products | services | booking | hybrid
  `);
  
  const chain = RunnableSequence.from([
    extractionPrompt,
    llm,
    new StringOutputParser(),
  ]);
  
  const shopType = await chain.invoke({
    businessName: state.businessInfo?.name,
    businessDescription: state.businessInfo?.description,
    message: lastMessage,
  });
  
  return {
    ...state,
    shopType: shopType.trim() as OnboardingState["shopType"],
    currentStep: "pages" as const,
  };
}

// Page Select Node
export async function pageSelectNode(state: OnboardingState) {
  const recommendedPages = getRecommendedPages(state.shopType);
  
  // Generate custom page suggestions based on business
  const suggestionPrompt = PromptTemplate.fromTemplate(`
Business: {businessName} ({businessType})
Description: {description}

Recommended pages: {pages}

Should we add any custom pages specific to this business? 
Return a JSON array of additional page suggestions or empty array.
Format: [{{"type": "custom", "name": "Page Name", "description": "Why this page"}}]
  `);
  
  const chain = RunnableSequence.from([
    suggestionPrompt,
    llm,
    new StringOutputParser(),
  ]);
  
  const customPages = await chain.invoke({
    businessName: state.businessInfo?.name,
    businessType: state.shopType,
    description: state.businessInfo?.description,
    pages: recommendedPages.join(", "),
  });
  
  return {
    ...state,
    generatedPages: [
      ...recommendedPages.map(page => ({
        pageType: page,
        status: "pending" as const,
      })),
      // Parse and add custom pages
    ],
    currentStep: "complete" as const,
  };
}

// Generate Response Node (streaming)
export async function generateResponseNode(state: OnboardingState) {
  const systemPrompt = getSystemPrompt(state);
  const conversationHistory = state.conversationHistory;
  
  const responsePrompt = PromptTemplate.fromTemplate(`
{systemPrompt}

Conversation History:
{history}

Current Context:
- Step: {step}
- Business: {business}
- Brand Colors: {colors}

Generate a friendly, helpful response to guide the user to the next step.
Keep it concise (2-3 sentences).
  `);
  
  const chain = RunnableSequence.from([
    responsePrompt,
    llm,
    new StringOutputParser(),
  ]);
  
  const response = await chain.invoke({
    systemPrompt,
    history: conversationHistory.map(m => `${m.role}: ${m.content}`).join("\n"),
    step: state.currentStep,
    business: state.businessInfo?.name,
    colors: JSON.stringify(state.brandVault),
  });
  
  return {
    ...state,
    conversationHistory: [
      ...conversationHistory,
      {
        role: "assistant" as const,
        content: response,
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

// Update State Node
export async function updateStateNode(state: OnboardingState) {
  // Save to database
  // await saveStateToDatabase(state);
  
  return {
    ...state,
    updatedAt: new Date().toISOString(),
  };
}

// Helper functions
function getRecommendedPages(shopType?: string) {
  const basePages = ["homepage", "about", "contact", "terms", "privacy"];
  
  switch (shopType) {
    case "products":
      return [...basePages, "products"];
    case "services":
      return [...basePages, "services", "portfolio"];
    case "booking":
      return [...basePages, "services", "booking", "gallery"];
    case "hybrid":
      return [...basePages, "products", "services", "booking"];
    default:
      return basePages;
  }
}

function getSystemPrompt(state: OnboardingState): string {
  return `You are FastShop AI, an expert website design consultant helping ${state.businessInfo?.name || "the user"} create their perfect online store.
  
Business Context:
- Name: ${state.businessInfo?.name}
- Description: ${state.businessInfo?.description}
- Current Step: ${state.currentStep}

Your role is to guide them through brand discovery and website configuration with friendly, professional dialogue.`;
}
```

### 4.4 Streaming Chat Response

```typescript
// api/chat-stream.ts
import { StreamingTextResponse } from "@langchain/core/streams";

export async function streamChatResponse(userMessage: string, sessionId: string) {
  // Load existing state
  const state = await loadState(sessionId);
  
  // Add user message
  state.conversationHistory.push({
    role: "user",
    content: userMessage,
    timestamp: new Date().toISOString(),
  });
  
  // Run the graph with streaming
  const stream = await compiledChatGraph.stream(state, {
    configurable: {
      thread_id: sessionId,
    },
    streamMode: "values",
  });
  
  // Extract the streaming response
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.conversationHistory) {
          const lastMessage = chunk.conversationHistory.slice(-1)[0];
          if (lastMessage?.role === "assistant") {
            controller.enqueue(encoder.encode(lastMessage.content));
          }
        }
      }
      controller.close();
    },
  });
  
  return new StreamingTextResponse(readable);
}
```

---

## 5. Page Generation Graph

### 5.1 Page Generation State Graph

```
┌─────────────┐
│   START     │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ Load Merchant    │
│ Data & Context   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Check Reference  │
│ Site Analysis    │
└────────┬─────────┘
         │
    ┌────┴────┐
    │Has Ref? │
    └────┬────┘
         │
    ┌────┴────┐
    │   Yes   │   No
    ▼         ▼
┌──────┐  ┌──────────────┐
│Enhance│  │Build Standard│
│Prompt │  │Prompt        │
└───┬──┘  └──────┬───────┘
    │            │
    └────┬───────┘
         │
         ▼
┌──────────────────┐
│ Generate Page    │
│ Structure (LLM)  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Parse & Validate │
│ JSON Output      │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Identify Images  │
│ Needing Generation│
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Generate Images  │
│ (Parallel DALL-E)│
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Inject Image URLs│
│ into Page Data   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Add Schema Markup│
│ & Cookie Consent │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Validate & Save  │
└────────┬─────────┘
         │
         ▼
    ┌────────┐
    │  END   │
    └────────┘
```

### 5.2 Page Generation State Schema

```typescript
// types/page-generation-state.ts
import { z } from "zod";

export const PageGenerationStateSchema = z.object({
  // Input
  siteId: z.string(),
  pageType: z.enum([
    "homepage", "about", "shop", "services", "contact", 
    "terms", "privacy", "sitemap", "custom"
  ]),
  customPrompt: z.string().optional(),
  
  // Context
  merchantData: z.object({
    business_name: z.string(),
    description: z.string(),
    phone: z.string().optional(),
    email: z.string().email().optional(),
    address: z.string().optional(),
    business_hours: z.string().optional(),
  }),
  
  inventoryData: z.object({
    total_items: z.number(),
    categories: z.array(z.any()),
    items: z.array(z.any()),
    price_range: z.object({
      min: z.number(),
      max: z.number(),
    }).optional(),
  }),
  
  brandVault: z.any(),
  
  // Reference site (optional)
  referenceSiteAnalysis: z.any().optional(),
  
  // Generated content
  pageStructure: z.any().optional(),
  
  // Images to generate
  imagesToGenerate: z.array(z.object({
    id: z.string(),
    type: z.string(),
    prompt: z.string(),
    size: z.string(),
  })).default([]),
  
  generatedImages: z.array(z.object({
    id: z.string(),
    url: z.string(),
  })).default([]),
  
  // Final output
  finalPage: z.any().optional(),
  
  // Status
  status: z.enum(["pending", "generating", "complete", "error"]),
  error: z.string().optional(),
});

export type PageGenerationState = z.infer<typeof PageGenerationStateSchema>;
```

### 5.3 Page Generation Graph Implementation

```typescript
// graphs/page-generation-graph.ts
import { StateGraph, END } from "@langchain/langgraph";
import { Annotation } from "@langchain/langgraph";
import { 
  loadMerchantDataNode,
  checkReferenceAnalysisNode,
  buildPromptNode,
  generatePageStructureNode,
  parseValidateOutputNode,
  identifyImagesNode,
  generateImagesNode,
  injectImageUrlsNode,
  addSchemaAndConsentNode,
  validateAndSaveNode,
} from "./nodes/page-gen-nodes";

// State annotation
const PageGenStateAnnotation = Annotation.Root({
  siteId: Annotation<string>,
  pageType: Annotation<string>,
  customPrompt: Annotation<string | undefined>,
  merchantData: Annotation<any>,
  inventoryData: Annotation<any>,
  brandVault: Annotation<any>,
  referenceSiteAnalysis: Annotation<any>,
  pageStructure: Annotation<any>,
  imagesToGenerate: Annotation<any[]>,
  generatedImages: Annotation<any[]>,
  finalPage: Annotation<any>,
  status: Annotation<string>,
  error: Annotation<string | undefined>,
});

// Create graph
const pageGenGraph = new StateGraph(PageGenStateAnnotation)
  .addNode("loadMerchantData", loadMerchantDataNode)
  .addNode("checkReference", checkReferenceAnalysisNode)
  .addNode("buildPrompt", buildPromptNode)
  .addNode("generateStructure", generatePageStructureNode)
  .addNode("parseValidate", parseValidateOutputNode)
  .addNode("identifyImages", identifyImagesNode)
  .addNode("generateImages", generateImagesNode)
  .addNode("injectImageUrls", injectImageUrlsNode)
  .addNode("addSchemaConsent", addSchemaAndConsentNode)
  .addNode("validateSave", validateAndSaveNode)
  
  // Define flow
  .addEdge("__start__", "loadMerchantData")
  .addEdge("loadMerchantData", "checkReference")
  .addEdge("checkReference", "buildPrompt")
  .addEdge("buildPrompt", "generateStructure")
  .addEdge("generateStructure", "parseValidate")
  .addEdge("parseValidate", "identifyImages")
  
  // Conditional: generate images if needed
  .addConditionalEdges(
    "identifyImages",
    (state) => state.imagesToGenerate.length > 0 ? "generate" : "skip",
    {
      "generate": "generateImages",
      "skip": "addSchemaConsent",
    }
  )
  
  .addEdge("generateImages", "injectImageUrls")
  .addEdge("injectImageUrls", "addSchemaConsent")
  .addEdge("addSchemaConsent", "validateSave")
  .addEdge("validateSave", END);

export const compiledPageGenGraph = pageGenGraph.compile();
```

### 5.4 Page Generation Nodes

```typescript
// graphs/nodes/page-gen-nodes.ts
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";
import type { PageGenerationState } from "../../types/page-generation-state";

const llm = new ChatOpenAI({ 
  modelName: "gpt-5", 
  temperature: 0.7,
  maxTokens: 4000,
});

// Load Merchant Data Node
export async function loadMerchantDataNode(state: PageGenerationState) {
  // Fetch merchant data from database
  const merchantData = await fetchMerchantData(state.siteId);
  const inventoryData = await fetchInventoryData(state.siteId);
  const brandVault = await fetchBrandVault(state.siteId);
  
  return {
    ...state,
    merchantData,
    inventoryData,
    brandVault,
    status: "generating",
  };
}

// Check Reference Analysis Node
export async function checkReferenceAnalysisNode(state: PageGenerationState) {
  // Check if there's a reference site analysis
  const analysis = await fetchReferenceSiteAnalysis(state.siteId);
  
  return {
    ...state,
    referenceSiteAnalysis: analysis,
  };
}

// Build Prompt Node
export async function buildPromptNode(state: PageGenerationState) {
  const basePrompt = getPageGenerationSystemPrompt();
  
  let enhancedPrompt = basePrompt;
  
  // Enhance with reference site patterns if available
  if (state.referenceSiteAnalysis) {
    enhancedPrompt += `\n\nREFERENCE SITE PATTERNS:\n${JSON.stringify(state.referenceSiteAnalysis.contentPatterns, null, 2)}`;
  }
  
  // Add custom instructions if provided
  if (state.customPrompt) {
    enhancedPrompt += `\n\nCUSTOM INSTRUCTIONS:\n${state.customPrompt}`;
  }
  
  return {
    ...state,
    // Store enhanced prompt in state for debugging
    enhancedPrompt,
  };
}

// Generate Page Structure Node
export async function generatePageStructureNode(state: PageGenerationState) {
  const prompt = PromptTemplate.fromTemplate(`
{systemPrompt}

MERCHANT DATA:
{merchantData}

INVENTORY DATA:
{inventoryData}

BRAND VAULT:
{brandVault}

PAGE TYPE: {pageType}

Generate a complete page structure with sections, content, and schema markup.
Return ONLY valid JSON matching the page structure schema.
  `);
  
  const chain = RunnableSequence.from([
    prompt,
    llm,
    new JsonOutputParser(),
  ]);
  
  try {
    const pageStructure = await chain.invoke({
      systemPrompt: getPageGenerationSystemPrompt(),
      merchantData: JSON.stringify(state.merchantData, null, 2),
      inventoryData: JSON.stringify(state.inventoryData, null, 2),
      brandVault: JSON.stringify(state.brandVault, null, 2),
      pageType: state.pageType,
    });
    
    return {
      ...state,
      pageStructure,
    };
  } catch (error) {
    return {
      ...state,
      status: "error",
      error: `Failed to generate page structure: ${error.message}`,
    };
  }
}

// Parse & Validate Output Node
export async function parseValidateOutputNode(state: PageGenerationState) {
  const { pageStructure } = state;
  
  // Validate required fields
  if (!pageStructure.metadata || !pageStructure.sections) {
    return {
      ...state,
      status: "error",
      error: "Invalid page structure: missing metadata or sections",
    };
  }
  
  // Validate sections
  for (const section of pageStructure.sections) {
    if (!section.sectionType || !section.id) {
      return {
        ...state,
        status: "error",
        error: `Invalid section: missing required fields`,
      };
    }
  }
  
  return state;
}

// Identify Images Node
export async function identifyImagesNode(state: PageGenerationState) {
  const { pageStructure } = state;
  const imagesToGenerate: any[] = [];
  
  // Walk through sections and find images that need generation
  for (const section of pageStructure.sections || []) {
    // Check for background images
    if (section.backgroundImage?.generate) {
      imagesToGenerate.push({
        id: `${section.id}-bg`,
        type: "background",
        prompt: section.backgroundImage.prompt,
        size: "1792x1024", // Landscape for hero/banners
        sectionId: section.id,
      });
    }
    
    // Check for items with images to generate
    if (section.items) {
      for (const item of section.items) {
        if (item.image?.generate) {
          imagesToGenerate.push({
            id: `${section.id}-${item.inventory_id || item.id}`,
            type: "product",
            prompt: item.image.prompt,
            size: "1024x1024", // Square for products
            sectionId: section.id,
            itemId: item.inventory_id || item.id,
          });
        }
      }
    }
  }
  
  return {
    ...state,
    imagesToGenerate,
  };
}

// Generate Images Node (Parallel DALL-E calls)
export async function generateImagesNode(state: PageGenerationState) {
  const { imagesToGenerate, brandVault } = state;
  
  // Generate images in parallel (batches of 5 to respect rate limits)
  const batchSize = 5;
  const generatedImages: any[] = [];
  
  for (let i = 0; i < imagesToGenerate.length; i += batchSize) {
    const batch = imagesToGenerate.slice(i, i + batchSize);
    
    const batchResults = await Promise.all(
      batch.map(async (img) => {
        try {
          const imageUrl = await generateDalleImage({
            prompt: enhancePromptWithBrand(img.prompt, brandVault),
            size: img.size,
            quality: img.type === "background" ? "hd" : "standard",
          });
          
          return {
            id: img.id,
            url: imageUrl,
            sectionId: img.sectionId,
            itemId: img.itemId,
          };
        } catch (error) {
          console.error(`Failed to generate image ${img.id}:`, error);
          return {
            id: img.id,
            url: "/placeholder.jpg", // Fallback
            sectionId: img.sectionId,
            itemId: img.itemId,
          };
        }
      })
    );
    
    generatedImages.push(...batchResults);
  }
  
  return {
    ...state,
    generatedImages,
  };
}

// Inject Image URLs Node
export async function injectImageUrlsNode(state: PageGenerationState) {
  const { pageStructure, generatedImages } = state;
  
  // Deep clone to avoid mutation
  const updatedStructure = JSON.parse(JSON.stringify(pageStructure));
  
  // Inject generated image URLs
  for (const section of updatedStructure.sections || []) {
    // Background images
    const bgImage = generatedImages.find(
      img => img.id === `${section.id}-bg`
    );
    if (bgImage) {
      section.backgroundImage = bgImage.url;
    }
    
    // Item images
    if (section.items) {
      for (const item of section.items) {
        const itemImage = generatedImages.find(
          img => img.itemId === (item.inventory_id || item.id)
        );
        if (itemImage) {
          item.image = itemImage.url;
        }
      }
    }
  }
  
  return {
    ...state,
    pageStructure: updatedStructure,
  };
}

// Add Schema & Cookie Consent Node
export async function addSchemaAndConsentNode(state: PageGenerationState) {
  const { pageStructure, merchantData, brandVault } = state;
  
  // Add Schema.org markup
  const schemaMarkup = generateSchemaMarkup(
    state.pageType,
    merchantData,
    pageStructure
  );
  
  // Add cookie consent configuration
  const cookieConsent = {
    enabled: true,
    component: generateCookieConsentConfig(brandVault),
  };
  
  return {
    ...state,
    pageStructure: {
      ...pageStructure,
      schemaMarkup,
      cookieConsent,
    },
  };
}

// Validate & Save Node
export async function validateAndSaveNode(state: PageGenerationState) {
  const { siteId, pageType, pageStructure } = state;
  
  try {
    // Save to database
    const savedPage = await savePage({
      siteId,
      pageType,
      name: pageStructure.metadata.title,
      slug: pageStructure.metadata.slug,
      contentJson: pageStructure,
      seoTitle: pageStructure.metadata.title,
      seoDescription: pageStructure.metadata.description,
      status: "draft",
    });
    
    return {
      ...state,
      finalPage: savedPage,
      status: "complete",
    };
  } catch (error) {
    return {
      ...state,
      status: "error",
      error: `Failed to save page: ${error.message}`,
    };
  }
}

// Helper functions
function getPageGenerationSystemPrompt(): string {
  return `You are FastShop Page Generator, an AI that creates complete website page structures and content using REAL merchant data from the Universell platform.

[Full system prompt from spec document...]`;
}

function enhancePromptWithBrand(prompt: string, brandVault: any): string {
  const styleDescriptors = brandVault.designStyles?.join(", ") || "modern";
  const brandTones = brandVault.brandTones?.join(", ") || "professional";
  
  return `${prompt}. ${styleDescriptors} aesthetic, ${brandTones} mood. High-quality commercial photography style. No text or logos in the image.`;
}

function generateSchemaMarkup(pageType: string, merchantData: any, pageStructure: any) {
  // Implementation based on spec
  // Returns Schema.org JSON-LD
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": merchantData.business_name,
    // ... full schema
  };
}

function generateCookieConsentConfig(brandVault: any) {
  return {
    id: "cookie-consent",
    componentType: "cookie-consent",
    position: "bottom-center",
    style: {
      backgroundColor: "#1F2937",
      textColor: "#FFFFFF",
      accentColor: brandVault.primaryColor || "#3B82F6",
    },
    // ... full config from spec
  };
}

// External service calls (mocked)
async function fetchMerchantData(siteId: string) { /* ... */ }
async function fetchInventoryData(siteId: string) { /* ... */ }
async function fetchBrandVault(siteId: string) { /* ... */ }
async function fetchReferenceSiteAnalysis(siteId: string) { /* ... */ }
async function generateDalleImage(params: any) { /* ... */ }
async function savePage(page: any) { /* ... */ }
```

---

## 6. Website Scraping Graph

### 6.1 Scraping State Graph

```
┌─────────────┐
│   START     │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ Validate URL &   │
│ Check robots.txt │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Detect Platform  │
│ (WP/Shopify/etc) │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Parse Sitemap    │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Scrape Pages     │
│ (Priority First) │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Extract DOM      │
│ Elements         │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Extract Assets   │
│ & Colors         │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ AI Structure     │
│ Analysis         │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ AI Design        │
│ Analysis         │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Save Results     │
└────────┬─────────┘
         │
         ▼
    ┌────────┐
    │  END   │
    └────────┘
```

### 6.2 Scraping Graph Implementation

```typescript
// graphs/scraping-graph.ts
import { StateGraph, END } from "@langchain/langgraph";
import { Annotation } from "@langchain/langgraph";
import {
  validateUrlNode,
  detectPlatformNode,
  parseSitemapNode,
  scrapePagesNode,
  extractDomNode,
  extractAssetsNode,
  analyzeStructureNode,
  analyzeDesignNode,
  saveResultsNode,
} from "./nodes/scraping-nodes";

const ScrapingStateAnnotation = Annotation.Root({
  jobId: Annotation<string>,
  url: Annotation<string>,
  siteId: Annotation<string>,
  
  // Detection
  platformDetected: Annotation<string | undefined>,
  robotsTxtAllowed: Annotation<boolean>,
  
  // Sitemap
  sitemapUrls: Annotation<string[]>,
  
  // Scraped data
  scrapedPages: Annotation<any[]>,
  domData: Annotation<any[]>,
  assets: Annotation<any>,
  
  // Analysis
  structureAnalysis: Annotation<any>,
  designAnalysis: Annotation<any>,
  
  // Status
  status: Annotation<string>,
  progress: Annotation<any>,
  error: Annotation<string | undefined>,
});

const scrapingGraph = new StateGraph(ScrapingStateAnnotation)
  .addNode("validateUrl", validateUrlNode)
  .addNode("detectPlatform", detectPlatformNode)
  .addNode("parseSitemap", parseSitemapNode)
  .addNode("scrapePages", scrapePagesNode)
  .addNode("extractDom", extractDomNode)
  .addNode("extractAssets", extractAssetsNode)
  .addNode("analyzeStructure", analyzeStructureNode)
  .addNode("analyzeDesign", analyzeDesignNode)
  .addNode("saveResults", saveResultsNode)
  
  .addEdge("__start__", "validateUrl")
  
  // Check if allowed
  .addConditionalEdges(
    "validateUrl",
    (state) => state.robotsTxtAllowed ? "continue" : "blocked",
    {
      "continue": "detectPlatform",
      "blocked": END,
    }
  )
  
  .addEdge("detectPlatform", "parseSitemap")
  .addEdge("parseSitemap", "scrapePages")
  .addEdge("scrapePages", "extractDom")
  .addEdge("extractDom", "extractAssets")
  .addEdge("extractAssets", "analyzeStructure")
  .addEdge("analyzeStructure", "analyzeDesign")
  .addEdge("analyzeDesign", "saveResults")
  .addEdge("saveResults", END);

export const compiledScrapingGraph = scrapingGraph.compile();
```

### 6.3 Scraping Nodes

```typescript
// graphs/nodes/scraping-nodes.ts
import axios from "axios";
import * as cheerio from "cheerio";
import robotsParser from "robotsparser";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";

const llm = new ChatOpenAI({ modelName: "gpt-5" });

export async function validateUrlNode(state: any) {
  const { url } = state;
  
  try {
    // Check robots.txt
    const robotsUrl = new URL("/robots.txt", url).toString();
    const robotsResponse = await axios.get(robotsUrl, {
      timeout: 5000,
      validateStatus: () => true,
    });
    
    const robots = robotsParser(robotsUrl, robotsResponse.data);
    const userAgent = "UniversellBot/1.0";
    const isAllowed = robots.isAllowed(url, userAgent);
    
    if (!isAllowed) {
      return {
        ...state,
        robotsTxtAllowed: false,
        status: "blocked",
        error: "Site blocks scraping via robots.txt",
      };
    }
    
    return {
      ...state,
      robotsTxtAllowed: true,
      status: "processing",
    };
  } catch (error) {
    // If robots.txt not found, assume allowed
    return {
      ...state,
      robotsTxtAllowed: true,
      status: "processing",
    };
  }
}

export async function detectPlatformNode(state: any) {
  const { url } = state;
  
  try {
    const response = await axios.get(url, {
      timeout: 10000,
      headers: {
        "User-Agent": "UniversellBot/1.0 (FastShop Reference Analyzer)",
      },
    });
    
    const $ = cheerio.load(response.data);
    let platform = "generic";
    
    // WordPress detection
    if ($('meta[name="generator"]').attr("content")?.includes("WordPress") ||
        response.data.includes("/wp-content/") ||
        response.data.includes("/wp-json/")) {
      platform = "wordpress";
      
      // Check for WooCommerce
      if (response.data.includes("woocommerce")) {
        platform = "woocommerce";
      }
    }
    
    // Shopify detection
    if (response.data.includes("cdn.shopify.com") ||
        response.data.includes("Shopify.theme")) {
      platform = "shopify";
    }
    
    return {
      ...state,
      platformDetected: platform,
    };
  } catch (error) {
    return {
      ...state,
      platformDetected: "generic",
      error: `Platform detection failed: ${error.message}`,
    };
  }
}

export async function parseSitemapNode(state: any) {
  const { url, platformDetected } = state;
  
  const sitemapUrls = [];
  
  try {
    // Try different sitemap locations based on platform
    const sitemapPaths = getSitemapPaths(platformDetected);
    
    for (const path of sitemapPaths) {
      const sitemapUrl = new URL(path, url).toString();
      
      try {
        const response = await axios.get(sitemapUrl, {
          timeout: 5000,
          headers: {
            "User-Agent": "UniversellBot/1.0",
          },
        });
        
        const $ = cheerio.load(response.data, { xmlMode: true });
        
        // Parse sitemap
        $("url > loc").each((_, elem) => {
          sitemapUrls.push($(elem).text());
        });
        
        // If sitemap index, parse sub-sitemaps
        $("sitemap > loc").each((_, elem) => {
          // Could recursively fetch, but limit for now
          sitemapUrls.push($(elem).text());
        });
        
        if (sitemapUrls.length > 0) break; // Found valid sitemap
      } catch (error) {
        continue; // Try next sitemap location
      }
    }
    
    // Prioritize URLs (homepage, main pages first)
    const prioritizedUrls = prioritizeUrls(sitemapUrls, url);
    
    // Limit to 50 pages
    const limitedUrls = prioritizedUrls.slice(0, 50);
    
    return {
      ...state,
      sitemapUrls: limitedUrls,
    };
  } catch (error) {
    return {
      ...state,
      sitemapUrls: [url], // Fallback to just homepage
      error: `Sitemap parsing failed: ${error.message}`,
    };
  }
}

export async function scrapePagesNode(state: any) {
  const { sitemapUrls } = state;
  const scrapedPages = [];
  
  // Rate limiting: 1 request per second
  for (const url of sitemapUrls) {
    try {
      const response = await axios.get(url, {
        timeout: 30000,
        headers: {
          "User-Agent": "UniversellBot/1.0",
        },
      });
      
      scrapedPages.push({
        url,
        html: response.data,
        statusCode: response.status,
      });
      
      // Update progress
      state.progress = {
        pagesFound: sitemapUrls.length,
        pagesScraped: scrapedPages.length,
        currentPage: url,
      };
      
      // Rate limit: 1 request per second
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error(`Failed to scrape ${url}:`, error.message);
      continue;
    }
  }
  
  return {
    ...state,
    scrapedPages,
  };
}

export async function extractDomNode(state: any) {
  const { scrapedPages } = state;
  const domData = [];
  
  for (const page of scrapedPages) {
    const $ = cheerio.load(page.html);
    
    // Extract structured data
    const pageData = {
      url: page.url,
      title: $("title").text(),
      metaDescription: $('meta[name="description"]').attr("content"),
      
      headings: {
        h1: $("h1").map((_, el) => $(el).text()).get(),
        h2: $("h2").map((_, el) => $(el).text()).get(),
        h3: $("h3").map((_, el) => $(el).text()).get(),
      },
      
      navigation: {
        header: extractNavigation($, "header nav, .header-menu, #main-menu"),
        footer: extractNavigation($, "footer nav, .footer-menu"),
      },
      
      sections: extractSections($),
      
      images: $("img").map((_, el) => ({
        src: $(el).attr("src"),
        alt: $(el).attr("alt"),
      })).get(),
    };
    
    domData.push(pageData);
  }
  
  return {
    ...state,
    domData,
  };
}

export async function extractAssetsNode(state: any) {
  const { scrapedPages, domData } = state;
  
  const assets = {
    colors: [],
    fonts: [],
    logo: null,
  };
  
  // Extract colors and fonts from first page (homepage)
  if (scrapedPages.length > 0) {
    const $ = cheerio.load(scrapedPages[0].html);
    
    // Extract inline styles and stylesheets
    const styles = $("style").text() + $('link[rel="stylesheet"]').map((_, el) => $(el).attr("href")).get().join(" ");
    
    // Extract colors using regex
    const colorRegex = /#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}/g;
    const colorsFound = styles.match(colorRegex) || [];
    
    // Count frequency
    const colorFrequency: Record<string, number> = {};
    colorsFound.forEach(color => {
      const normalized = color.toUpperCase();
      colorFrequency[normalized] = (colorFrequency[normalized] || 0) + 1;
    });
    
    // Sort by frequency
    assets.colors = Object.entries(colorFrequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([color, frequency]) => ({ color, frequency }));
    
    // Extract fonts
    const fontRegex = /font-family:\s*([^;]+)/g;
    const fontsFound = [...styles.matchAll(fontRegex)].map(m => m[1].trim());
    assets.fonts = [...new Set(fontsFound)];
    
    // Find logo
    const logoImg = $('img[class*="logo"], img[id*="logo"], .site-logo img').first();
    if (logoImg.length) {
      assets.logo = logoImg.attr("src");
    }
  }
  
  return {
    ...state,
    assets,
  };
}

export async function analyzeStructureNode(state: any) {
  const { domData } = state;
  
  const prompt = PromptTemplate.fromTemplate(`
You are a website structure analyst. Analyze the scraped content and extract a normalized structure.

INPUT:
{domData}

TASK: Create a normalized site structure that can be replicated.

OUTPUT: Return JSON with:
- recommended_pages: array of page objects with type, name, sections_detected, priority
- navigation_structure: header and footer menus
- content_patterns: array of pattern descriptions

Return ONLY valid JSON.
  `);
  
  const chain = prompt.pipe(llm).pipe(new JsonOutputParser());
  
  const structureAnalysis = await chain.invoke({
    domData: JSON.stringify(domData, null, 2),
  });
  
  return {
    ...state,
    structureAnalysis,
  };
}

export async function analyzeDesignNode(state: any) {
  const { assets } = state;
  
  const prompt = PromptTemplate.fromTemplate(`
You are a design system analyst. Extract design tokens from the asset data.

INPUT:
{assets}

OUTPUT: Return JSON with:
- color_palette: primary, secondary, accent, background, text colors
- typography: heading_font, body_font
- design_style: array of style keywords
- component_patterns: descriptions of button, card, section patterns

Return ONLY valid JSON.
  `);
  
  const chain = prompt.pipe(llm).pipe(new JsonOutputParser());
  
  const designAnalysis = await chain.invoke({
    assets: JSON.stringify(assets, null, 2),
  });
  
  return {
    ...state,
    designAnalysis,
  };
}

export async function saveResultsNode(state: any) {
  const { jobId, siteId, structureAnalysis, designAnalysis } = state;
  
  // Save to database
  await saveScrapingResults({
    jobId,
    siteId,
    results: {
      platformDetected: state.platformDetected,
      pagesAnalyzed: state.domData.length,
      structure: structureAnalysis,
      design: designAnalysis,
      contentPatterns: structureAnalysis.content_patterns,
    },
    status: "completed",
  });
  
  return {
    ...state,
    status: "completed",
  };
}

// Helper functions
function getSitemapPaths(platform: string): string[] {
  switch (platform) {
    case "wordpress":
    case "woocommerce":
      return ["/wp-sitemap.xml", "/sitemap_index.xml", "/sitemap.xml"];
    case "shopify":
      return ["/sitemap.xml"];
    default:
      return ["/sitemap.xml", "/sitemap_index.xml"];
  }
}

function prioritizeUrls(urls: string[], baseUrl: string): string[] {
  const base = new URL(baseUrl).origin;
  
  return urls.sort((a, b) => {
    // Homepage first
    if (a === base || a === `${base}/`) return -1;
    if (b === base || b === `${base}/`) return 1;
    
    // Main pages (about, contact, etc.)
    const aIsMain = /\/(about|contact|services|products|shop)/i.test(a);
    const bIsMain = /\/(about|contact|services|products|shop)/i.test(b);
    if (aIsMain && !bIsMain) return -1;
    if (!aIsMain && bIsMain) return 1;
    
    // Shorter URLs first
    return a.length - b.length;
  });
}

function extractNavigation($: cheerio.CheerioAPI, selector: string) {
  const nav = $(selector).first();
  const links: any[] = [];
  
  nav.find("a").each((_, el) => {
    links.push({
      label: $(el).text().trim(),
      url: $(el).attr("href"),
    });
  });
  
  return links;
}

function extractSections($: cheerio.CheerioAPI) {
  const sections: any[] = [];
  
  $("section, .section, [class*='section']").each((_, el) => {
    const $section = $(el);
    sections.push({
      classes: $section.attr("class"),
      headings: $section.find("h1, h2, h3").map((_, h) => $(h).text()).get(),
      hasImages: $section.find("img").length > 0,
      hasCta: $section.find("a.button, .btn, .cta").length > 0,
    });
  });
  
  return sections;
}

async function saveScrapingResults(data: any) {
  // Database save implementation
}
```

---

## 7. Image Generation Workflow

### 7.1 DALL-E Integration

```typescript
// services/dalle-service.ts
import axios from "axios";
import sharp from "sharp";
import { dalleConfig } from "../config/langchain.config";

export interface DalleGenerationParams {
  prompt: string;
  size: "1024x1024" | "1792x1024" | "1024x1792";
  quality?: "standard" | "hd";
  style?: "vivid" | "natural";
}

export async function generateDalleImage(params: DalleGenerationParams): Promise<string> {
  const { prompt, size, quality = "standard", style = "vivid" } = params;
  
  try {
    // Call DALL-E API
    const response = await axios.post(
      `${dalleConfig.baseURL}/images/generations`,
      {
        model: "dall-e-3",
        prompt,
        n: 1,
        size,
        quality,
        style,
      },
      {
        headers: {
          "Authorization": `Bearer ${dalleConfig.apiKey}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    const imageData = response.data.data[0];
    const tempUrl = imageData.url; // Temporary URL (expires in ~1 hour)
    const revisedPrompt = imageData.revised_prompt;
    
    // Download image immediately
    const imageBuffer = await downloadImage(tempUrl);
    
    // Optimize for web
    const optimizedBuffer = await optimizeImage(imageBuffer);
    
    // Upload to CDN
    const permanentUrl = await uploadToCdn(optimizedBuffer, {
      prompt,
      revisedPrompt,
      size,
    });
    
    // Save metadata to database
    await saveImageMetadata({
      url: permanentUrl,
      prompt,
      revisedPrompt,
      size,
      quality,
    });
    
    return permanentUrl;
  } catch (error) {
    console.error("DALL-E generation failed:", error);
    throw new Error(`Image generation failed: ${error.message}`);
  }
}

async function downloadImage(url: string): Promise<Buffer> {
  const response = await axios.get(url, {
    responseType: "arraybuffer",
  });
  return Buffer.from(response.data);
}

async function optimizeImage(buffer: Buffer): Promise<Buffer> {
  // Optimize using sharp
  return await sharp(buffer)
    .jpeg({ quality: 85, progressive: true })
    .toBuffer();
}

async function uploadToCdn(buffer: Buffer, metadata: any): Promise<string> {
  // Upload to CDN (S3, Cloudinary, etc.)
  // Return permanent URL
  const filename = `generated-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.jpg`;
  
  // Mock implementation
  return `https://cdn.universell.com/images/${filename}`;
}

async function saveImageMetadata(data: any) {
  // Save to database
}
```

---

## 8. Prompt Templates

### 8.1 Centralized Prompt Management

```typescript
// prompts/index.ts
import { PromptTemplate, ChatPromptTemplate } from "@langchain/core/prompts";

export const prompts = {
  // Chat prompts
  chatDesignConsultant: ChatPromptTemplate.fromMessages([
    ["system", `You are FastShop AI, an expert website design consultant helping users create their perfect online store.

CONTEXT:
- Business Name: {businessName}
- Description: {businessDescription}
- Brand Colors: {brandColors}
- Design Style: {designStyles}
- Brand Tone: {brandTones}

CAPABILITIES:
1. Help users refine their brand identity
2. Suggest color palettes based on industry
3. Recommend page structures
4. Generate content prompts

Keep responses concise (2-3 sentences). Use encouraging tone.`],
    ["placeholder", "{conversationHistory}"],
    ["human", "{userMessage}"],
  ]),
  
  // Page generation prompts
  pageGeneration: PromptTemplate.fromTemplate(`You are FastShop Page Generator, an AI that creates complete website page structures using REAL merchant data.

MERCHANT DATA:
{merchantData}

INVENTORY DATA:
{inventoryData}

BRAND VAULT:
{brandVault}

PAGE TYPE: {pageType}

{customInstructions}

Generate a complete page structure with sections, content, and schema markup.
Return ONLY valid JSON matching the page structure schema.`),
  
  // Structure analysis
  structureAnalysis: PromptTemplate.fromTemplate(`Analyze this website structure and extract a normalized format:

{domData}

Return JSON with:
- recommended_pages: array of page objects
- navigation_structure: header and footer menus
- content_patterns: array of patterns

Return ONLY valid JSON.`),
  
  // Design analysis
  designAnalysis: PromptTemplate.fromTemplate(`Extract design tokens from this data:

{assets}

Return JSON with:
- color_palette: primary, secondary, accent colors
- typography: font families
- design_style: style keywords
- component_patterns: UI patterns

Return ONLY valid JSON.`),
  
  // Content refinement
  contentRefinement: PromptTemplate.fromTemplate(`Refine this content based on user feedback:

Current Content:
{currentContent}

User Feedback:
{userFeedback}

Brand Voice: {brandVoice}

Generate improved content that addresses the feedback while maintaining brand voice.`),
  
  // Image prompts
  heroImage: PromptTemplate.fromTemplate(`Professional hero image for {businessName}, a {businessDescription}. {styleDescriptors} aesthetic, {brandTones} mood. High-quality commercial photography style. No text or logos in the image.`),
  
  productImage: PromptTemplate.fromTemplate(`Product photography of {productName} for {businessName}. Clean {styleDescriptors} aesthetic, studio lighting, professional e-commerce style, white or neutral background. No text or watermarks.`),
};
```

---

## 9. Memory & Context Management

### 9.1 Conversation Memory

```typescript
// memory/conversation-memory.ts
import { BufferMemory, ConversationSummaryMemory } from "langchain/memory";
import { ChatOpenAI } from "@langchain/openai";

export class FastShopMemory {
  private bufferMemory: BufferMemory;
  private summaryMemory: ConversationSummaryMemory;
  
  constructor() {
    this.bufferMemory = new BufferMemory({
      returnMessages: true,
      memoryKey: "conversationHistory",
      inputKey: "input",
      outputKey: "output",
    });
    
    this.summaryMemory = new ConversationSummaryMemory({
      llm: new ChatOpenAI({ modelName: "gpt-4o-mini", temperature: 0 }),
      returnMessages: true,
      memoryKey: "conversationSummary",
    });
  }
  
  async saveContext(input: string, output: string) {
    await this.bufferMemory.saveContext({ input }, { output });
    await this.summaryMemory.saveContext({ input }, { output });
  }
  
  async loadMemoryVariables() {
    const buffer = await this.bufferMemory.loadMemoryVariables({});
    const summary = await this.summaryMemory.loadMemoryVariables({});
    
    return {
      ...buffer,
      ...summary,
    };
  }
  
  async clear() {
    await this.bufferMemory.clear();
    await this.summaryMemory.clear();
  }
}
```

### 9.2 Context Persistence

```typescript
// memory/checkpointer.ts
import { SqliteSaver } from "@langchain/langgraph-checkpoint-sqlite";

// For development: SQLite checkpointer
export const sqliteCheckpointer = SqliteSaver.fromConnString("fastshop-checkpoints.db");

// For production: PostgreSQL checkpointer
import { PostgresSaver } from "@langchain/langgraph-checkpoint-postgres";

export const postgresCheckpointer = PostgresSaver.fromConnString(
  process.env.DATABASE_URL!
);

// Usage in graphs
export const checkpointer = process.env.NODE_ENV === "production" 
  ? postgresCheckpointer 
  : sqliteCheckpointer;
```

---

## 10. Error Handling & Retries

### 10.1 Retry Logic

```typescript
// utils/retry.ts
import { RunnableRetry } from "@langchain/core/runnables";

export function withRetry<T extends Runnable>(
  runnable: T,
  options: {
    maxRetries?: number;
    backoff?: number;
  } = {}
) {
  return RunnableRetry.from({
    bound: runnable,
    maxAttemptNumber: options.maxRetries || 3,
    onFailedAttempt: (error, attemptNumber) => {
      console.error(`Attempt ${attemptNumber} failed:`, error.message);
      
      // Exponential backoff
      const delay = (options.backoff || 1000) * Math.pow(2, attemptNumber - 1);
      return new Promise(resolve => setTimeout(resolve, delay));
    },
  });
}
```

### 10.2 Error Handling in Nodes

```typescript
// Example error handling pattern
export async function nodeWithErrorHandling(state: any) {
  try {
    // Node logic
    const result = await performOperation();
    
    return {
      ...state,
      result,
      status: "success",
    };
  } catch (error) {
    console.error("Node failed:", error);
    
    // Check if retryable
    if (isRetryableError(error)) {
      return {
        ...state,
        status: "retry",
        retryCount: (state.retryCount || 0) + 1,
      };
    }
    
    // Fatal error
    return {
      ...state,
      status: "error",
      error: error.message,
    };
  }
}

function isRetryableError(error: any): boolean {
  // Retry on rate limits, timeouts, network errors
  return (
    error.message.includes("rate limit") ||
    error.message.includes("timeout") ||
    error.code === "ECONNRESET"
  );
}
```

---

## 11. Implementation Examples

### 11.1 Complete Onboarding Flow

```typescript
// api/routes/onboarding.ts
import { compiledChatGraph } from "../../graphs/ai-chat-graph";
import { compiledPageGenGraph } from "../../graphs/page-generation-graph";

export async function startOnboarding(req, res) {
  const { userId, businessInfo } = req.body;
  
  // Initialize state
  const initialState = {
    sessionId: generateSessionId(),
    userId,
    siteId: undefined,
    currentStep: "welcome",
    businessInfo,
    conversationHistory: [],
    generatedPages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    errors: [],
  };
  
  // Create site
  const site = await createSite({
    userId,
    name: businessInfo.name,
    status: "draft",
  });
  
  initialState.siteId = site.id;
  
  // Save initial state
  await saveOnboardingState(initialState);
  
  return res.json({
    sessionId: initialState.sessionId,
    siteId: site.id,
    currentStep: "brand-vault",
  });
}

export async function chatMessage(req, res) {
  const { sessionId, message } = req.body;
  
  // Load state
  const state = await loadOnboardingState(sessionId);
  
  // Add user message
  state.conversationHistory.push({
    role: "user",
    content: message,
    timestamp: new Date().toISOString(),
  });
  
  // Run chat graph
  const result = await compiledChatGraph.invoke(state, {
    configurable: {
      thread_id: sessionId,
    },
  });
  
  // Save updated state
  await saveOnboardingState(result);
  
  // Return response
  const lastMessage = result.conversationHistory.slice(-1)[0];
  return res.json({
    message: lastMessage.content,
    currentStep: result.currentStep,
    metadata: {
      brandVault: result.brandVault,
      shopType: result.shopType,
    },
  });
}

export async function generatePages(req, res) {
  const { sessionId } = req.body;
  
  // Load state
  const state = await loadOnboardingState(sessionId);
  
  // Generate pages in parallel
  const pagePromises = state.generatedPages.map(async (page) => {
    const pageGenState = {
      siteId: state.siteId,
      pageType: page.pageType,
      customPrompt: page.customPrompt,
      merchantData: await fetchMerchantData(state.siteId),
      inventoryData: await fetchInventoryData(state.siteId),
      brandVault: state.brandVault,
      status: "pending",
    };
    
    // Run page generation graph
    const result = await compiledPageGenGraph.invoke(pageGenState);
    
    return result.finalPage;
  });
  
  const generatedPages = await Promise.all(pagePromises);
  
  return res.json({
    success: true,
    pages: generatedPages,
  });
}
```

### 11.2 Real-time Progress Tracking

```typescript
// api/routes/progress.ts
import { EventEmitter } from "events";

const progressEmitters = new Map<string, EventEmitter>();

export async function generatePagesWithProgress(req, res) {
  const { sessionId } = req.body;
  const state = await loadOnboardingState(sessionId);
  
  // Create event emitter for this session
  const emitter = new EventEmitter();
  progressEmitters.set(sessionId, emitter);
  
  // Start generation in background
  (async () => {
    for (const [index, page] of state.generatedPages.entries()) {
      emitter.emit("progress", {
        current: index + 1,
        total: state.generatedPages.length,
        page: page.pageType,
        status: "generating",
      });
      
      try {
        const result = await compiledPageGenGraph.invoke({
          siteId: state.siteId,
          pageType: page.pageType,
          // ... other params
        });
        
        emitter.emit("progress", {
          current: index + 1,
          total: state.generatedPages.length,
          page: page.pageType,
          status: "complete",
          data: result.finalPage,
        });
      } catch (error) {
        emitter.emit("progress", {
          current: index + 1,
          total: state.generatedPages.length,
          page: page.pageType,
          status: "error",
          error: error.message,
        });
      }
    }
    
    emitter.emit("complete");
    progressEmitters.delete(sessionId);
  })();
  
  return res.json({ success: true });
}

export function subscribeProgress(req, res) {
  const { sessionId } = req.params;
  const emitter = progressEmitters.get(sessionId);
  
  if (!emitter) {
    return res.status(404).json({ error: "Session not found" });
  }
  
  // Server-sent events
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  
  const onProgress = (data: any) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };
  
  const onComplete = () => {
    res.write(`data: ${JSON.stringify({ status: "complete" })}\n\n`);
    res.end();
  };
  
  emitter.on("progress", onProgress);
  emitter.on("complete", onComplete);
  
  req.on("close", () => {
    emitter.off("progress", onProgress);
    emitter.off("complete", onComplete);
  });
}
```

---

## 12. Deployment Architecture

### 12.1 Production Setup

```typescript
// deployment/production.ts
import { Queue, Worker } from "bullmq";
import Redis from "ioredis";

// Redis connection for job queues
const redis = new Redis(process.env.REDIS_URL!);

// Job queues
export const pageGenerationQueue = new Queue("page-generation", {
  connection: redis,
});

export const scrapingQueue = new Queue("scraping", {
  connection: redis,
});

export const imageGenerationQueue = new Queue("image-generation", {
  connection: redis,
});

// Workers
const pageGenWorker = new Worker(
  "page-generation",
  async (job) => {
    const { siteId, pageType, ...params } = job.data;
    
    const result = await compiledPageGenGraph.invoke({
      siteId,
      pageType,
      ...params,
    });
    
    return result.finalPage;
  },
  {
    connection: redis,
    concurrency: 5,
  }
);

const scrapingWorker = new Worker(
  "scraping",
  async (job) => {
    const { jobId, url, siteId } = job.data;
    
    const result = await compiledScrapingGraph.invoke({
      jobId,
      url,
      siteId,
    });
    
    return result;
  },
  {
    connection: redis,
    concurrency: 2, // Limit concurrent scraping
  }
);

// Error handling
pageGenWorker.on("failed", (job, error) => {
  console.error(`Page generation failed for job ${job?.id}:`, error);
});

scrapingWorker.on("failed", (job, error) => {
  console.error(`Scraping failed for job ${job?.id}:`, error);
});
```

### 12.2 Monitoring & Logging

```typescript
// monitoring/langsmith.ts
import { Client } from "langsmith";

export const langsmithClient = new Client({
  apiKey: process.env.LANGSMITH_API_KEY,
});

// Trace graph executions
export async function traceGraphExecution(
  graphName: string,
  input: any,
  execution: () => Promise<any>
) {
  const runId = await langsmithClient.createRun({
    name: graphName,
    run_type: "chain",
    inputs: input,
  });
  
  try {
    const output = await execution();
    
    await langsmithClient.updateRun(runId, {
      outputs: output,
      end_time: Date.now(),
    });
    
    return output;
  } catch (error) {
    await langsmithClient.updateRun(runId, {
      error: error.message,
      end_time: Date.now(),
    });
    
    throw error;
  }
}
```

### 12.3 Environment Configuration

```bash
# .env.production
NODE_ENV=production

# OpenAI
OPENAI_API_KEY=sk-...

# Database
DATABASE_URL=postgresql://...

# Redis
REDIS_URL=redis://...

# LangSmith (monitoring)
LANGSMITH_API_KEY=...
LANGSMITH_PROJECT=fastshop-production

# CDN
CDN_URL=https://cdn.universell.com
CDN_API_KEY=...

# Rate limiting
RATE_LIMIT_PER_MINUTE=60
DALLE_RATE_LIMIT_PER_MINUTE=50
```

---

## Appendix: Quick Reference

### LangGraph Key Concepts

```typescript
// State Graph
const graph = new StateGraph(StateAnnotation)
  .addNode("nodeName", nodeFunction)
  .addEdge("from", "to")
  .addConditionalEdges("node", routerFunc, mapping)
  .compile({ checkpointer });

// State Annotation
const State = Annotation.Root({
  field: Annotation<Type>,
});

// Node function
async function myNode(state: StateType) {
  return { ...state, updated: "value" };
}

// Conditional routing
function router(state: StateType): string {
  return state.condition ? "pathA" : "pathB";
}
```

### Common Patterns

```typescript
// Parallel execution
.addNode("parallel", async (state) => {
  const [result1, result2] = await Promise.all([
    operation1(),
    operation2(),
  ]);
  return { ...state, result1, result2 };
})

// Error recovery
.addConditionalEdges(
  "operation",
  (state) => state.error ? "retry" : "continue",
  { "retry": "operation", "continue": "next" }
)

// Human-in-the-loop
.addNode("humanReview", async (state) => {
  // Wait for human input
  const approval = await waitForApproval(state.id);
  return { ...state, approved: approval };
})
```

---

**End of LangGraph & LangChain Implementation Document**
