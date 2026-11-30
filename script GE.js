(function () {
  "use strict";

  const form     = document.getElementById("checker-form");
  const inputA   = document.getElementById("input-a");
  const inputB   = document.getElementById("input-b");
  const opSelect = document.getElementById("operation");
  const status   = document.getElementById("checker-status");

  if (!form) return; // page not ready

  /**

   * @param {string} value
   * @returns {boolean}
   */
  function isValidBinary16(value) {
    return /^[01]{16}$/.test(value);
  }

  /**
   * Updates the on-page status line.
   * @param {string} msg
   * @param {"idle"|"ok"|"error"} state
   */
  function setStatus(msg, state) {
    if (!status) return;
    status.textContent = msg;
    status.style.fontStyle = "normal";
    if (state === "ok")    status.style.color = "#16a34a";
    if (state === "error") status.style.color = "#dc2626";
    if (state === "idle")  status.style.color = "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // no page reload

    const a = inputA.value.trim();
    const b = inputB.value.trim();
    const op = opSelect.value; // "add" | "subtract"


    if (!isValidBinary16(a)) {
      alert(
        "Field A is invalid.\n\n" +
        "Please enter exactly 16 binary digits using only 0 and 1.\n" +
        "Example: 0000000000000101"
      );
      setStatus("Input A is invalid — check the field and try again.", "error");
      inputA.focus();
      return;
    }


    if (!isValidBinary16(b)) {
      alert(
        "Field B is invalid.\n\n" +
        "Please enter exactly 16 binary digits using only 0 and 1.\n" +
        "Example: 0000000000000011"
      );
      setStatus("Input B is invalid — check the field and try again.", "error");
      inputB.focus();
      return;
    }


    const mode       = op === "add" ? 0 : 1;
    const modeLabel  = op === "add" ? "Addition" : "Subtraction";
    const modeAction = op === "add"
      ? "Set M = 0 and press the inputs to add."
      : "Set M = 1 and press the inputs to subtract.";

    alert(
      "Inputs are valid. Enter these values in CircuitVerse:\n\n" +
      "A = " + a + "\n" +
      "B = " + b + "\n" +
      "Mode: M = " + mode + "  (" + modeLabel + ")\n\n" +
      modeAction
    );

    setStatus(
      "Valid inputs. Open CircuitVerse and enter A = " + a +
      ", B = " + b + ", M = " + mode + ".",
      "ok"
    );
  });
})();



document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e) {

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {

            e.preventDefault();

            const start = window.scrollY;

            const end = target.getBoundingClientRect().top + start;

            const distance = end - start;

            const duration = 100;

            let startTime = null;

            function animateScroll(currentTime) {

                if (!startTime) startTime = currentTime;

                const progress = Math.min(
                    (currentTime - startTime) / duration, 1
                );

                const ease = progress < 0.5
                    ? 2 * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                window.scrollTo(0, start + distance * ease);

                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }

            }

            requestAnimationFrame(animateScroll);

        }

    });

});