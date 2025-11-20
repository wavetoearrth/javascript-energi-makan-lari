// ===============================================
// STRUKTUR AWAL KAMU (TIDAK DIUBAH KONSEPNYA)
// ===============================================
function Pemain(nama, energi) {
    let pemain = {};
    pemain.nama = nama;
    pemain.energi = energi;

    pemain.makan = function(porsi) {
        this.energi += porsi;

        // BATAS MAKSIMAL 100
        if (this.energi > 100) {
            this.energi = 100;
        }
    };

    pemain.damage = function(attack) {
        this.energi -= attack;
        if (this.energi < 0) this.energi = 0;
    };

    return pemain;
}

let pemain1 = Pemain('Andi', 10);
let pemain2 = Pemain('Donny', 11);

// ===============================================
// UPDATE UI (ENERGI + ENERGY BAR)
// ===============================================
function updateUI() {
    document.getElementById("energi-andi").textContent = pemain1.energi;
    document.getElementById("energi-donny").textContent = pemain2.energi;

    // maks energi berubah jadi 100
    let maxEnergy = 100;

    let barAndi = (pemain1.energi / maxEnergy) * 100;
    let barDonny = (pemain2.energi / maxEnergy) * 100;

    document.getElementById("bar-andi").style.width = barAndi + "%";
    document.getElementById("bar-donny").style.width = barDonny + "%";
}

updateUI();
