const root = document.getElementById("lists");

async function load() {
  const { [STORAGE_KEY]: lists = [] } = await chrome.storage.local.get(STORAGE_KEY);
  return lists;
}
const save = (lists) => chrome.storage.local.set({ [STORAGE_KEY]: lists });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  kids.forEach((k) => e.append(k));
  return e;
}

async function render() {
  const lists = await load();
  root.replaceChildren(...lists.map((list) => renderList(list, lists)));
}

function renderList(list, lists) {
  const toggle = el("input", { type: "checkbox", checked: list.enabled, title: "Enable list" });
  toggle.onchange = async () => { list.enabled = toggle.checked; await save(lists); };

  const del = el("button", { className: "link", textContent: "Delete", title: "Delete list" });
  del.onclick = async () => {
    if (!confirm(`Delete list "${list.name}"?`)) return;
    await save(lists.filter((l) => l.id !== list.id));
    render();
  };

  const err = el("div", { className: "err" });
  const input = el("input", { placeholder: "Add site (e.g. reddit.com)" });
  const form = el("form", {}, input, el("button", { textContent: "Add" }));
  form.onsubmit = async (e) => {
    e.preventDefault();
    // Allow pasting several sites at once, separated by spaces/commas/newlines.
    const parts = input.value.split(/[\s,]+/).filter(Boolean);
    const bad = [];
    for (const p of parts) {
      const d = normalizeDomain(p);
      if (!d) bad.push(p);
      else if (!list.sites.includes(d)) list.sites.push(d);
    }
    if (bad.length) { err.textContent = `Invalid: ${bad.join(", ")}`; return; }
    await save(lists);
    render();
  };

  const sites = el("ul", { className: "sites" }, ...list.sites.map((site) => {
    const rm = el("button", { className: "link", textContent: "✕", title: "Remove" });
    rm.onclick = async () => { list.sites = list.sites.filter((s) => s !== site); await save(lists); render(); };
    return el("li", {}, el("span", { textContent: site }), rm);
  }));

  return el("div", { className: "list" },
    el("div", { className: "list-head" }, toggle,
      el("strong", { textContent: list.name }),
      el("span", { className: "count", textContent: `${list.sites.length} sites` }), del),
    form, err, sites);
}

document.getElementById("new-list").onsubmit = async (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("new-list-name");
  const lists = await load();
  lists.push({ id: uid(), name: nameInput.value.trim(), enabled: true, sites: [] });
  await save(lists);
  nameInput.value = "";
  render();
};

render();
