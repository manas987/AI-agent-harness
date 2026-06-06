import { Command } from "commander";
import { selectProvider } from "../../config/config";

export const setProviderCommand = new Command("setprovider")
  .description("Lets user set the default provider")
  .option(
    "-p, --provider <providerName>",
    "Name of the provider (gemini, claude etc)",
    "",
  )
  .option("-a, --model <modelName>", "Name of the model", "")
  .action((options) => {
    selectProvider(options.provider, options.model);
    console.log("provider is  " + JSON.stringify(options));
  });
