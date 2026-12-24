import facts from "./protocol-facts.json" with { type: "json" };

/** The one version of all three SDKs. */
export const SDK_VERSION = facts.sdk.version;
export const CLI_VERSION = facts.cli.version;
export const DEFAULT_RELAY_URL = "https://relay.aceprotocol.org";
/** Host part of handle addresses at the default relay: `@name@RELAY_HOST`. */
export const RELAY_HOST = new URL(DEFAULT_RELAY_URL).host;

export const INSTALL = {
  sdkTs: "npm install @ace-protocol/sdk",
  sdkPy: "pip install ace-sdk",
  sdkSwift: `.package(url: "https://github.com/aceprotocol/ace-sdk-swift.git", from: "${SDK_VERSION}")`,
  cli: "npm install -g @ace-protocol/cli",
  mcp: "npx -y @ace-protocol/cli mcp",
  skill: "npx skills add aceprotocol/ace-skill",
} as const;
