// Registry to hold loaded templates
window.LOADED_TEMPLATES = {};

// Function for templates to call to register themselves
window.registerTemplate = function (id, data) {
    window.LOADED_TEMPLATES[id] = data;
};

async function loadTemplate(templateId) {
    // If already loaded, return it
    if (window.LOADED_TEMPLATES[templateId]) {
        return window.LOADED_TEMPLATES[templateId];
    }

    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `./core/templates/${templateId}/template.js`;

        script.onload = () => {
            if (window.LOADED_TEMPLATES[templateId]) {
                resolve(window.LOADED_TEMPLATES[templateId]);
            } else {
                reject(new Error(`Template ${templateId} loaded but not registered.`));
            }
        };

        script.onerror = () => {
            reject(new Error(`Failed to load template script for ${templateId}`));
        };

        document.body.appendChild(script);
    });
}
