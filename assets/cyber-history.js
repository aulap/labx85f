/* Aulap Cyber History — arsip sejarah keamanan siber.
 * Tanggal mengikuti jenis peristiwa pada field event.
 */
(() => {
  'use strict';
  window.AulapCyberHistory = Object.freeze([
  {
    "date": "1988-11-02",
    "kind": "Worm",
    "name": "Morris Worm",
    "event": "Insiden",
    "summary": "Morris Worm menyerang komputer Unix yang terhubung ke internet awal melalui kelemahan layanan jaringan dan autentikasi. Infeksi berulang menghabiskan sumber daya komputer hingga layanan tidak dapat digunakan. Insiden ini mendorong pembentukan CERT/CC untuk koordinasi respons insiden.",
    "source": "FBI",
    "url": "https://www.fbi.gov/history/cases-and-criminals/morris-worm"
  },
  {
    "date": "1999-03-26",
    "kind": "Macro virus",
    "name": "Melissa",
    "event": "Wabah",
    "summary": "Melissa merupakan virus makro Microsoft Word yang memanfaatkan Outlook untuk mengirim salinan dokumen terinfeksi kepada kontak pengguna. Volume email memaksa sejumlah organisasi menghentikan layanan surat elektronik. Pembatasan makro dan penyaringan lampiran menjadi kontrol penting.",
    "source": "FBI",
    "url": "https://www.fbi.gov/history/cases-and-criminals/melissa-virus"
  },
  {
    "date": "2000-05-04",
    "kind": "Email worm",
    "name": "ILOVEYOU",
    "event": "Wabah",
    "summary": "ILOVEYOU menyebar melalui lampiran skrip Visual Basic yang menyamar sebagai surat cinta. Worm mengubah sejumlah jenis file dan mengirim salinan dirinya melalui kontak Outlook. Pemblokiran lampiran skrip dan penampilan ekstensi file membantu mengurangi risiko serupa.",
    "source": "History",
    "url": "https://www.history.com/articles/i-love-you-computer-worm"
  },
  {
    "date": "2001-07-12",
    "kind": "Network worm",
    "name": "Code Red (awal)",
    "event": "Kemunculan",
    "summary": "Code Red menyerang Microsoft IIS melalui kerentanan buffer overflow pada layanan Indexing Service (CVE-2001-0500). Server yang terinfeksi dapat mengalami perubahan halaman web dan pemindaian jaringan tanpa izin. Microsoft telah menyediakan pembaruan sebelum wabah.",
    "source": "CAIDA",
    "url": "https://www.caida.org/archive/code-red/"
  },
  {
    "date": "2001-07-19",
    "kind": "Network worm",
    "name": "Code Red (gelombang besar)",
    "event": "Gelombang wabah",
    "summary": "Gelombang kedua Code Red menyebar lebih cepat dibanding varian awal karena perubahan mekanisme pemilihan alamat jaringan. Pemindaian masif membebani jaringan dan server IIS. Insiden ini memperlihatkan dampak keterlambatan pemasangan patch pada layanan publik.",
    "source": "CAIDA",
    "url": "https://www.caida.org/archive/code-red/"
  },
  {
    "date": "2001-09-18",
    "kind": "Network worm",
    "name": "Nimda",
    "event": "Advisory awal",
    "summary": "Nimda menggabungkan penyebaran melalui email, folder bersama, halaman web terkompromi dan server IIS yang rentan. Banyaknya jalur infeksi menyulitkan isolasi perangkat. Pemulihan memerlukan penambalan server, pemeriksaan endpoint dan pembersihan file terinfeksi.",
    "source": "CERT/CC",
    "url": "https://seclists.org/cert/2001/22"
  },
  {
    "date": "2003-01-25",
    "kind": "Network worm",
    "name": "SQL Slammer",
    "event": "Wabah / advisory",
    "summary": "SQL Slammer mengeksploitasi kerentanan buffer overflow pada layanan resolusi Microsoft SQL Server 2000 (CVE-2002-0649). Penyebaran melalui UDP menghasilkan lalu lintas masif dan mengganggu konektivitas internet. Pembaruan SQL Server dan pembatasan akses jaringan merupakan mitigasi utama.",
    "source": "Microsoft",
    "url": "https://news.microsoft.com/source/2003/01/25/microsoft-statement-on-the-slammer-worm-attack/"
  },
  {
    "date": "2003-08-11",
    "kind": "Network worm",
    "name": "Blaster",
    "event": "Advisory awal",
    "summary": "Blaster mengeksploitasi kerentanan DCOM RPC Windows (CVE-2003-0352). Komputer terinfeksi dapat mengalami kegagalan layanan RPC dan restart berulang. Pembaruan MS03-026 dan firewall membantu menghentikan penyebaran.",
    "source": "Microsoft",
    "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/security-and-malware/blaster-worm-virus-alert"
  },
  {
    "date": "2004-04-30",
    "kind": "Network worm",
    "name": "Sasser",
    "event": "Peringatan awal",
    "summary": "Sasser memanfaatkan kerentanan LSASS Windows (CVE-2003-0533) tanpa memerlukan pembukaan lampiran email. Kegagalan layanan sistem menyebabkan restart dan gangguan operasional. Microsoft telah menerbitkan pembaruan MS04-011 sebelum wabah.",
    "source": "SANS ISC",
    "url": "https://dshield.org/diary.html?date=2004-04-30"
  },
  {
    "date": "2008-11-21",
    "kind": "Worm",
    "name": "Conficker",
    "event": "Advisory",
    "summary": "Conficker menginfeksi Windows melalui kelemahan layanan Server MS08-067 serta menyebar melalui jaringan dan media lepasan. Komputer terinfeksi dapat kehilangan akses ke layanan pembaruan keamanan. Penambalan, pembatasan akses jaringan dan pemeriksaan endpoint diperlukan.",
    "source": "Microsoft",
    "url": "https://learn.microsoft.com/en-us/security-updates/securitybulletins/2008/ms08-067"
  },
  {
    "date": "2010-06-17",
    "kind": "Industrial malware",
    "name": "Stuxnet",
    "event": "Laporan awal",
    "summary": "Stuxnet ditemukan dalam investigasi malware oleh VirusBlokAda. Analisis berikutnya mengidentifikasi manipulasi sistem kontrol industri Siemens Step7 dan PLC, termasuk perubahan proses fisik yang disembunyikan dari operator. Segmentasi jaringan industri dan pengawasan perubahan konfigurasi menjadi bagian penting pertahanan.",
    "source": "Symantec dossier",
    "url": "https://css.csail.mit.edu/6.858/2014/readings/stuxnet.pdf"
  },
  {
    "date": "2012-09-17",
    "kind": "Vulnerability",
    "name": "Java zero-day",
    "event": "Pengungkapan",
    "summary": "Kerentanan Java 7 memungkinkan pelanggaran batas sandbox pada lingkungan yang terdampak. Serangan terhadap pengguna browser memperlihatkan risiko plugin Java. Nonaktifkan plugin yang tidak diperlukan dan gunakan runtime yang didukung.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2012-4681"
  },
  {
    "date": "2014-04-07",
    "kind": "Vulnerability",
    "name": "Heartbleed",
    "event": "Pengungkapan",
    "summary": "Heartbleed (CVE-2014-0160) pada OpenSSL memungkinkan kebocoran isi memori proses melalui ekstensi TLS heartbeat. Informasi sensitif dapat terekspos tanpa meninggalkan jejak yang mudah dikenali. Pemulihan mencakup pembaruan OpenSSL, penggantian sertifikat dan rotasi kredensial yang berisiko.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2014-0160"
  },
  {
    "date": "2014-09-24",
    "kind": "Vulnerability",
    "name": "Shellshock",
    "event": "Pengungkapan",
    "summary": "Shellshock (CVE-2014-6271) merupakan kelemahan pemrosesan variabel lingkungan pada Bash. Layanan yang meneruskan input tidak tepercaya ke Bash dapat terdampak eksekusi perintah tanpa izin. Pembaruan Bash dan pemeriksaan layanan yang terekspos diperlukan.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2014-6271"
  },
  {
    "date": "2015-01-27",
    "kind": "Vulnerability",
    "name": "GHOST",
    "event": "Pengungkapan",
    "summary": "Kesalahan pengelolaan buffer pada glibc memengaruhi aplikasi yang menggunakan fungsi resolusi nama tertentu. Risiko bergantung pada cara aplikasi memanggil pustaka. Perbarui paket sistem dan mulai ulang layanan yang memuat pustaka lama.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2015-0235"
  },
  {
    "date": "2016-10-19",
    "kind": "Vulnerability",
    "name": "Dirty COW",
    "event": "Pengungkapan",
    "summary": "Kondisi race pada mekanisme copy-on-write kernel Linux memungkinkan peningkatan hak akses lokal. Kerentanan dikenal luas pada Oktober 2016. Pembaruan kernel dan reboot diperlukan untuk mengaktifkan perbaikan.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2016-5195"
  },
  {
    "date": "2016-10-21",
    "kind": "Botnet",
    "name": "Mirai / Dyn",
    "event": "Serangan DDoS",
    "summary": "Serangan terhadap Dyn mengganggu resolusi DNS sehingga pengguna kesulitan mengakses berbagai layanan internet. Sebagian lalu lintas berasal dari botnet Mirai yang menginfeksi perangkat IoT dengan autentikasi lemah. Penggantian kredensial bawaan, pembaruan firmware dan perlindungan DDoS membantu mengurangi risiko.",
    "source": "Riset akademik",
    "url": "https://research.google.com/pubs/archive/46301.pdf"
  },
  {
    "date": "2017-04-14",
    "kind": "Exploit",
    "name": "EternalBlue publik",
    "event": "Publikasi exploit",
    "summary": "Publikasi EternalBlue oleh Shadow Brokers memperluas risiko eksploitasi kelemahan SMBv1 Windows. Microsoft sebelumnya menerbitkan MS17-010 pada Maret 2017. Kerentanan tersebut kemudian terkait dengan penyebaran WannaCry dan NotPetya; penambalan serta penonaktifan SMBv1 menjadi prioritas.",
    "source": "CERT-EU",
    "url": "https://cert.europa.eu/publications/security-advisories/2017-012/"
  },
  {
    "date": "2017-05-12",
    "kind": "Ransomware worm",
    "name": "WannaCry",
    "event": "Wabah global",
    "summary": "WannaCry mengenkripsi file dan meminta tebusan, sekaligus menyebar melalui kerentanan SMB pada Windows yang belum ditambal. Gangguan meluas ke rumah sakit dan organisasi bisnis. Pembaruan MS17-010, segmentasi jaringan dan cadangan offline menjadi langkah pemulihan dan pencegahan.",
    "source": "Microsoft",
    "url": "https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/"
  },
  {
    "date": "2017-06-27",
    "kind": "Wiper / ransomware",
    "name": "NotPetya",
    "event": "Wabah global",
    "summary": "NotPetya bermula dari kompromi distribusi pembaruan perangkat lunak akuntansi M.E.Doc di Ukraina. Malware menyebar ke jaringan perusahaan dan merusak akses terhadap data; mekanisme pemulihannya tidak berfungsi seperti ransomware biasa. Pemisahan jaringan dan cadangan terisolasi diperlukan untuk membatasi dampak.",
    "source": "Microsoft",
    "url": "https://www.microsoft.com/en-us/security/blog/2017/06/27/new-ransomware-old-techniques-petya-adds-worm-capabilities/"
  },
  {
    "date": "2017-09-07",
    "kind": "Data breach",
    "name": "Equifax mengumumkan kebocoran",
    "event": "Pengungkapan",
    "summary": "Equifax mengumumkan kebocoran informasi pribadi konsumen pada 7 September 2017. Insiden terkait kerentanan Apache Struts yang belum ditambal. Data yang terekspos mencakup informasi identitas sensitif. Tanggal ini merupakan pengungkapan publik, bukan awal intrusi.",
    "source": "SEC / Equifax",
    "url": "https://www.sec.gov/Archives/edgar/data/33185/000003318517000026/exhibit99120170907.htm"
  },
  {
    "date": "2017-10-24",
    "kind": "Ransomware",
    "name": "Bad Rabbit",
    "event": "Laporan serangan",
    "summary": "Bad Rabbit menyebar melalui situs web terkompromi yang menawarkan pembaruan Adobe Flash palsu. Malware mengenkripsi data dan mengganggu sejumlah organisasi, terutama di Rusia dan Ukraina. Pembatasan instalasi perangkat lunak serta segmentasi jaringan membantu mengurangi penyebaran.",
    "source": "Kaspersky ICS CERT",
    "url": "https://ics-cert.kaspersky.com/publications/blog/2017/10/26/bad-rabbit/"
  },
  {
    "date": "2018-01-03",
    "kind": "Vulnerability",
    "name": "Meltdown",
    "event": "Pengungkapan",
    "summary": "Meltdown memungkinkan pembacaan data yang semestinya dilindungi melalui efek samping eksekusi spekulatif prosesor. Mitigasi melibatkan isolasi tabel halaman kernel dan pembaruan sistem operasi.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2017-5754"
  },
  {
    "date": "2018-01-03",
    "kind": "Vulnerability",
    "name": "Spectre",
    "event": "Pengungkapan",
    "summary": "Spectre memanfaatkan efek samping prediksi cabang prosesor untuk mengungkap informasi lintas batas keamanan tertentu. Mitigasi memerlukan kombinasi pembaruan perangkat lunak, microcode dan perubahan kompilasi.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2017-5753"
  },
  {
    "date": "2019-12-17",
    "kind": "Vulnerability",
    "name": "Citrix ADC / Gateway",
    "event": "Pengungkapan",
    "summary": "Kerentanan pada perangkat Citrix ADC dan Gateway memungkinkan eksekusi kode tanpa autentikasi. Perangkat akses jarak jauh menjadi sasaran penting karena posisinya di batas jaringan. Terapkan pembaruan dan audit konfigurasi serta log.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2019-19781"
  },
  {
    "date": "2020-08-11",
    "kind": "Vulnerability",
    "name": "Zerologon",
    "event": "Pengungkapan",
    "summary": "Kelemahan protokol Netlogon memungkinkan peningkatan hak akses terhadap domain controller Windows. Kompromi domain controller dapat berdampak pada seluruh identitas domain. Terapkan pembaruan dan konfigurasi penegakan Netlogon.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2020-1472"
  },
  {
    "date": "2020-12-13",
    "kind": "Supply chain",
    "name": "SolarWinds SUNBURST",
    "event": "Pengungkapan publik",
    "summary": "Pembaruan SolarWinds Orion yang telah disusupi membawa backdoor SUNBURST kepada pelanggan. Penyerang kemudian memilih sebagian lingkungan untuk aktivitas lanjutan. Insiden ini menyoroti perlunya pemeriksaan integritas distribusi perangkat lunak, pemantauan identitas dan investigasi aktivitas pascakompromi.",
    "source": "Mandiant / Google",
    "url": "https://cloud.google.com/blog/topics/threat-intelligence/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor"
  },
  {
    "date": "2021-03-02",
    "kind": "Vulnerability",
    "name": "Microsoft Exchange / ProxyLogon",
    "event": "Pengungkapan",
    "summary": "Microsoft mengungkap kerentanan Exchange Server lokal yang telah dieksploitasi dalam serangan. Kompromi dapat memungkinkan akses terhadap email dan pemasangan web shell. Pemasangan patch harus disertai investigasi karena pembaruan tidak menghapus akses yang telah ditanam.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2021-26855"
  },
  {
    "date": "2021-05-07",
    "kind": "Ransomware",
    "name": "Colonial Pipeline",
    "event": "Gangguan operasional",
    "summary": "Colonial Pipeline menghentikan operasi jaringan pipa setelah serangan ransomware terhadap lingkungan TI. Penghentian tersebut mengganggu distribusi bahan bakar di Amerika Serikat. Pemisahan TI dan teknologi operasional, autentikasi multifaktor serta rencana kesinambungan bisnis menjadi kontrol relevan.",
    "source": "US Department of Energy",
    "url": "https://www.energy.gov/ceser/colonial-pipeline-cyber-incident"
  },
  {
    "date": "2021-06-29",
    "kind": "Vulnerability",
    "name": "PrintNightmare",
    "event": "Pengungkapan",
    "summary": "Kerentanan Windows Print Spooler memungkinkan eksekusi kode dengan hak tinggi dalam kondisi tertentu. Pembaruan dan pembatasan instalasi driver printer diperlukan; nonaktifkan spooler pada server yang tidak memerlukannya.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2021-34527"
  },
  {
    "date": "2021-07-02",
    "kind": "Ransomware",
    "name": "Kaseya VSA",
    "event": "Serangan supply chain",
    "summary": "Serangan ransomware terhadap Kaseya VSA memanfaatkan platform pengelolaan TI untuk menjangkau pelanggan penyedia layanan terkelola. Kaseya meminta pelanggan menghentikan server VSA sementara. Pengamanan akses administratif dan pemantauan aktivitas platform manajemen jarak jauh menjadi prioritas.",
    "source": "CISA",
    "url": "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/2e6a462"
  },
  {
    "date": "2021-12-10",
    "kind": "Vulnerability",
    "name": "Log4Shell",
    "event": "Pengungkapan",
    "summary": "Log4Shell (CVE-2021-44228) merupakan kerentanan eksekusi kode jarak jauh pada Apache Log4j 2. Pustaka ini digunakan oleh banyak aplikasi Java, termasuk sebagai dependensi tidak langsung. Inventaris dependensi, pembaruan versi yang didukung dan pemeriksaan indikasi kompromi diperlukan.",
    "source": "CISA",
    "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a"
  },
  {
    "date": "2022-01-25",
    "kind": "Vulnerability",
    "name": "PwnKit",
    "event": "Pengungkapan",
    "summary": "Kesalahan penanganan argumen pada pkexec milik polkit memungkinkan pengguna lokal meningkatkan hak akses. Distribusi Linux merilis paket perbaikan. Inventaris host dan pembaruan polkit menjadi prioritas.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2021-4034"
  },
  {
    "date": "2022-03-07",
    "kind": "Vulnerability",
    "name": "Dirty Pipe",
    "event": "Pengungkapan",
    "summary": "Kesalahan pada pengelolaan buffer pipe kernel Linux memungkinkan modifikasi data pada page cache yang seharusnya hanya dapat dibaca. Dampaknya mencakup peningkatan hak akses lokal. Perbarui kernel dan reboot.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2022-0847"
  },
  {
    "date": "2023-05-31",
    "kind": "Vulnerability",
    "name": "MOVEit Transfer",
    "event": "Pengungkapan",
    "summary": "Kerentanan injeksi SQL pada MOVEit Transfer (CVE-2023-34362) terkait dengan pencurian data dari server transfer file. Organisasi perlu memasang pembaruan, memeriksa log dan menilai data yang mungkin terekspos.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-34362"
  },
  {
    "date": "2023-10-16",
    "kind": "Vulnerability",
    "name": "Cisco IOS XE Web UI",
    "event": "Pengungkapan",
    "summary": "Kerentanan antarmuka web IOS XE memungkinkan pembuatan akun dengan hak tinggi tanpa autentikasi pada perangkat terdampak. Batasi akses manajemen, pasang pembaruan dan periksa akun yang tidak dikenal.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-20198"
  },
  {
    "date": "2024-01-10",
    "kind": "Vulnerability",
    "name": "Ivanti Connect Secure",
    "event": "Pengungkapan",
    "summary": "Kelemahan autentikasi pada gateway Ivanti dapat digabungkan dengan kerentanan lain untuk mengompromikan perangkat. Isolasi perangkat yang dicurigai, ikuti panduan pemulihan vendor dan rotasi kredensial terkait.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-46805"
  },
  {
    "date": "2024-02-19",
    "kind": "Vulnerability",
    "name": "ConnectWise ScreenConnect",
    "event": "Pengungkapan",
    "summary": "Kelemahan autentikasi pada perangkat lunak akses jarak jauh ScreenConnect membuka risiko pengambilalihan server. Perbarui instalasi lokal dan tinjau akun administrator serta sesi akses jarak jauh.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-1709"
  },
  {
    "date": "2024-03-29",
    "kind": "Supply chain",
    "name": "XZ Utils",
    "event": "Pengungkapan",
    "summary": "Backdoor ditemukan pada distribusi XZ Utils versi 5.6.0 dan 5.6.1 (CVE-2024-3094). Kompromi proses distribusi pustaka berpotensi memengaruhi autentikasi SSH pada konfigurasi Linux tertentu. Pengguna versi terdampak perlu kembali ke paket tepercaya dan memeriksa integritas sistem.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-3094"
  },
  {
    "date": "2024-04-12",
    "kind": "Vulnerability",
    "name": "PAN-OS GlobalProtect",
    "event": "Pengungkapan",
    "summary": "Kerentanan injeksi perintah pada konfigurasi GlobalProtect tertentu memungkinkan eksekusi kode tanpa autentikasi. Terapkan pembaruan vendor dan periksa indikasi kompromi pada firewall.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-3400"
  },
  {
    "date": "2024-06-06",
    "kind": "Vulnerability",
    "name": "PHP CGI Windows",
    "event": "Pengungkapan",
    "summary": "Perbedaan interpretasi karakter pada Windows dapat menyebabkan injeksi argumen pada PHP CGI dalam konfigurasi tertentu. Perbarui PHP dan evaluasi paparan konfigurasi CGI.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-4577"
  },
  {
    "date": "2024-07-01",
    "kind": "Vulnerability",
    "name": "regreSSHion",
    "event": "Pengungkapan",
    "summary": "Kondisi race pada penanganan sinyal OpenSSH server dapat memungkinkan eksekusi kode jarak jauh pada platform tertentu. Perbarui paket OpenSSH dan batasi paparan layanan administrasi.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-6387"
  },
  {
    "date": "2025-01-08",
    "kind": "Vulnerability",
    "name": "Ivanti Connect Secure zero-day",
    "event": "Pengungkapan",
    "summary": "Kerentanan stack buffer overflow pada gateway Ivanti memungkinkan eksekusi kode tanpa autentikasi. Prioritaskan pembaruan perangkat publik dan ikuti panduan pemeriksaan integritas vendor.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-0282"
  },
  {
    "date": "2025-07-19",
    "kind": "Vulnerability",
    "name": "Microsoft SharePoint ToolShell",
    "event": "Pengungkapan",
    "summary": "Kerentanan SharePoint Server lokal memungkinkan eksekusi kode tanpa autentikasi. Pembaruan, rotasi machine keys sesuai panduan Microsoft dan investigasi kompromi diperlukan. SharePoint Online tidak termasuk produk terdampak.",
    "source": "NVD",
    "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-53770"
  },
  {
    "date": "2026-10-21",
    "kind": "Vulnerability",
    "name": "PHP2Shell",
    "event": "Pengungkapan dan patch",
    "summary": "Dua kerentanan kritis runtime PHP, CVE-2026-109618 dan CVE-2026-109619 (CVSS 4.0 9,2), berkaitan dengan pengelolaan memori saat terjadi kesalahan fatal. Dampaknya mencakup eksekusi kode jarak jauh tanpa autentikasi pada kondisi tertentu. Upaya serangan terdeteksi sebelum patch tersedia; eksploitasi berhasil kemudian dilaporkan dan kedua CVE masuk katalog KEV CISA pada 26 Oktober. Perbarui runtime PHP ke rilis keamanan terbaru, inventaris server publik dan investigasi indikasi kompromi. Pembaruan CMS saja tidak memperbaiki runtime.",
    "source": "Cloudflare / CISA (dilaporkan BleepingComputer)",
    "url": "https://www.bleepingcomputer.com/news/security/cisa-confirms-php2shell-vulnerabilities-now-exploited-in-attacks/"
  }
]);
})();
