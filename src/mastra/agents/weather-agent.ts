import { google } from "@ai-sdk/google";
import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";

const providerOptions = {
  google: {
    safetySettings: [
      {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
      {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
      {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
      {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
      },
    ],
    responseModalities: ["TEXT", "IMAGE"],
  },
};

export const weatherAgent = new Agent({
  name: "Weather Agent",
  instructions: `You are a helpful assistant`,
  model: google("gemini-2.5-flash-image-preview"),
  memory: new Memory({
    storage: new LibSQLStore({
      url: "file:../../mastra.db",
    }),
  }),

  defaultGenerateOptions: {
    temperature: 1,
    toolChoice: "none",
    providerOptions,
  },
  defaultStreamOptions: {
    temperature: 1,
    toolChoice: "none",
    providerOptions,
  },
});
