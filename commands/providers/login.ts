import { Command } from "commander";
import { login } from "../../config/config";

export const loginCommand = new Command("login")
  .description("Lets user login into the provider (use it as default)")
  .option(
    "-p, --provider <providerName>",
    "Name of the provider (gemini, claude etc)",
    "",
  )
  .option("-a, --api_key <apiKey>", "Your api key", "")
  .action((options) => {
    if (!options.api_key || !options.provider) {
      return console.log("enter all info");
    }
    login(options.provider, options.api_key);
    console.log("logging into " + options.provider);
  });
