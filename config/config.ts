import fs from "fs";
import path from "path";

type UserModel = {
  provider: string;
  token: string;
};
type Models = {
  provider: string;
  models: string[];
};

const DB_PATH = path.join(__dirname, "db.json");

let usermodels: UserModel[] = [];
let selectedProvider: string = "";
let selectedModel: string = "";
let selectedModelToken: string = "";
type Message = {
  role: "user" | "assistant" | "tool";
  content: string;
};

export let history: Message[] = [];

export function readDb() {
  try {
    const data = JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
    usermodels = data.usermodels || [];
    selectedProvider = data.selectedProvider || "";
    selectedModel = data.selectedModel || "";
    selectedModelToken = data.selectedModelToken || "";
    history = data.history || [];
  } catch (error) {
    usermodels = [];
    selectedProvider = "";
    selectedModel = "";
    selectedModelToken = "";
    history = [];
    writeDb();
  }
}

export function getHistoryPrompt() {
  readDb();

  return history
    .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
    .join("\n\n");
}

export function addHistory(
  role: "user" | "assistant" | "tool",
  content: string,
) {
  readDb();
  history.push({
    role,
    content,
  });
  writeDb();
}

function writeDb() {
  const data = {
    usermodels,
    selectedProvider,
    selectedModel,
    selectedModelToken,
    history,
  };
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

export const providers: Models[] = [
  {
    provider: "gemini",
    models: ["gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-2.5-pro"],
  },
  {
    provider: "openai",
    models: ["gpt-5", "gpt-5-mini"],
  },
  {
    provider: "anthropic",
    models: ["claude-opus-4", "claude-sonnet-4"],
  },
  {
    provider: "xai",
    models: ["grok-4", "grok-4-fast"],
  },
];

export function login(provider: string, token: string) {
  usermodels.push({
    provider,
    token,
  });
  writeDb();
}

export function logout(provider: string) {
  readDb();
  usermodels = usermodels.filter((user) => user.provider !== provider);

  if (selectedProvider === provider) {
    selectedProvider = "";
    selectedModel = "";
    selectedModelToken = "";
  }

  writeDb();
}

export function selectProvider(provider: string, selectedmodel: string) {
  readDb();
  const model = usermodels.find((user) => user.provider === provider);
  if (!model) {
    return console.log("provider not found");
  }
  selectedProvider = model.provider;
  selectedModelToken = model.token;
  selectedModel = selectedmodel;
  writeDb();
}

export function gettoken() {
  readDb();
  return selectedModelToken;
}
