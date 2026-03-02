export type FallbackEntry = {
  providers: string[];
  model: string;
  variant?: string; // Entry-specific variant (e.g., GPT→high, Opus→max)
};

export type ModelRequirement = {
  fallbackChain: FallbackEntry[];
  variant?: string; // Default variant (used when entry doesn't specify one)
  requiresModel?: string; // If set, only activates when this model is available (fuzzy match)
  requiresAnyModel?: boolean; // If true, requires at least ONE model in fallbackChain to be available (or empty availability treated as unavailable)
  requiresProvider?: string[]; // If set, only activates when any of these providers is connected
};

// OpenCode Go Models Configuration
// Using opencode-go/ prefix for Go subscription models
// Pricing: $10/month for Kimi K2.5, GLM-5, MiniMax M2.5

export const AGENT_MODEL_REQUIREMENTS: Record<string, ModelRequirement> = {
  sisyphus: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
    ],
    requiresAnyModel: true,
  },
  hephaestus: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
    requiresProvider: ["opencode"],
  },
  oracle: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/glm-5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  librarian: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  explore: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  "multimodal-looker": {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
    ],
  },
  prometheus: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
  },
  metis: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
  },
  momus: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
  },
  atlas: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
    ],
  },
};

export const CATEGORY_MODEL_REQUIREMENTS: Record<string, ModelRequirement> = {
  "visual-engineering": {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/glm-5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  ultrabrain: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
  },
  deep: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
  },
  artistry: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/glm-5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  quick: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  "unspecified-low": {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
    ],
  },
  "unspecified-high": {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/glm-5" },
    ],
  },
  writing: {
    fallbackChain: [
      { providers: ["opencode"], model: "opencode-go/kimi-k2.5" },
      { providers: ["opencode"], model: "opencode-go/minimax-m2.5" },
    ],
  },
};
