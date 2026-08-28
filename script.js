/* =========================================================
   SLIP GAJI KARYAWAN
   Vanilla JavaScript + Bootstrap 5
========================================================= */


/* =========================================================
   ELEMENT
========================================================= */

const namaInput = document.getElementById("nama");
const jabatanInput = document.getElementById("jabatan");
const periodeInput = document.getElementById("periode");

const gajiPokokInput = document.getElementById("gajiPokok");
const uangLemburInput = document.getElementById("uangLembur");
const bonusInput = document.getElementById("bonus");

const potonganGajiInput = document.getElementById("potonganGaji");
const kasbonInput = document.getElementById("kasbon");
const kerusakanInput = document.getElementById("kerusakan");

const catatanTambahanInput =
    document.getElementById("catatanTambahan");

const bonusNotes =
    document.getElementById("bonusNotes");

const potonganNotes =
    document.getElementById("potonganNotes");

const summaryGaji =
    document.getElementById("summaryGaji");

const summaryPendapatan =
    document.getElementById("summaryPendapatan");

const summaryPotongan =
    document.getElementById("summaryPotongan");

const alertBox =
    document.getElementById("alertBox");


/* =========================================================
   BUTTON
========================================================= */

const btnHitung =
    document.getElementById("btnHitung");

const btnPreview =
    document.getElementById("btnPreview");

const btnWhatsApp =
    document.getElementById("btnWhatsApp");

const btnReset =
    document.getElementById("btnReset");

const btnCetak =
    document.getElementById("btnCetak");

const btnSimpan =
    document.getElementById("btnSimpan");

const modalPrint =
    document.getElementById("modalPrint");


/* =========================================================
   MODAL
========================================================= */

const previewModalElement =
    document.getElementById("previewModal");

const previewModal =
    new bootstrap.Modal(previewModalElement);


/* =========================================================
   FORMAT RUPIAH
========================================================= */

function formatRupiah(number) {

    number = Number(number) || 0;

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);

}


/* =========================================================
   PARSE NOMINAL
========================================================= */

function parseNominal(value) {

    if (!value) {
        return 0;
    }

    return Number(
        value.toString().replace(/\D/g, "")
    ) || 0;

}


/* =========================================================
   FORMAT INPUT NOMINAL
========================================================= */

document.querySelectorAll(".nominal").forEach(input => {

    input.addEventListener("input", function () {

        let angka = this.value.replace(/\D/g, "");

        if (angka === "") {
            this.value = "";
            calculateSalary(false);
            return;
        }

        angka = parseInt(angka, 10);

        this.value =
            new Intl.NumberFormat("id-ID").format(angka);

        calculateSalary(false);

    });

});


/* =========================================================
   TAMBAH CATATAN BONUS
========================================================= */

document
    .getElementById("btnTambahBonus")
    .addEventListener("click", function () {

        createNoteInput(
            bonusNotes,
            "Contoh: Bonus performa"
        );

    });


/* =========================================================
   TAMBAH CATATAN POTONGAN
========================================================= */

document
    .getElementById("btnTambahPotongan")
    .addEventListener("click", function () {

        createNoteInput(
            potonganNotes,
            "Contoh: Keterlambatan"
        );

    });


/* =========================================================
   CREATE NOTE INPUT
========================================================= */

function createNoteInput(container, placeholder) {

    const wrapper =
        document.createElement("div");

    wrapper.className = "note-item";


    const input =
        document.createElement("input");

    input.type = "text";
    input.placeholder = placeholder;
    input.className = "note-input";


    const removeButton =
        document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "note-remove";

    removeButton.innerHTML =
        '<i class="bi bi-x-lg"></i>';


    removeButton.addEventListener(
        "click",
        function () {

            wrapper.remove();

        }
    );


    wrapper.appendChild(input);
    wrapper.appendChild(removeButton);

    container.appendChild(wrapper);

    input.focus();

}


/* =========================================================
   GET NOTES
========================================================= */

function getNotes(container) {

    return Array.from(
        container.querySelectorAll(".note-input")
    )
        .map(input => input.value.trim())
        .filter(value => value !== "");

}


/* =========================================================
   GET FORM DATA
========================================================= */

function getFormData() {

    return {

        nama:
            namaInput.value.trim(),

        jabatan:
            jabatanInput.value.trim(),

        periode:
            periodeInput.value,

        gajiPokok:
            parseNominal(gajiPokokInput.value),

        uangLembur:
            parseNominal(uangLemburInput.value),

        bonus:
            parseNominal(bonusInput.value),

        bonusNotes:
            getNotes(bonusNotes),

        potonganGaji:
            parseNominal(potonganGajiInput.value),

        potonganNotes:
            getNotes(potonganNotes),

        kasbon:
            parseNominal(kasbonInput.value),

        kerusakan:
            parseNominal(kerusakanInput.value),

        catatanTambahan:
            catatanTambahanInput.value.trim()

    };

}


/* =========================================================
   CALCULATE
========================================================= */

function calculateSalary(showLoading = true) {

    const data = getFormData();

    const totalPendapatan =
        data.gajiPokok +
        data.uangLembur +
        data.bonus;

    const totalPotongan =
        data.potonganGaji +
        data.kasbon +
        data.kerusakan;

    const gajiBersih =
        totalPendapatan -
        totalPotongan;


    if (showLoading) {

        btnHitung.disabled = true;

        btnHitung.innerHTML =
            '<span class="spinner-border spinner-border-sm me-2"></span> Menghitung...';

        setTimeout(() => {

            updateSummary(
                totalPendapatan,
                totalPotongan,
                gajiBersih
            );

            btnHitung.disabled = false;

            btnHitung.innerHTML =
                '<i class="bi bi-calculator"></i> Hitung Gaji';

        }, 400);

    } else {

        updateSummary(
            totalPendapatan,
            totalPotongan,
            gajiBersih
        );

    }


    return {

        totalPendapatan,
        totalPotongan,
        gajiBersih

    };

}


/* =========================================================
   UPDATE SUMMARY
========================================================= */

function updateSummary(
    totalPendapatan,
    totalPotongan,
    gajiBersih
) {

    summaryPendapatan.textContent =
        formatRupiah(totalPendapatan);

    summaryPotongan.textContent =
        formatRupiah(totalPotongan);

    summaryGaji.textContent =
        formatRupiah(gajiBersih);


    summaryGaji.classList.remove("total-update");

    void summaryGaji.offsetWidth;

    summaryGaji.classList.add("total-update");

}


/* =========================================================
   VALIDATION
========================================================= */

function validateForm() {

    clearAlert();

    const data = getFormData();

    if (!data.nama) {

        showAlert(
            "warning",
            "Nama karyawan wajib diisi."
        );

        namaInput.focus();

        return false;
    }


    if (!data.jabatan) {

        showAlert(
            "warning",
            "Jabatan wajib diisi."
        );

        jabatanInput.focus();

        return false;
    }


    if (!data.periode) {

        showAlert(
            "warning",
            "Periode gaji wajib dipilih."
        );

        periodeInput.focus();

        return false;
    }


    const nominalInputs =
        document.querySelectorAll(".nominal");

    for (const input of nominalInputs) {

        const angka =
            input.value.replace(/\D/g, "");

        if (angka.startsWith("-")) {

            showAlert(
                "danger",
                "Nominal tidak boleh negatif."
            );

            input.focus();

            return false;
        }

    }


    return true;

}


/* =========================================================
   ALERT
========================================================= */

function showAlert(type, message) {

    const icon =
        type === "success"
            ? "check-circle"
            : type === "warning"
                ? "exclamation-triangle"
                : "x-circle";


    alertBox.innerHTML = `

        <div class="alert alert-${type} custom-alert d-flex align-items-center gap-2">

            <i class="bi bi-${icon}"></i>

            <span>${escapeHtml(message)}</span>

        </div>

    `;


    setTimeout(() => {

        clearAlert();

    }, 4000);

}


function clearAlert() {

    alertBox.innerHTML = "";

}


/* =========================================================
   FORMAT PERIODE
========================================================= */

function formatPeriode(value) {

    if (!value) {
        return "-";
    }

    const [year, month] =
        value.split("-");

    const date =
        new Date(
            Number(year),
            Number(month) - 1
        );


    return new Intl.DateTimeFormat(
        "id-ID",
        {
            month: "long",
            year: "numeric"
        }
    ).format(date);

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHtml(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   NOTES HTML
========================================================= */

function notesHtml(notes) {

    if (!notes.length) {
        return "";
    }

    return `

        <div class="slip-note">

            ${notes
                .map(note =>
                    `• ${escapeHtml(note)}`
                )
                .join("<br>")}

        </div>

    `;

}


/* =========================================================
   GENERATE SLIP
========================================================= */

function generateSlip() {

    const data = getFormData();

    const calculation =
        calculateSalary(false);


    const slip = `

        <div class="salary-slip">

            <!-- HEADER -->

            <div class="slip-header">

                <div>

                    <div class="company-name">
                        NAMA PERUSAHAAN
                    </div>

                    <div class="company-subtitle">
                        Sistem Administrasi Penggajian Karyawan
                    </div>

                </div>


                <div class="slip-title">

                    <h2>SLIP GAJI</h2>

                    <span>
                        ${escapeHtml(formatPeriode(data.periode))}
                    </span>

                </div>

            </div>


            <!-- EMPLOYEE -->

            <div class="employee-info">

                <div class="employee-box">

                    <span>Nama Karyawan</span>

                    <strong>
                        ${escapeHtml(data.nama)}
                    </strong>

                </div>


                <div class="employee-box">

                    <span>Jabatan</span>

                    <strong>
                        ${escapeHtml(data.jabatan)}
                    </strong>

                </div>


                <div class="employee-box">

                    <span>Periode Gaji</span>

                    <strong>
                        ${escapeHtml(formatPeriode(data.periode))}
                    </strong>

                </div>

            </div>


            <!-- PENDAPATAN -->

            <div class="slip-section-title">
                Pendapatan
            </div>


            <div class="slip-row">

                <span>Gaji Pokok</span>

                <strong>
                    ${formatRupiah(data.gajiPokok)}
                </strong>

            </div>


            <div class="slip-row">

                <span>Uang Lembur</span>

                <strong>
                    ${formatRupiah(data.uangLembur)}
                </strong>

            </div>


            <div class="slip-row">

                <span>Bonus</span>

                <strong>
                    ${formatRupiah(data.bonus)}
                </strong>

            </div>


            ${notesHtml(data.bonusNotes)}


            <div class="slip-total">

                <span>Total Pendapatan</span>

                <strong>
                    ${formatRupiah(calculation.totalPendapatan)}
                </strong>

            </div>


            <!-- POTONGAN -->

            <div class="slip-section-title">
                Potongan
            </div>


            <div class="slip-row">

                <span>Potongan Gaji</span>

                <strong>
                    ${formatRupiah(data.potonganGaji)}
                </strong>

            </div>


            ${notesHtml(data.potonganNotes)}


            <div class="slip-row">

                <span>Kasbon</span>

                <strong>
                    ${formatRupiah(data.kasbon)}
                </strong>

            </div>


            <div class="slip-row">

                <span>Kerusakan Barang</span>

                <strong>
                    ${formatRupiah(data.kerusakan)}
                </strong>

            </div>


            <div class="slip-total">

                <span>Total Potongan</span>

                <strong>
                    ${formatRupiah(calculation.totalPotongan)}
                </strong>

            </div>


            <!-- NET SALARY -->

            <div class="net-salary">

                <span>
                    GAJI BERSIH YANG DITERIMA
                </span>

                <strong>
                    ${formatRupiah(calculation.gajiBersih)}
                </strong>

            </div>


            <!-- NOTES -->

            ${
                data.catatanTambahan
                    ? `
                        <div class="slip-notes">

                            <div class="slip-notes-title">
                                Catatan Tambahan
                            </div>

                            <p>
                                ${escapeHtml(data.catatanTambahan)}
                            </p>

                        </div>
                    `
                    : ""
            }


            <div class="slip-footer">

                Slip ini dibuat secara otomatis melalui
                sistem administrasi penggajian.

                <br>

                Terima kasih atas kerja keras dan kontribusi Anda.

            </div>

        </div>

    `;


    document.getElementById("slipPreview").innerHTML =
        slip;


    return slip;

}


/* =========================================================
   PREVIEW
========================================================= */

btnPreview.addEventListener(
    "click",
    function () {

        if (!validateForm()) {
            return;
        }

        generateSlip();

        previewModal.show();

    }
);


/* =========================================================
   HITUNG
========================================================= */

btnHitung.addEventListener(
    "click",
    function () {

        if (!validateForm()) {
            return;
        }

        calculateSalary(true);

        showAlert(
            "success",
            "Perhitungan gaji berhasil diperbarui."
        );

    }
);


/* =========================================================
   CETAK
========================================================= */

function printSlip() {

    if (!validateForm()) {
        return;
    }

    generateSlip();

    setTimeout(() => {

        window.print();

    }, 200);

}


btnCetak.addEventListener(
    "click",
    printSlip
);


modalPrint.addEventListener(
    "click",
    printSlip
);


/* =========================================================
   WHATSAPP
========================================================= */

btnWhatsApp.addEventListener(
    "click",
    function () {

        if (!validateForm()) {
            return;
        }


        const data = getFormData();

        const calculation =
            calculateSalary(false);


        const bonusNoteText =
            data.bonusNotes.length
                ? data.bonusNotes
                    .map(note => `• ${note}`)
                    .join("\n")
                : "-";


        const potonganNoteText =
            data.potonganNotes.length
                ? data.potonganNotes
                    .map(note => `• ${note}`)
                    .join("\n")
                : "-";


        const catatan =
            data.catatanTambahan ||
            "Terima kasih atas kerja kerasnya.";


        const message = `💼 SLIP PEMBAYARAN GAJI
━━━━━━━━━━━━━━━━━━

👤 Nama: ${data.nama}
💼 Jabatan: ${data.jabatan}
📅 Periode: ${formatPeriode(data.periode)}

💰 PENDAPATAN
━━━━━━━━━━━━━━━━━━
💵 Gaji Pokok : ${formatRupiah(data.gajiPokok)}
⏰ Uang Lembur : ${formatRupiah(data.uangLembur)}
🎁 Bonus : ${formatRupiah(data.bonus)}

📝 Catatan Bonus:
${bonusNoteText}

📈 Total Pendapatan:
${formatRupiah(calculation.totalPendapatan)}

📉 POTONGAN
━━━━━━━━━━━━━━━━━━
💸 Potongan Gaji : ${formatRupiah(data.potonganGaji)}

📝 Catatan Potongan:
${potonganNoteText}

💳 Kasbon : ${formatRupiah(data.kasbon)}
🔧 Kerusakan Barang : ${formatRupiah(data.kerusakan)}

📉 Total Potongan:
${formatRupiah(calculation.totalPotongan)}

━━━━━━━━━━━━━━━━━━
💰 GAJI BERSIH:
${formatRupiah(calculation.gajiBersih)}
━━━━━━━━━━━━━━━━━━

📝 Catatan:
${catatan}

🙏 Terima kasih atas kerja kerasnya.
✨ Semoga terus semangat dan sukses!`;


        const whatsappURL =
            "https://wa.me/?text=" +
            encodeURIComponent(message);


        window.open(
            whatsappURL,
            "_blank"
        );

    }
);


/* =========================================================
   LOCAL STORAGE - SIMPAN
========================================================= */

btnSimpan.addEventListener(
    "click",
    function () {

        if (!validateForm()) {
            return;
        }


        const data = getFormData();


        localStorage.setItem(
            "slipGajiData",
            JSON.stringify(data)
        );


        showAlert(
            "success",
            "Data slip gaji berhasil disimpan di browser."
        );

    }
);


/* =========================================================
   LOAD LOCAL STORAGE
========================================================= */

function loadSavedData() {

    const saved =
        localStorage.getItem("slipGajiData");


    if (!saved) {
        return;
    }


    try {

        const data =
            JSON.parse(saved);


        namaInput.value =
            data.nama || "";


        jabatanInput.value =
            data.jabatan || "";


        periodeInput.value =
            data.periode || "";


        setNominal(
            gajiPokokInput,
            data.gajiPokok
        );


        setNominal(
            uangLemburInput,
            data.uangLembur
        );


        setNominal(
            bonusInput,
            data.bonus
        );


        setNominal(
            potonganGajiInput,
            data.potonganGaji
        );


        setNominal(
            kasbonInput,
            data.kasbon
        );


        setNominal(
            kerusakanInput,
            data.kerusakan
        );


        catatanTambahanInput.value =
            data.catatanTambahan || "";


        bonusNotes.innerHTML = "";

        (data.bonusNotes || [])
            .forEach(note => {

                createNoteInput(
                    bonusNotes,
                    "Catatan bonus"
                );

                const inputs =
                    bonusNotes.querySelectorAll(
                        ".note-input"
                    );

                inputs[inputs.length - 1].value =
                    note;

            });


        potonganNotes.innerHTML = "";

        (data.potonganNotes || [])
            .forEach(note => {

                createNoteInput(
                    potonganNotes,
                    "Catatan potongan"
                );

                const inputs =
                    potonganNotes.querySelectorAll(
                        ".note-input"
                    );

                inputs[inputs.length - 1].value =
                    note;

            });


        calculateSalary(false);

    } catch (error) {

        console.error(
            "Gagal membaca data tersimpan:",
            error
        );

    }

}


/* =========================================================
   SET NOMINAL
========================================================= */

function setNominal(input, value) {

    if (!value || Number(value) === 0) {

        input.value = "";

        return;

    }


    input.value =
        new Intl.NumberFormat("id-ID")
            .format(Number(value));

}


/* =========================================================
   RESET
========================================================= */

btnReset.addEventListener(
    "click",
    function () {

        const confirmReset =
            confirm(
                "Yakin ingin menghapus seluruh data?"
            );


        if (!confirmReset) {
            return;
        }


        document
            .querySelectorAll(
                "input[type='text'], input[type='month'], textarea"
            )
            .forEach(input => {

                input.value = "";

            });


        catatanTambahanInput.value =
            "Terima kasih atas kerja kerasnya bulan ini.";


        bonusNotes.innerHTML = "";
        potonganNotes.innerHTML = "";


        localStorage.removeItem(
            "slipGajiData"
        );


        updateSummary(
            0,
            0,
            0
        );


        clearAlert();


        showAlert(
            "success",
            "Data berhasil direset."
        );

    }
);


/* =========================================================
   LIVE UPDATE
========================================================= */

[
    namaInput,
    jabatanInput,
    periodeInput,
    catatanTambahanInput
].forEach(input => {

    input.addEventListener(
        "input",
        function () {

            calculateSalary(false);

        }
    );

});


/* =========================================================
   INITIALIZE
========================================================= */

loadSavedData();

calculateSalary(false);