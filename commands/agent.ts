import { Command } from "commander";
import { GoogleGenAI, Type } from "@google/genai";
import type { FunctionDeclaration } from "@google/genai";
import fs from "fs/promises";
import { addHistory, getHistoryPrompt, gettoken } from "../config/config";
const token = gettoken();
const ai = new GoogleGenAI({
  apiKey: token,
});

async function readFile(path: string) {
  return await fs.readFile(path, "utf-8");
}
async function writeFile(path: string, content: string) {
  await fs.writeFile(path, content);
  return "file written sucessfully";
}
async function listFile(path: string = ".") {
  return await fs.readdir(path);
}

const tools: FunctionDeclaration[] = [
  {
    name: "readFile",
    description: "Read a file",
    parameters: {
      type: Type.OBJECT,
      properties: {
        path: {
          type: Type.STRING,
        },
      },
      required: ["path"],
    },
  },
  {
    name: "writeFile",
    description: "Write a file",
    parameters: {
      type: Type.OBJECT,
      properties: {
        path: {
          type: Type.STRING,
        },
        content: {
          type: Type.STRING,
        },
      },
      required: ["path", "content"],
    },
  },
  {
    name: "listFile",
    description: "List all files",
    parameters: {
      type: Type.OBJECT,
      properties: {
        path: {
          type: Type.STRING,
        },
      },
      required: ["path"],
    },
  },
];

async function main(input: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: input,
    config: {
      tools: [
        {
          functionDeclarations: tools,
        },
      ],
    },
  });
  return response;
}

export const agentCommand = new Command("agent")
  .description("Runs the agent")
  .option("-p, --prompt <prompt>", "prompt", "")
  .action(async (options) => {
    addHistory("user", options.prompt);

    let response = await main(getHistoryPrompt());

    while (true) {
      let result;

      if (response.functionCalls && response.functionCalls.length > 0) {
        const call = response.functionCalls[0];
        if (call?.name == "readFile") {
          result = await readFile(call.args!.path as string);
        } else if (call?.name == "writeFile") {
          result = await writeFile(
            call.args!.path as string,
            call.args!.content as string,
          );
        } else if (call?.name == "listFile") {
          result = await listFile(call.args!.path as string);
        }

        addHistory("tool", JSON.stringify(result));
      } else {
        addHistory("assistant", response.text!);

        console.log(response.text);
        break;
      }

      response = await main(getHistoryPrompt());
    }
  });
