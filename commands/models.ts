import { Command } from "commander";
import { providers } from "../config/config";

export const modelsCommand = new Command("models")
  .description("Returns all the supported models")
  .option("-m, --model <modelName>", "name of the model", "all")
  .action((options) => {
    console.log("Listing models...");

    console.log("\n");
    let temps = providers;
    for (let temp of temps) {
      console.log("provider:");
      console.log(temp.provider);
      console.log("modules");
      for (let model of temp.models) console.log(model);
      console.log("\n");
    }
    console.log(options);
  });
