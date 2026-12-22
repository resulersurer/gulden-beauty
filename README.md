# GMVA Beauty

GMVA Beauty için Next.js App Router, Neon PostgreSQL, Drizzle ORM ve Vercel uyumlu premium güzellik stüdyosu uygulaması.

## Kurulum

1. `cp .env.example .env.local` ile ortam dosyasını oluşturun ve Neon Console’dan `DATABASE_URL` ekleyin. Vercel’de Production, Preview ve Development ortamlarına ayrı değerler tanımlayın.
2. `npm install` ardından `npm run db:generate` ve `npm run db:migrate` çalıştırın. Başlangıç hizmetleri için `npm run db:seed` kullanın.
3. `npm run dev` ile geliştirme sunucusunu başlatın; deploy için GitHub repository’sini Vercel’e bağlayıp production branch olarak `main` seçin. Domain Settings’ten `gmvabeauty.com` ekleyin.

## Notlar

`DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` ve admin bilgileri asla kaynak koda eklenmemelidir. Galeri yükleme endpoint’i Vercel Blob token’ı hazır olduğunda yönetim paneline bağlanacak şekilde ayrıştırılmıştır. Admin kimlik doğrulaması ve randevu takvimi üretim öncesi ayrıca etkinleştirilmelidir; `/admin` mevcut dashboard temelidir.
