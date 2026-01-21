const bilderDialog = document.getElementById("bilderDialog");
const bilder = document.querySelectorAll(".galerieBild");
const dialogBild = document.getElementById("dialogBild");
const imgCounter = document.getElementById("imgCounter");
let aktuellesBild = 0;

function openDialog(event) {
  if (event.target.tagName === "IMG") {
    bilder.forEach(function (bild, index) {
      if (bild === event.target) {
        aktuellesBild = index;
      }
    });

    dialogBild.src = event.target.src;
    dialogBild.alt = event.target.alt;

    bilderDialog.showModal();
    updateCounter();
    bilderDialog.classList.add("opened");
  }
}

function closeDialog() {
  bilderDialog.classList.remove("opened");
  bilderDialog.classList.add("closing");

  setTimeout(() => {
    bilderDialog.close();
    bilderDialog.classList.remove("closing");
  }, 2000);
}

function closeDialogBackdrop(dialog, event) {
  if (event.target === dialog) {
    closeDialog();
  }
}

function updateCounter() {
  imgCounter.textContent =
    "Bild " + (aktuellesBild + 1) + " von " + bilder.length;
}

function nextBild() {
  aktuellesBild++;

  if (aktuellesBild >= bilder.length) {
    aktuellesBild = 0;
  }

  dialogBild.src = bilder[aktuellesBild].src;
  dialogBild.alt = bilder[aktuellesBild].alt;
  updateCounter();
}

function prevBild() {
  aktuellesBild--;

  if (aktuellesBild < 0) {
    aktuellesBild = bilder.length - 1;
  }

  dialogBild.src = bilder[aktuellesBild].src;
  dialogBild.alt = bilder[aktuellesBild].alt;
  updateCounter();
}
