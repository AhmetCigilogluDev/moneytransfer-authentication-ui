function sendTransfer() {
    const from = Number(document.getElementById("fromAccountId").value);
    const to = Number(document.getElementById("toAccountId").value);
    const amount = Number(document.getElementById("amount").value);
    const apiInput = document.getElementById("apiBaseUrl");
    const baseUrl = (apiInput.value.trim() || window.location.origin);
    const status = document.getElementById("status");

    if (!from || !to || !amount) {
        status.textContent = "Tüm alanlar zorunlu.";
        return;
    }

    if (from === to) {
        status.textContent = "Gönderen ve alan aynı olamaz.";
        return;
    }

    const payload = {
        fromAccountId: from,
        toAccountId: to,
        amount: amount
    };

    status.textContent = "Gönderiliyor...";

    fetch(baseUrl + "/api/transfers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
        .then(res => res.text())
        .then(data => {
            status.textContent = "Sonuç:\n" + data;
        })
        .catch(err => {
            status.textContent = "Bağlantı hatası: " + err;
        });
}
