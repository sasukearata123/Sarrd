function downloadHTML(html) {
    const blob = new Blob([html], { type: "text/html" });
    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "index.html";
    a.click();
}
