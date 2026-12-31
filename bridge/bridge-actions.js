// The read actions AgentLint shares with other agent sites, through its action bridge.
// The bridge manifest loads this module in a hidden frame on AgentLint's origin, which
// has no audit page. Each action has the name of the page's own action, so the network's
// instructions fit both. Only the names in the manifest's actions.agentTools reach a
// partner's agents.
import { auditSite } from "../src/audit.js";

/**
 * Shares one read with other sites that call AgentLint's network: a conformance audit
 * of one public address. The audit only reads public files. It changes nothing.
 */
class BridgeActions {
  /**
   * Every site may call this read. It returns the same public report the AgentLint page
   * shows, and reads no visitor data.
   */
  static CALLERS = ["*"];

  /**
   * Register the shared read with the bridge's registry.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.auditSiteAction());
  }

  /**
   * Describe the shared read of one site's public agent files.
   *
   * :return: The action definition.
   */
  static auditSiteAction() {
    return {
      name: "audit_site",
      description:
        "Fetch the public agent files of one site in the visitor's browser and check them against the Worldwide Agentic Web MVP profile. Returns the plain-text report. Read only: changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {
          url: {
            type: "string",
            description: "A site base URL or a peer-network URL, starting with https://.",
          },
        },
        required: ["url"],
        additionalProperties: false,
      },
      execute: BridgeActions.audit,
    };
  }

  /**
   * Run the audit with the site's own code and return its plain-text report.
   *
   * :param args: The validated arguments with one url.
   * :return: A promise of the plain-text report.
   */
  static async audit(args) {
    const report = await auditSite(args.url, { origin: location.origin });
    return report.text;
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
