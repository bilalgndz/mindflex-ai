# MindFlex AI Career DNA

Mobil öncelikli React kariyer uyumu testi. Beş sorunun tamamı cevaplandıktan sonra kullanıcı bilgilerini Firestore'a kaydeder; kişiselleştirilmiş sonuç yalnızca kayıt onayından sonra gösterilir.

## Yerel kurulum

Node.js 20.19+ veya 22.12+ gerekir.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

`.env.local` içindeki değerleri Firebase web uygulamanızın yapılandırmasıyla değiştirin. Üretim kontrolü:

```powershell
npm run build
npm run preview
```

## Firebase kurulumu

1. [Firebase Console](https://console.firebase.google.com/) içinde proje ve Web App oluşturun.
2. Firestore Database'i etkinleştirin.
3. Web App yapılandırmasındaki değerleri `.env.local` dosyasına girin.
4. Aşağıdaki güvenlik kurallarını yayınlayın. Üretimde ayrıca Firebase App Check ve oran sınırlama kullanılması önerilir.

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /careerQuizLeads/{leadId} {
      allow create, update: if request.resource.data.keys().hasAll([
        'submissionId', 'name', 'email', 'answers', 'calculatedCareer',
        'careerId', 'score', 'careerScores', 'createdAt'
      ])
      && request.resource.data.submissionId == leadId
      && request.resource.data.name is string
      && request.resource.data.name.size() >= 2
      && request.resource.data.name.size() <= 80
      && request.resource.data.email is string
      && request.resource.data.email.size() <= 254
      && request.resource.data.answers is map
      && request.resource.data.answers.size() == 5
      && request.resource.data.score is number
      && request.resource.data.score >= 0
      && request.resource.data.score <= 100;
      allow read, delete: if false;
    }
  }
}
```

Her quiz oturumu benzersiz bir belge kimliği kullanır. Aynı gönderimin ağ hatası nedeniyle tekrar denenmesi yeni bir lead oluşturmak yerine aynı belgeyi günceller.

## Vercel dağıtımı

1. Depoyu Vercel'e aktarın ve Vite preset'ini seçin.
2. Build command: `npm run build`; output directory: `dist`.
3. `.env.example` içindeki tüm `VITE_FIREBASE_*` değişkenlerini Vercel Project Settings → Environment Variables alanına ekleyin.
4. Deploy edin. Ortam değişkeni değişikliklerinden sonra yeni deployment oluşturun.

## Yapı

```text
src/components/     Erişilebilir ekran ve UI bileşenleri
src/data/           Sorular ve kariyer profilleri
src/utils/scoring.ts Normalize edilmiş, eksiksiz cevap zorunlu puanlama
src/lib/            Firebase başlangıcı ve idempotent lead kaydı
```
