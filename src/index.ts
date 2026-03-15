import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class CachePlugin extends BasePlugin {
  name = "cache";
  version = "2.0.0";
  description = "Shared caching capability plugin for Phantasy runtimes.";

  protected displayName = "Cache";
  protected category = "infrastructure";
  protected tags = ["cache","performance","infrastructure","runtime"];
  protected permissions = [];
  protected workspace = "operations" as const;
  protected extensionKind = "capability" as const;
  protected adminSurface =   {
    "tabId": "cache",
    "label": "Cache",
    "section": "operations",
    "workspace": "operations",
    "kind": "generic",
    "keywords": [
      "cache",
      "performance",
      "infrastructure",
      "runtime"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default CachePlugin;
