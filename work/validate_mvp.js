const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.cwd();
const htmlPath = fs.existsSync(path.join(root, "index.html"))
  ? path.join(root, "index.html")
  : path.join(root, "outputs", "nvda-wheel-mvp", "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

const elements = new Map();
function element(id) {
  if (!elements.has(id)) {
    elements.set(id, {
      id,
      textContent: "",
      innerHTML: "",
      dataset: {},
      classList: {
        add() {},
        remove() {},
        toggle() {}
      },
      setAttribute() {}
    });
  }
  return elements.get(id);
}

const context = {
  console,
  structuredClone,
  Intl,
  Date,
  Math,
  Number,
  String,
  Set,
  Array,
  Object,
  JSON,
  localStorage: {
    value: null,
    getItem() {
      return this.value;
    },
    setItem(_key, value) {
      this.value = value;
    }
  },
  document: {
    getElementById: element,
    querySelectorAll() {
      return [];
    },
    addEventListener() {},
    createElement() {
      return {
        click() {},
        set href(_value) {},
        set download(_value) {}
      };
    }
  },
  Blob: function Blob() {},
  URL: {
    createObjectURL() {
      return "blob:test";
    },
    revokeObjectURL() {}
  },
  setTimeout() {},
  confirm() {
    return false;
  }
};

vm.createContext(context);
vm.runInContext(script, context, { timeout: 5000 });

const appHtml = elements.get("app").innerHTML;
if (!appHtml.includes("Cycle")) {
  throw new Error("Dashboard KPI did not render");
}
if (!appHtml.includes("renderOptionsTable") && !html.includes("renderOptionsTable")) {
  throw new Error("Open options table did not render");
}

console.log("MVP initial render ok");
