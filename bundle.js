(function () {
  var out = [];
  function rec(k, v) { out.push(k + ": " + v); document.body.textContent = out.join("\n"); }
  document.body.style.cssText = "font:12px monospace;white-space:pre-wrap;padding:8px";
  rec("origin", location.origin);
  rec("href", location.href.slice(0, 120));
  rec("referrer", document.referrer || "(none)");
  try { rec("ancestorOrigins", (location.ancestorOrigins && location.ancestorOrigins.length) ? [].slice.call(location.ancestorOrigins).join(",") : "(none)"); } catch (e) { rec("ancestorOrigins", "ERR " + e.message); }
  rec("inIframe", window.top !== window.self);
  try { rec("parentOrigin", window.parent.location.origin); } catch (e) { rec("parentOrigin", "BLOCKED " + e.name); }
  try { rec("topDocumentAccess", !!window.top.document); } catch (e) { rec("topDocumentAccess", "BLOCKED " + e.name); }
  try { rec("cookie", document.cookie || "(empty)"); } catch (e) { rec("cookie", "ERR " + e.message); }
  try { rec("localStorage", String(localStorage.length)); } catch (e) { rec("localStorage", "BLOCKED " + e.name); }
  window.addEventListener("message", function (e) { rec("msg from", e.origin + " :: " + String(e.data).slice(0, 160)); });
  try { window.parent.postMessage({ type: "probe", hello: "from app" }, "*"); } catch (e) {}
})();
