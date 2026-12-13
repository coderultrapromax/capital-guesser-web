/* Capital Guessr — Fund This App interactions.
   Add your real UPI ID and QR image below when they are ready.
   No payment is claimed or verified by this page: UPI apps handle the transfer. */
(() => {
  "use strict";

  // Leave these blank until you have a UPI ID and a QR image from your UPI app/bank.
  const PAYMENT_CONFIG = {
    upiId: "",
    payeeName: "Capital Guessr",
    qrImage: "" // Example: "assets/upi-qr.png"
  };

  const upiIdDisplay = document.getElementById("upi-id-display");
  const copyButton = document.getElementById("copy-upi");
  const note = document.getElementById("upi-note");
  const qrPlaceholder = document.getElementById("qr-placeholder");
  const qrImage = document.getElementById("upi-qr-image");
  const appButtons = document.querySelectorAll("[data-upi-app]");

  const hasUpiId = Boolean(PAYMENT_CONFIG.upiId.trim());

  if (hasUpiId) {
    upiIdDisplay.textContent = PAYMENT_CONFIG.upiId;
    copyButton.disabled = false;
    appButtons.forEach((button) => { button.disabled = false; });
    note.textContent = "Choose an app to open a UPI payment, or copy the UPI ID into your preferred app.";
  }

  if (PAYMENT_CONFIG.qrImage.trim()) {
    qrImage.src = PAYMENT_CONFIG.qrImage;
    qrImage.classList.remove("hidden");
    qrPlaceholder.classList.add("hidden");
  }

  copyButton.addEventListener("click", async () => {
    if (!hasUpiId) return;
    try {
      await navigator.clipboard.writeText(PAYMENT_CONFIG.upiId);
      copyButton.textContent = "Copied!";
      window.setTimeout(() => { copyButton.textContent = "Copy ID"; }, 1600);
    } catch (error) {
      // Fallback for browsers where Clipboard API is unavailable.
      const temporaryInput = document.createElement("input");
      temporaryInput.value = PAYMENT_CONFIG.upiId;
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
      copyButton.textContent = "Copied!";
      window.setTimeout(() => { copyButton.textContent = "Copy ID"; }, 1600);
    }
  });

  appButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!hasUpiId) return;
      const params = new URLSearchParams({
        pa: PAYMENT_CONFIG.upiId,
        pn: PAYMENT_CONFIG.payeeName,
        cu: "INR"
      });
      const query = params.toString();
      const genericUpiUrl = `upi://pay?${query}`;
      const appSchemes = {
        phonepe: `phonepe://pay?${query}`,
        gpay: `tez://upi/pay?${query}`,
        paytm: `paytmmp://pay?${query}`,
        any: genericUpiUrl
      };

      // Try the selected app's deep link first. If it is not installed or the
      // browser cannot open it, fall back to the standard UPI app chooser.
      const selectedApp = button.dataset.upiApp;
      const selectedUrl = appSchemes[selectedApp] || genericUpiUrl;
      if (selectedUrl === genericUpiUrl) {
        window.location.href = genericUpiUrl;
      } else {
        window.location.href = selectedUrl;
        window.setTimeout(() => {
          window.location.href = genericUpiUrl;
        }, 900);
      }
    });
  });
})();
