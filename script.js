/* ==========================================
        NEON SCIENTIFIC CALCULATOR
              PART 1
========================================== */

const screen = document.getElementById("screen");

/* ==========================
        APPEND VALUE
========================== */

function appendValue(value) {

    screen.value += value;

}

/* ==========================
        CLEAR SCREEN
========================== */

function clearScreen() {

    screen.value = "";

}

/* ==========================
        DELETE LAST
========================== */

function deleteLast() {

    screen.value = screen.value.slice(0, -1);

}

/* ==========================
        CALCULATE
========================== */

function calculate() {

    try {

        if (screen.value === "") {

            return;

        }

        let result = eval(screen.value);

        screen.value = result;

    }

    catch {

        screen.value = "Error";

        setTimeout(() => {

            screen.value = "";

        }, 1200);

    }

}

/* ==========================
      KEYBOARD SUPPORT
========================== */

document.addEventListener("keydown", (e) => {

    const key = e.key;

    // Numbers
    if (!isNaN(key)) {

        appendValue(key);

    }

    // Operators
    else if (key === "+" || key === "-" || key === "*" || key === "/" || key === ".") {

        appendValue(key);

    }

    // Enter
    else if (key === "Enter") {

        e.preventDefault();

        calculate();

    }

    // Backspace
    else if (key === "Backspace") {

        deleteLast();

    }

    // Escape
    else if (key === "Escape") {

        clearScreen();

    }

});