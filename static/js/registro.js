document.addEventListener("DOMContentLoaded", () => {

    const registroForm = document.getElementById("registroForm");
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirm_password");

    const modal = document.getElementById("confirmModal");
    const confirmYes = document.getElementById("confirmYes");
    const confirmNo = document.getElementById("confirmNo");

    /* =========================
       FUNCIONES PARA MENSAJES BONITOS
    ========================= */
    const showMessage = (text, type = "error") => {
        let container = document.querySelector(".registro-msg-container");
        if (!container) {
            container = document.createElement("div");
            container.className = "registro-msg-container";
            document.body.appendChild(container);
        }

        let msgBox = document.createElement("div");
        msgBox.className = `registro-msg ${type}`;
        msgBox.textContent = text;
        container.appendChild(msgBox);

        setTimeout(() => msgBox.classList.add("show"), 50);

        setTimeout(() => {
            msgBox.classList.remove("show");
            setTimeout(() => msgBox.remove(), 500);
        }, 3000);
    };

    /* =========================
       TOGGLE PASSWORD
    ========================= */
    document.querySelectorAll(".toggle-password").forEach(icon => {
        icon.addEventListener("click", () => {
            const input = icon.parentElement.querySelector("input");
            if (!input) return;

            input.type = input.type === "password" ? "text" : "password";
            icon.textContent = input.type === "password" ? "visibility" : "visibility_off";
        });
    });

    /* =========================
       VALIDACION EN TIEMPO REAL (COLOR DE INPUT)
    ========================= */
    const validatePassword = (value) => /^(?=.*[A-Z])(?=.*\d).{6,}$/.test(value);
    const validateConfirm = (value) => value === passwordInput.value;
    const validateTelefono = (value) => /^\d{10}$/.test(value);

    passwordInput.addEventListener("input", () => {
        passwordInput.style.borderColor = validatePassword(passwordInput.value) ? "#2a9d8f" : "#e63946";
    });

    confirmInput.addEventListener("input", () => {
        confirmInput.style.borderColor = validateConfirm(confirmInput.value) ? "#2a9d8f" : "#e63946";
    });

    registroForm.telefono.addEventListener("input", () => {
        registroForm.telefono.style.borderColor = validateTelefono(registroForm.telefono.value) ? "#2a9d8f" : "#e63946";
    });

    /* =========================
       SUBMIT FORM
    ========================= */
    registroForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const cedula = registroForm.cedula.value.trim();
        const telefono = registroForm.telefono.value.trim();
        const password = passwordInput.value.trim();
        const confirm = confirmInput.value.trim();

        // Validaciones
        if (cedula.length < 3) {
            showMessage("🆔 Ingresa una cédula válida.", "error");
            return;
        }

        if (!validateTelefono(telefono)) {
            showMessage("📞 El teléfono debe tener exactamente 10 dígitos.", "error");
            return;
        }

        if (!validatePassword(password)) {
            showMessage("🔒 La contraseña debe tener al menos 6 caracteres, una mayúscula y un número.", "error");
            return;
        }

        if (!validateConfirm(confirm)) {
            showMessage("⚠️ Las contraseñas no coinciden.", "error");
            return;
        }

        // Mostrar modal de confirmación
        modal.classList.add("show");
    });

    /* =========================
       BOTONES MODAL
    ========================= */
    confirmNo.addEventListener("click", () => {
        modal.classList.remove("show");
    });

    confirmYes.addEventListener("click", () => {
        modal.classList.remove("show");
        registroForm.submit(); // Enviar formulario
    });

    // Cerrar modal si hace click fuera de la caja
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("show");
    });

});
