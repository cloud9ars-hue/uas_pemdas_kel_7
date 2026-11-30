import * as readline from "readline";
import * as fs from "fs";
import * as path from "path";

const HARGA_SATUAN = 5000;
const MODAL_HARIAN = 200000;
const VARIAN_LIST = ["Kacang", "Keju", "Cokelat", "Matcha", "Tiramisu"];
const FILE_DATA = path.join(__dirname, "..", "data", "siflow_data.json");

function getWaktuNow() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    tanggal: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    waktu: `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`,
  };
}

function muatData() {
  if (!fs.existsSync(FILE_DATA)) {
    return { transaksi: [], nextId: 1 };
  }
  return JSON.parse(fs.readFileSync(FILE_DATA, "utf-8"));
}

function simpanData(data: any) {
  fs.mkdirSync(path.dirname(FILE_DATA), { recursive: true });
  fs.writeFileSync(FILE_DATA, JSON.stringify(data, null, 2), "utf-8");
}

// 1. Menghitung nominal pemasukan berdasarkan jumlah pcs dan harga satuan
function hitungSubtotal(jumlah: number, hargaSatuan: number) {
  return jumlah * hargaSatuan;
}

// 2. Menyimpan data transaksi (pemasukan per varian atau pengeluaran) ke array & file
function tambahTransaksi(
  data: any,
  jenis: string,
  itemNama: string,
  jumlah: number,
  nominal: number,
  metodeBayar: string
) {
  const { tanggal, waktu } = getWaktuNow();
  const trx = {
    id: data.nextId++,
    tanggal,
    waktu,
    jenis,
    item: itemNama,
    jumlah,
    nominal,
    metodeBayar,
  };
  data.transaksi.push(trx);
  simpanData(data);
  return trx;
}

// 3. Menyaring daftar transaksi berdasarkan jenis, metode bayar, tanggal, atau varian
function filterTransaksi(list: any[], tipeFilter: string, nilaiCari: string) {
  const hasil = [];
  for (const item of list) {
    if (tipeFilter === "JENIS" && item.jenis === nilaiCari) {
      hasil.push(item);
    } else if (tipeFilter === "METODE" && item.metodeBayar === nilaiCari) {
      hasil.push(item);
    } else if (tipeFilter === "TANGGAL" && item.tanggal === nilaiCari) {
      hasil.push(item);
    } else if (tipeFilter === "VARIAN" && item.item === nilaiCari) {
      hasil.push(item);
    }
  }
  return hasil;
}

// 4. Menghitung total pemasukan, pengeluaran, metode bayar, dan selisih kas
function hitungRekap(data: any) {
  let totalPcs = 0;
  let pemasukan = 0;
  let pengeluaran = 0;
  let tunai = 0;
  let qris = 0;

  for (const t of data.transaksi) {
    if (t.jenis === "PEMASUKAN") {
      totalPcs += t.jumlah;
      pemasukan += t.nominal;
      if (t.metodeBayar === "TUNAI") {
        tunai += t.nominal;
      } else if (t.metodeBayar === "QRIS") {
        qris += t.nominal;
      }
    } else if (t.jenis === "PENGELUARAN") {
      pengeluaran += t.nominal;
    }
  }

  return {
    totalPcs,
    pemasukan,
    pengeluaran,
    tunai,
    qris,
    selisih: pemasukan - (MODAL_HARIAN + pengeluaran),
  };
}

const rp = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const tanya = (q: string) => new Promise<string>((res) => rl.question(q, (ans) => res(ans.trim())));

function tampilMenu() {
  const { tanggal, waktu } = getWaktuNow();
  console.log(`\n=== SiFlow CLI (${tanggal} ${waktu}) ===`);
  console.log("1. Catat Pemasukan (Pilih Varian 1-5)");
  console.log("2. Catat Pengeluaran");
  console.log("3. Lihat Daftar Transaksi");
  console.log("4. Filter Transaksi (Jenis / Metode / Tanggal / Varian)");
  console.log("5. Rekap Harian");
  console.log("0. Keluar");
}

function tampilListTransaksi(list: any[]) {
  for (const t of list) {
    console.log(
      `#${t.id} | ${t.tanggal} ${t.waktu} | ${t.jenis} | ${t.item} | ${t.jumlah} pcs | ${rp(t.nominal)} | ${t.metodeBayar}`
    );
  }
}

async function main() {
  const data = muatData();
  let jalan = true;

  while (jalan) {
    tampilMenu();
    const pilih = await tanya("Pilih menu aplikasi (0-5): ");

    switch (pilih) {
      case "1": {
        for (let i = 0; i < VARIAN_LIST.length; i++) {
          console.log(`${i + 1}. ${VARIAN_LIST[i]}`);
        }
        const idxV = Number(await tanya("Pilih nomor varian (1-5): ")) - 1;
        const jml = Number(await tanya("Jumlah pcs: "));
        console.log("1. TUNAI\n2. QRIS");
        const met = await tanya("Pilih metode bayar (1-2): ");

        if (
          idxV < 0 ||
          idxV >= VARIAN_LIST.length ||
          !Number.isInteger(jml) ||
          jml <= 0 ||
          (met !== "1" && met !== "2")
        ) {
          console.log("[!] Input tidak valid.");
          break;
        }

        const varianDipilih = VARIAN_LIST[idxV];
        const total = hitungSubtotal(jml, HARGA_SATUAN);
        const metode = met === "1" ? "TUNAI" : "QRIS";
        const trx = tambahTransaksi(data, "PEMASUKAN", varianDipilih, jml, total, metode);

        console.log(
          `Data berhasil disimpan: #${trx.id} [${trx.tanggal} ${trx.waktu}] ${trx.item} (${trx.jumlah} pcs) = ${rp(trx.nominal)} [${trx.metodeBayar}]`
        );
        break;
      }

      case "2": {
        const namaPengeluaran = await tanya("Nama pengeluaran / bahan: ");
        const nom = Number(await tanya("Nominal pengeluaran (Rp): "));
        console.log("1. TUNAI\n2. QRIS");
        const met = await tanya("Pilih metode bayar (1-2): ");

        if (!namaPengeluaran || Number.isNaN(nom) || nom <= 0 || (met !== "1" && met !== "2")) {
          console.log("[!] Input tidak valid.");
          break;
        }

        const metode = met === "1" ? "TUNAI" : "QRIS";
        const trx = tambahTransaksi(data, "PENGELUARAN", namaPengeluaran, 1, nom, metode);

        console.log(
          `Data berhasil disimpan: #${trx.id} [${trx.tanggal} ${trx.waktu}] ${trx.item} = ${rp(trx.nominal)} [${trx.metodeBayar}]`
        );
        break;
      }

      case "3": {
        if (data.transaksi.length === 0) {
          console.log("[i] Belum ada transaksi.");
          break;
        }
        tampilListTransaksi(data.transaksi);
        break;
      }

      case "4": {
        console.log("\nPilih Jenis Filter:");
        console.log("1. Jenis (PEMASUKAN / PENGELUARAN)");
        console.log("2. Metode Pembayaran (TUNAI / QRIS)");
        console.log("3. Tanggal (YYYY-MM-DD)");
        console.log("4. Varian Rasa (1-5)");
        const jenis = await tanya("Pilih jenis filter (1-4): ");

        let hasil: any[] = [];
        let label = "";

        if (jenis === "1") {
          const f = await tanya("Pilih jenis (1=PEMASUKAN, 2=PENGELUARAN): ");
          if (f !== "1" && f !== "2") {
            console.log("[!] Pilihan tidak valid.");
            break;
          }
          const nilai = f === "1" ? "PEMASUKAN" : "PENGELUARAN";
          label = `jenis ${nilai}`;
          hasil = filterTransaksi(data.transaksi, "JENIS", nilai);
        } else if (jenis === "2") {
          const f = await tanya("Pilih metode pembayaran (1=TUNAI, 2=QRIS): ");
          if (f !== "1" && f !== "2") {
            console.log("[!] Pilihan tidak valid.");
            break;
          }
          const nilai = f === "1" ? "TUNAI" : "QRIS";
          label = `metode ${nilai}`;
          hasil = filterTransaksi(data.transaksi, "METODE", nilai);
        } else if (jenis === "3") {
          const tglInput = await tanya("Masukkan tanggal (YYYY-MM-DD, kosongkan untuk hari ini): ");
          const tanggalCari = tglInput || getWaktuNow().tanggal;
          label = `tanggal ${tanggalCari}`;
          hasil = filterTransaksi(data.transaksi, "TANGGAL", tanggalCari);
        } else if (jenis === "4") {
          for (let i = 0; i < VARIAN_LIST.length; i++) {
            console.log(`${i + 1}. ${VARIAN_LIST[i]}`);
          }
          const idxV = Number(await tanya("Pilih nomor varian (1-5): ")) - 1;
          if (idxV < 0 || idxV >= VARIAN_LIST.length) {
            console.log("[!] Pilihan varian tidak valid.");
            break;
          }
          const varianCari = VARIAN_LIST[idxV];
          label = `varian ${varianCari}`;
          hasil = filterTransaksi(data.transaksi, "VARIAN", varianCari);
        } else {
          console.log("[!] Pilihan filter tidak valid.");
          break;
        }

        if (hasil.length === 0) {
          console.log(`[i] Tidak ada transaksi untuk ${label}.`);
        } else {
          tampilListTransaksi(hasil);
        }
        break;
      }

      case "5": {
        const r = hitungRekap(data);
        console.log(
          `\nTotal Terjual: ${r.totalPcs} pcs | Pemasukan: ${rp(r.pemasukan)} (TUNAI: ${rp(r.tunai)}, QRIS: ${rp(r.qris)})`
        );
        console.log(
          `Pengeluaran: ${rp(r.pengeluaran)} | Modal Acuan: ${rp(MODAL_HARIAN)} | Selisih: ${rp(r.selisih)}`
        );
        break;
      }

      case "0":
        jalan = false;
        console.log("Terima kasih. Program selesai.");
        break;

      default:
        console.log("[!] Menu tidak tersedia.");
    }
  }

  rl.close();
}

main();