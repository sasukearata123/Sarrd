function updatePreview(iframe, html) {
    const blob = new Blob([html], { type: "text/html" });
    iframe.src = URL.createObjectURL(blob);
}
