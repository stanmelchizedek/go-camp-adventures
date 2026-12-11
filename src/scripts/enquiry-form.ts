// Shared behaviour for every enquiry form on the site (contact page, trip modal, build-a-trip).
// A form opts in with `data-enquiry-form`. It must sit inside an element with `data-enquiry-root`
// that also holds the thank-you panel (`data-success`). `action` is the form service address;
// with no action, the visitor's email app opens with the enquiry filled in.

const humanise = (key: string) => key.replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());

export function initEnquiryForms(): void {
  document.querySelectorAll<HTMLFormElement>("form[data-enquiry-form]").forEach(init);
}

/** Put a form back to its starting state (used when the modal is reopened after sending) */
export function resetEnquiryForm(form: HTMLFormElement): void {
  const root = form.closest<HTMLElement>("[data-enquiry-root]");
  form.reset();
  form.hidden = false;
  root?.querySelector<HTMLElement>("[data-success]")?.setAttribute("hidden", "");
  form.querySelector<HTMLElement>("[data-error]")?.setAttribute("hidden", "");
  form.querySelector<HTMLElement>("[data-note]")?.setAttribute("hidden", "");
}

function init(form: HTMLFormElement): void {
  if (form.dataset.ready) return;
  form.dataset.ready = "true";

  const root = form.closest<HTMLElement>("[data-enquiry-root]") ?? form.parentElement ?? form;
  const error = form.querySelector<HTMLElement>("[data-error]");
  const note = form.querySelector<HTMLElement>("[data-note]");
  const success = root.querySelector<HTMLElement>("[data-success]");
  const submit = form.querySelector<HTMLButtonElement>("button[type=submit]");

  const showSuccess = () => {
    const name = String(new FormData(form).get("name") ?? "").trim().split(" ")[0];
    const nameEl = success?.querySelector<HTMLElement>("[data-success-name]");
    if (nameEl) nameEl.textContent = name ? `, ${name}` : "";
    form.hidden = true;
    if (success) {
      success.hidden = false;
      success.focus();
    }
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // the browser has already checked the required fields
    if (error) error.hidden = true;
    if (note) note.hidden = true;
    const data = new FormData(form);

    // Bots fill the hidden field: pretend it worked and send nothing
    if (data.get("_gotcha")) return showSuccess();

    const endpoint = form.getAttribute("action");

    if (!endpoint) {
      // No form service connected yet: open the visitor's email app with the enquiry filled in
      const lines: string[] = [];
      for (const key of new Set(data.keys())) {
        if (key.startsWith("_") || key === "message") continue;
        const values = data.getAll(key).map(String).filter(Boolean);
        if (values.length) lines.push(`${humanise(key)}: ${values.join(", ")}`);
      }
      lines.push("", String(data.get("message") ?? ""));
      const to = form.dataset.fallbackEmail ?? "";
      const subject = String(data.get("_subject") ?? "Enquiry");
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      if (note) {
        note.textContent = (form.dataset.msgEmailNote ?? "Your email app should open with your enquiry ready to send. If it doesn't, email us at {email}.").replace("{email}", to);
        note.hidden = false;
      }
      return;
    }

    if (submit) submit.disabled = true;
    const original = submit?.textContent ?? "";
    if (submit) submit.textContent = form.dataset.msgSending ?? "Sending...";
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      showSuccess();
    } catch {
      if (error) error.hidden = false;
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = original;
      }
    }
  });
}
