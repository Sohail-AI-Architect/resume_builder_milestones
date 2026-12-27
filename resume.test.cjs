const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");

test("preview treats punctuation literally and restores the same local record", () => {
  const nodes = {};
  const actions = {};
  const get = id => nodes[id] ??= {
    style: {}, children: [], value: "",
    addEventListener(name, fn) { actions[name] = fn; },
    replaceChildren() { this.children = []; },
    append(node) { this.children.push(node); },
    set innerHTML(value) { throw Error("Unexpected markup " + value); }
  };
  const window = { ...get("window"), location: { href: "https://example.invalid/milestone5/index.html" } };
  const records = new Map();
  const localStorage = { setItem: records.set.bind(records), getItem: records.get.bind(records) };
  vm.runInNewContext(fs.readFileSync("milestone5/script.js", "utf8"), {
    window, URL, localStorage, document: { getElementById: get, createElement: () => ({}) }
  });
  const sample = "<b>R&D's sample</b>";
  get("name").value = sample;
  get("username").value = "A + B & C";
  actions.submit({ preventDefault() {} });
  assert.ok(get("resume-display").children.some(node => node.textContent === sample));
  window.location.href = get("shareable-link").href;
  assert.equal(new URL(window.location.href).pathname, "/milestone5/index.html");
  get("name").value = "";
  actions.DOMContentLoaded();
  assert.equal(get("name").value, sample);
});
