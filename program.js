let felhasznalok = [
    { nev: "superadmin", email: "superadmin@admin.hu", nyeresSzam: 0 }
];
let aktivFelhasznalo = null;

function jatek(elem) {
    
    document.querySelectorAll(".jatekos-valasztas").forEach(function (kep) {
        kep.classList.toggle("kivalasztott", kep.dataset.valasztas === elem);
    });

    const valasztasok = ["ko", "papir", "ollo"];
    const gepValasztas = valasztasok[Math.floor(Math.random() * valasztasok.length)];
    const gepValasztasKep = document.getElementById("gepValasztasKep");

    gepValasztasKep.src = `img/${gepValasztas}.png`;
    gepValasztasKep.alt = `A gép választása: ${gepValasztas}`;
    
    const eredmenyElem = document.getElementById("eredmeny");
    let eredmeny;

    if (elem === gepValasztas) {
        eredmeny = "Döntetlen!";
    } else if (
        (elem === "ko" && gepValasztas === "ollo") ||
        (elem === "papir" && gepValasztas === "ko") ||
        (elem === "ollo" && gepValasztas === "papir")
    ) {
        eredmeny = "Nyertél!";
    } else {
        eredmeny = "Vesztettél!";
    }

    eredmenyElem.textContent = eredmeny;

    if (eredmeny === "Nyertél!") {
        const pontElem = document.getElementById("tePontod");
        pontElem.textContent = Number(pontElem.textContent) + 1;
    }
    else if (eredmeny === "Vesztettél!") {
        const pontElem = document.getElementById("gepPontja");
        pontElem.textContent = Number(pontElem.textContent) + 1;
    }

    if (document.getElementById("tePontod").textContent === "10") {
        aktivFelhasznalo.nyeresSzam += 1;
        ujra();
        eredmenyElem.textContent = "Megnyerted a játékot!";
    }
    else if (document.getElementById("gepPontja").textContent === "10") {
        ujra();
        eredmenyElem.textContent = "A gép nyert!";
    }
}

function regisztracio(event) {
    event.preventDefault();

    const nev = document.getElementById("nev").value;
    const email = document.getElementById("email").value;
    const muvelet = event.submitter?.value; // regisztracio vagy belepes valuet ad vissza

    try {
        if (muvelet === "regisztracio") {
            // A some truet ad vissza ha a nev megegyezik valamelyik felhasznalo nevevel
            if (felhasznalok.some(function (felhasznalo) {
                return felhasznalo.nev === nev;
            })) {
                throw new Error("Ez a név már regisztrálva van.");
            }
            // emailnel is ugyanez a borsodi szitu
            if (felhasznalok.some(function (felhasznalo) {
                return felhasznalo.email === email;
            })) {
                throw new Error("Ez az e-mail cím már regisztrálva van.");
            }

            // az uj regisztralt felhasznalo pusholva lesz a felhasznalok tombbe
            aktivFelhasznalo = { nev, email, nyeresSzam: 0 };
            felhasznalok.push(aktivFelhasznalo);
        } else if (muvelet === "belepes") {
            // A find metodussal megkeressuk a felhasznalok tombben a megfelelo felhasznalot
            const felhasznalo = felhasznalok.find(function (felhasznalo) {
                return felhasznalo.nev === nev && felhasznalo.email === email;
            });

            // hiba ha nem talaljuk meg a felhasznalot a tombben
            if (!felhasznalo) {
                throw new Error("A megadott névvel és e-mail címmel nincs regisztrált felhasználó.");
            }

            // aktivfelhasznalo = felhasznalok tombben talalt felhasznalo
            aktivFelhasznalo = felhasznalo;
        } else {
            throw new Error("Ismeretlen művelet.");
        }
    } catch (error) {
        document.getElementById("uzenet").textContent =
            error instanceof Error ? error.message : "Váratlan hiba történt.";
        return false;
    }

    document.getElementById("uzenet").textContent = "";
    document.getElementById("jatekosNev").innerText = `${nev} pontja`;
    document.getElementById("regisztracio").style.display = "none";
    document.getElementById("main").style.display = "block";
    return false;
}

function ujra() {
    document.getElementById("tePontod").textContent = "0";
    document.getElementById("gepPontja").textContent = "0";
    document.getElementById("eredmeny").textContent = "";
    document.querySelectorAll(".jatekos-valasztas").forEach(function (kep) {
        kep.classList.remove("kivalasztott");
    });
}

function visszaAMenube() {
    ujra();
    aktivFelhasznalo = null;
    document.getElementById("main").style.display = "none";
    document.getElementById("regisztracio").style.display = "flex";
}
