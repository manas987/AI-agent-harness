import { Command } from "commander";
import { logout } from "../../config/config";

export const logoutCommand = new Command("logout")
  .description("Lets user logout from the provider")
  .option(
    "-p, --provider <providerName>",
    "Name of the provider (gemini, claude etc)",
    "",
  )
  .action((options) => {
    logout(options.provider);
    console.log("logging out for provider " + options.providerName);
  });
