const sourceContainer = document.getElementById("source-container");
const mainTarget = document.getElementById("main-target");
let count = 0;

const slotPositions = [
  { left: 58, top: 137 }, //1
  { left: 275, top: 137 },
  { left: 65, top: 261 },
  { left: 65, top: 331 },
  { left: 65, top: 399 }, //5
  { left: 65, top: 467 },
  { left: 266, top: 261 },
  { left: 266, top: 331 },
  { left: 266, top: 399 },
  { left: 495, top: 151 }, //10
  { left: 685, top: 151 },
  { left: 875, top: 151 },
  { left: 495, top: 216 },
  { left: 687, top: 256 },
  { left: 875, top: 216 }, //15
  { left: 495, top: 296 },
  { left: 875, top: 296 },
  { left: 471, top: 395 },
  { left: 675, top: 395 },
  { left: 875, top: 395 }, //20
  { left: 471, top: 470 },
  { left: 675, top: 470 },
  { left: 875, top: 470 },
  { left: 65, top: 555 },
  { left: 351, top: 555 }, //25
  { left: 248, top: 608 },
  { left: 248, top: 688 },
  { left: 455, top: 608 },
  { left: 455, top: 688 },
  { left: 767, top: 555 }, //30
  { left: 665, top: 608 },
  { left: 665, top: 688 },
  { left: 870, top: 608 },
  { left: 870, top: 688 },
  { left: 295, top: 819 }, //35
  { left: 295, top: 900 },
  { left: 781, top: 809 },
  { left: 579, top: 889 },
  { left: 579, top: 964 },
  { left: 295, top: 977 }, //40
  { left: 380, top: 1050 },
  { left: 781, top: 1050 },
  { left: 870, top: 873 },
  { left: 870, top: 929 },
  { left: 870, top: 983 }, //45
  { left: 61, top: 810 },
  { left: 61, top: 898 },
];

slotPositions.forEach((pos, index) => {
  const slot = document.createElement("div");
  slot.classList.add("slot");
  slot.style.left = pos.left + "px";
  slot.style.top = pos.top + "px";
  slot.textContent = `Slot ${index + 1}`;
  mainTarget.appendChild(slot);
});

// 1. Generate 47 gambar secara otomatis
for (let i = 1; i <= 47; i++) {
  const img = document.createElement("img");
  img.src = `img/gambar (${i}).png`; // Memanggil gambar sesuai urutan nomor
  img.id = `img-${i}`;
  img.draggable = true;
  img.classList.add("draggable-item");

  // Event saat mulai ditarik
  img.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text", e.target.id);
  });

  sourceContainer.appendChild(img);
}

mainTarget.addEventListener("dragover", (e) => {
  e.preventDefault();
});

mainTarget.addEventListener("drop", (e) => {
  e.preventDefault();

  const id = e.dataTransfer.getData("text");
  const element = document.getElementById(id);

  // Pastikan elemen masuk ke target
  if (!mainTarget.contains(element)) {
    mainTarget.appendChild(element);
    element.classList.add("in-target");
  }

  // AMBIL POSISI REAL-TIME KOTAK TARGET
  const rect = mainTarget.getBoundingClientRect();

  // KALKULASI POSISI DROP
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Temukan slot terdekat
  let closestSlot = null;
  let minDistance = Infinity;
  slotPositions.forEach((pos, index) => {
    const distance = Math.sqrt(
      (x - pos.left - 40) ** 2 + (y - pos.top - 40) ** 2,
    ); // 80 = half of 160
    if (distance < minDistance) {
      minDistance = distance;
      closestSlot = { ...pos, index };
    }
  });

  // Snap ke slot terdekat jika dalam jarak tertentu, misal 100px
  if (minDistance < 100) {
    element.style.left = closestSlot.left + "px";
    element.style.top = closestSlot.top + "px";
  } else {
    // Jika tidak dekat slot, gunakan posisi asli
    element.style.left = x - element.offsetWidth / 2 + "px";
    element.style.top = y - element.offsetHeight / 2 + "px";
  }
});
