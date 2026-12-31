// Self-contained action bridge for AgentLint's published network.
//
// Other agent sites load bridge/action-bridge.html in a hidden frame on this origin,
// then ask for the reads this site shares. The message protocol is nsdeploy-actions-v1,
// the same protocol the Worldwide Agentic Web reference runtime uses. Only the reads in
// bridge-actions.js whose callerOrigins list the caller (or "*") are shared.

const PROTOCOL = "nsdeploy-actions-v1";

function checkInput(schema, args) {
  if (!schema || typeof schema !== "object") return;
  const value = args && typeof args === "object" && !Array.isArray(args) ? args : {};
  for (const key of Array.isArray(schema.required) ? schema.required : []) {
    if (!(key in value)) throw new Error(`"${key}" is required.`);
  }
  for (const [key, property] of Object.entries(schema.properties ?? {})) {
    if (!(key in value) || !property || typeof property !== "object") continue;
    if (property.type === "string" && typeof value[key] !== "string") {
      throw new Error(`"${key}" must be a string.`);
    }
  }
}

async function main() {
  const base = new URL("./", location.href).href.replace(/\/$/, "");
  const response = await fetch(`${base}/agent-manifest.json`);
  if (!response.ok) throw new Error("Cannot load the bridge manifest.");
  const manifest = await response.json();
  if (!manifest?.networks?.[0]?.name) throw new Error("The bridge manifest names no network.");
  if (manifest.actions !== undefined && manifest.actions !== null && manifest.actions.version !== 1) {
    throw new Error("Unsupported action protocol.");
  }

  const entries = [];
  const registry = { register: (definition) => entries.push(definition) };
  const modulePath = typeof manifest.actions?.module === "string" ? manifest.actions.module : "";
  if (modulePath) {
    const moduleUrl = new URL(modulePath, `${base}/`);
    if (moduleUrl.origin !== location.origin) throw new Error("Action modules must belong to this origin.");
    const module = await import(moduleUrl.href);
    if (typeof module.registerActions !== "function") throw new Error("Action modules must export registerActions.");
    await module.registerActions(registry);
  }

  const parent = window.parent !== window ? window.parent : window.opener;
  if (!parent) {
    document.body.textContent = "Open this page through an agent action.";
    return;
  }

  let connected = false;
  const announce = () => {
    if (!connected) parent.postMessage({ protocol: PROTOCOL, type: "ready" }, "*");
  };
  const timer = setInterval(announce, 250);
  announce();
  window.addEventListener("pagehide", () => clearInterval(timer), { once: true });

  window.addEventListener("message", (event) => {
    if (connected || event.source !== parent || event.origin === "null") return;
    if (event.data?.protocol !== PROTOCOL || event.data?.type !== "connect" || event.ports.length !== 1) return;
    connected = true;
    clearInterval(timer);

    const caller = event.origin;
    const port = event.ports[0];
    const allowed = entries.filter(
      (entry) =>
        entry.availability !== "local-only" &&
        Array.isArray(entry.callerOrigins) &&
        (entry.callerOrigins.includes(caller) || entry.callerOrigins.includes("*")),
    );
    let busy = false;

    port.onmessage = async ({ data }) => {
      const id = data?.id;
      if (!Number.isSafeInteger(id)) return;
      try {
        if (data.type === "catalog") {
          const value = allowed.map(({ name, description, inputSchema, outputSchema, effect, availability, slyData }) => ({
            name,
            description,
            inputSchema,
            outputSchema,
            effect,
            availability,
            slyData,
          }));
          port.postMessage({ id, ok: true, value });
          return;
        }
        if (data.type !== "execute" || busy) throw new Error("Invalid or concurrent action request.");
        const entry = allowed.find((item) => item.name === data.name);
        if (!entry) throw new Error("Action is not exposed to this caller.");
        if (entry.effect !== "read") throw new Error("This site shares read actions only.");
        checkInput(entry.inputSchema, data.args);
        busy = true;
        try {
          const value = await entry.execute(data.args ?? {}, { callerOrigin: caller });
          port.postMessage({ id, ok: true, value });
        } finally {
          busy = false;
        }
      } catch (error) {
        port.postMessage({ id, ok: false, error: String(error?.message || error) });
      }
    };
    port.start();
  });
}

main().catch((error) => {
  document.body.textContent = `Action bridge error: ${error.message}`;
});
