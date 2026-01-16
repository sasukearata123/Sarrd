function renderForm(container, schema, state, onChange) {
    container.innerHTML = "";

    schema.fields.forEach(field => {
        const label = document.createElement("label");
        label.textContent = field.label;

        let input;
        if (field.type === "textarea") {
            input = document.createElement("textarea");
        } else {
            input = document.createElement("input");
            input.type = field.type || "text"; // Default to text
        }

        // Initialize value if exists in state
        if (state[field.id]) {
            input.value = state[field.id];
        } else if (field.default) {
            input.value = field.default;
            state[field.id] = field.default; // Update state with default
        }

        input.oninput = () => {
            state[field.id] = input.value;
            onChange();
        };

        container.appendChild(label);
        container.appendChild(input);
    });
}
