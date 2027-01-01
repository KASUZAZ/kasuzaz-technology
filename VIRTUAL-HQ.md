# KASUZAZ TECHNOLOGY Virtual Headquarters

## Menjalankan projek

Gunakan Node.js 22.13 atau lebih baharu dengan npm. Kod menggunakan Next.js App Router, React, TypeScript dan Three.js. Branch tempatan `feature/virtual-hq` bermula daripada `cbbcefb`. Tiada perubahan pada konfigurasi Vercel, migrasi, autentikasi atau kredensial.

```sh
npm ci
npm run dev
```

Buka [laman tempatan](http://localhost:3000/) atau [Standard View](http://localhost:3000/#top). Apabila npm tidak tersedia pada PATH, selepas pemasangan pakej, arahan setara untuk pembangunan ialah `node node_modules/next/dist/bin/next dev`.

Untuk menyemak binaan tempatan, hentikan pelayan pembangunan yang menggunakan direktori binaan yang sama dahulu.

```sh
npm test
npm run lint
npm run build
npm start -- --hostname 127.0.0.1 --port 3147
```

Laman dan pejabat boleh dipratonton tanpa pangkalan data. Simpanan borang, log masuk dan pentadbiran memerlukan konfigurasi server asal dalam [CRM-OPERATIONS.md](CRM-OPERATIONS.md). Gunakan pangkalan data ujian berasingan untuk ujian yang menulis rekod. Jangan letakkan rahsia dalam komponen klien atau pemboleh ubah `NEXT_PUBLIC_*`.

## Panduan pelawat

- Halaman utama memuatkan pejabat selepas HTML tersedia. Logo dan peratus menunjukkan peringkat pemuatan modul, tekstur, pembinaan objek dan bingkai pertama. Ini ukuran peringkat kerja, bukan peratus bait. Pilih **Skip Intro** untuk melangkau perjalanan kamera atau **View Website** untuk terus membaca.
- **Explore Office** membuka kawalan bebas. Gerakkan pandangan dengan menyeret tetikus atau menggunakan I, J, K, L. Gerakkan badan dengan WASD atau anak panah. Tekan Shift untuk bergerak lebih cepat. Skrol untuk zum, E untuk berinteraksi dan R untuk kembali. Esc menutup dialog atau meninggalkan kawalan kamera.
- Pada telefon, gunakan kayu bedik kiri, seret ruang kosong, cubit untuk zum dan ketik penanda atau ikon tangan. Giroskop ialah pilihan dalam Controls dan bergantung pada sokongan serta kebenaran pelayar. Sesetengah peranti memerlukan HTTPS.
- **Zones** membawa kamera ke salah satu daripada tujuh stesen. Ketik nombor untuk membuka maklumat perkhidmatan. **Visit zone** di dalam Solutions membuka semula stesen yang dipilih.
- **Graphics Settings** menawarkan Low, Medium, High, Ultra, empat waktu dan tiga keadaan cuaca. Low dan Medium menggunakan kurang zarah serta mematikan bayang dinamik. Had resolusi dan kualiti diturunkan jika kadar bingkai rendah. Kegagalan WebGL 2 atau prestasi yang terlalu rendah membuka Standard View.
- Bunyi disintesis melalui Web Audio selepas pelawat mengaktifkannya. Mod kurang gerakan melangkau perjalanan kamera dan menghentikan animasi persekitaran. Gunakan **Resume motion** untuk mengaktifkan animasi secara manual.

## Audit kandungan dan laluan

Versi asal tempatan dan halaman live menggunakan lima bahagian portfolio. Versi tersebut berbahasa Inggeris dan tidak mengandungi pemilih bahasa. Sejarah projek pada `d074adb:app/page.tsx` menyediakan nama, keterangan dan tag Solutions yang digunakan semula dalam `app/hq/services.ts`. Susunan sepadan dengan pilihan CRM. Projek serta maklumat hubungan menggunakan versi semasa.

| Laluan | Kandungan dan fungsi |
|---|---|
| `/`, `/#office`, `/#top` | Pembukaan, pejabat bebas, laman HTML |
| `/#solutions`, `/#solution-01` hingga `/#solution-07` | Web Development, Custom Systems, Digital Design, Cybersecurity, Cloud & Server, AI & Automation, IT Support |
| `/#projects`, `/#work` | Our Work / Projects, penapis asal, MiCoSTSkills, CyberGuard AI, Fox Clan, Merlimau Kita dan Exposure Hacker, pratonton, pautan projek dan hubungan |
| `/#experience` | Digital experience, Systems & automation, Infrastructure, Security dan Ongoing support |
| `/#about`, `/#company` | Company / About, Muhammad Aizul Haziq, profil, prinsip syarikat, resume dan sijil |
| `/#certificates` | 22 pratonton dan pautan dokumen asal termasuk paparan SSM yang disunting |
| `/#contact` | Jam Melaka, e-mel, telefon, WhatsApp, Linktree, GitHub, Instagram, TikTok, borang pelanggan baharu dan berulang, persetujuan serta nombor pesanan |
| `/#technology` | Komponen teknologi asal dengan empat lapisan interaktif. Soalan lazim turut dipaparkan dalam Standard View |
| `/privacy`, `/admin`, `/admin/login` | Notis privasi, Client Studio dan log masuk |
| `/api/requests` | POST pertanyaan projek dengan kunci permintaan asal |
| `/api/admin/session` | POST dan DELETE sesi |
| `/api/admin/clients`, `/api/admin/clients/[id]`, `/api/admin/projects/[id]` | Carian, butiran pelanggan, perubahan profil, status, harga, bayaran dan penyelenggaraan |
| `/robots.txt`, `/sitemap.xml` | Indeks laluan awam. Metadata asal dikekalkan bersama Open Graph dan data Organization |

## Reka bentuk dan penyelenggaraan

Rujukan [Rao Muhammad Hamza](https://www.raomuhammadhamza.tech/) menggunakan fokus meja, robot, tingkap bandar, cahaya hangat dan sejuk, penanda objek, navigasi bawah dan pautan hash. Pemerhatian melalui pelayar meliputi susun atur dan navigasi. Kod, tekstur dan model rujukan tidak diimport. Pengalaman KASUZAZ menggunakan kamera orang pertama, papan tanda logo rasmi dan kandungan HTML yang boleh ditatal.

Fail utama berada dalam `app/hq`.

| Fail | Tanggungjawab |
|---|---|
| `../immersive-portfolio.tsx`, `navigation.tsx`, `services.ts`, `hq.css` | Kandungan, hash, menu, portfolio dan gaya responsif |
| `office.tsx`, `types.ts`, `sound.ts` | Dialog, pemuatan, kawalan sentuh, tetapan, bunyi, kitaran hayat dan fallback |
| `scene.ts`, `lighting.ts`, `geometry.ts` | Import dinamik, paparan, PMREM persekitaran, geometri dikongsi, instancing dan pelupusan sumber |
| `room.ts`, `workstation.ts`, `city.ts` | Perabot, peralatan, bandar, kenderaan, cuaca dan waktu |
| `robot.ts` | Rig sendi tegar, kinematik songsang dua segmen, kepala, tangan dan jari |
| `displays.ts` | Atlas tekstur dinamik dengan data demonstrasi. Tiada panggilan API CRM |
| `controls.ts`, `plan.ts` | Input, kamera, had lantai, perlanggaran, laluan dan koordinat tujuh zon |

Unit dunia ialah meter. X dan Z ialah pelan lantai. Y ialah ketinggian. Kemas kini `obstacles` apabila memindahkan perabot, dan laraskan `eye` serta `at` setiap zon. Jangan gabungkan sendi bergerak ke dalam kumpulan statik yang melalui `batch()`. Catat lesen jika menambah aset pihak ketiga.

Model dibina secara prosedural semasa runtime. Tiada fail GLB, Draco, Meshopt, KTX2 atau HDRI luaran. Pencahayaan menggunakan bahan PBR, PMREM daripada RoomEnvironment, bayang dinamik dan tekstur cahaya prosedural. Pantulan kaca ialah anggaran. Imej projek, pengasas dan sijil asal dibaca dari `public` dengan pengoptimuman imej Next.js. Pemandangan bandar ialah interpretasi, bukan pemetaan lokasi sebenar.

## Semakan sebelum penerbitan

1. Jalankan ujian dan binaan. Ujian HQ menyemak aset, padanan kategori, gerakan dan laluan pejalan kaki. Ujian CRM asal menyemak pengesahan data.
2. Sahkan paparan pada komputer dan telefon fizikal dengan dan tanpa pengurangan gerakan. Semak putaran berulang, perlanggaran, zum, lokasi kamera, gerakan robot, audio, giroskop, prestasi GPU dan penggunaan bateri. Sasaran 60 FPS komputer dan 30 FPS telefon perlu diukur pada peranti sasaran.
3. Buka setiap bahagian, cuba navigasi papan kekunci, penapis dan dokumen. Sahkan aliran borang dan pentadbir pada persekitaran ujian terkawal sebelum menggunakan data sebenar.
4. Dapatkan kelulusan pemilik sebelum sebarang perubahan production.
