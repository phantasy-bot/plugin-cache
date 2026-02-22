import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UcachePlugin extends BasePlugin {
  readonly name = "cache";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "cache plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-cache",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UcachePlugin] Initialized");
  }
}

export default UcachePlugin;
