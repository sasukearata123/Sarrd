function renderTemplate(html, data) {
    return html.replace(/{{\s*(\w+)\s*}}/g, (_, key) => data[key] || "");
}
