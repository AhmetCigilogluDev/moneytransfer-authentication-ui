// ==============================
// UI BINDINGS (DOM ADAPTER)
// ==============================
const txtBaseUrl = document.getElementById("cardApiBaseUrl");
const txtUserId = document.getElementById("cardUserId");
const txtAccountId = document.getElementById("cardAccountId");
const txtCardName = document.getElementById("cardName");
const txtCardType = document.getElementById("cardType");
const txtNumber = document.getElementById("cardNumber");
const txtCvv = document.getElementById("cardCvv");

const btnCreate = document.getElementById("btnCreateCard");
const btnGetByUser = document.getElementById("btnGetCardsByUser");
const btnDelete = document.getElementById("btnDeleteCard");


// ==============================
// EVENT LISTENER (PIPELINE ENTRY)
// ==============================
btnCreate.addEventListener("click", async () => {

    // ==============================
    // INPUT COLLECT
    // ==============================
    const baseUrl = txtBaseUrl.value.trim();
    const userId = txtUserId.value.trim();
    const accountId = txtAccountId.value.trim();
    const cardName = txtCardName.value.trim();
    const cardType = txtCardType.value.trim();
    const number = txtNumber.value.trim();
    const cvv = txtCvv.value.trim();

    // ==============================
    // BASIC VALIDATION
    // ==============================
    if (!baseUrl || !userId || !accountId || !cardName || !cardType || !number || !cvv) {
        alert("Tüm alanlar doldurulmalıdır.");
        return;
    }

    // ==============================
    // API CONTRACT PAYLOAD
    // ==============================
    const payload = {
        UserId: userId,
        AccountId: accountId,
        CardName: cardName,
        CardType: cardType,
        Number: number,
        CVV: cvv
    };


    console.log("Payload:", payload);

    // ==============================
    // FETCH (HTTP REQUEST)
    // ==============================
    try {

        const response = await fetch(`${baseUrl}/api/cards`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        console.log("BTN CLICK -> handler çalıştı");

        // ==============================
        // RESPONSE -> JSON
        // ==============================
        const raw = await response.text();
        let data = {};
        try { data = raw ? JSON.parse(raw) : {}; } catch { }

        console.log("STATUS:", response.status);
        console.log("RAW:", raw);
        console.log("JSON:", data);

        // ==============================
        // RESPONSE MANAGEMENT
        // ==============================
        if (!response.ok) {
            const err =
                data.message ||
                data.title ||
                data.detail ||
                (data.errors ? JSON.stringify(data.errors, null, 2) : null) ||
                raw ||
                "Kart oluşturulamadı";

            alert("API Hatası: " + err);
            return;
        }

        // ==============================
        // UI FEEDBACK
        // ==============================
        alert("Kart başarıyla oluşturuldu.");

        console.log("API Response:", data);

    } catch (error) {

        alert("Sunucuya ulaşılamadı.");
        console.error("Network Error:", error);
    }
});
