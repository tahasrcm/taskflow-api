# TASKFLOW — Proje Tanıtım Dokümanı

**Görev ve Proje Yönetim Sistemi API'si**
Node.js ile Backend Programlama — Bitirme Projesi

## 1. Amaç

TASKFLOW, bir yazılım ekibinin görevlerini tek bir merkezden yönetebilmesi için geliştirilmiş bir REST API'dir. Projenin amacı; Node.js ve Express.js ile sunucu geliştirme, REST API tasarımı, routing, middleware kullanımı, CRUD operasyonları ve JSON tabanlı veri yönetimi becerilerini gerçek hayata yakın bir senaryo üzerinde uygulamaktır.

## 2. Senaryo

Bir yazılım şirketi; ekip içindeki görevleri, projeleri ve çalışanların sorumluluklarını takip etmek istemektedir. Şu an görevler dağınık şekilde (mesajlaşma uygulamaları, tablolar vb.) izlendiği için kimin hangi işle ilgilendiği, hangi işlerin tamamlandığı ve hangilerinin öncelikli olduğu net görülememektedir.

TASKFLOW bu sorunu şu şekilde çözer:

- Yöneticiler yeni bir görev **oluşturur** ve bir çalışana (**assignee**) ve projeye bağlar.
- Görevlere bir **öncelik** (`low`, `medium`, `high`) ve **bitiş tarihi** verilir.
- Çalışanlar görev ilerledikçe **durumu** günceller: `todo` → `in-progress` → `completed`.
- Ekip tüm görevleri **listeleyebilir**, tek bir görevin **detayına** bakabilir; artık gerekmeyen görevler **silinebilir**.

API herhangi bir arayüzden bağımsızdır; web, mobil veya masaüstü bir istemci bu uçları kullanarak bir görev paneli oluşturabilir.

## 3. Sistem Özeti

### Teknolojiler
- **Node.js** — çalışma ortamı
- **Express.js** — HTTP sunucusu ve routing
- **JSON dosyası** (`src/data/tasks.json`) — veri saklama
- **Postman** — API testleri

### Mimari
Proje katmanlı bir yapıda düzenlenmiştir; her katmanın tek bir sorumluluğu vardır:

| Katman        | Dosya                          | Sorumluluk                                         |
|---------------|--------------------------------|----------------------------------------------------|
| Sunucu        | `server.js`, `app.js`          | Uygulamayı başlatma, middleware ve route kaydı      |
| Routing       | `routes/taskRoutes.js`         | URL ve HTTP metotlarını controller'lara bağlama     |
| Controller    | `controllers/taskController.js`| İstek doğrulama, uygun durum kodu ile yanıt verme  |
| Model         | `models/taskModel.js`          | JSON dosyasında okuma/yazma (CRUD)                 |
| Middleware    | `middleware/logger.js`         | Tüm istekleri konsola ve log dosyasına kaydetme    |
| Middleware    | `middleware/errorHandler.js`   | 404 ve beklenmeyen hataları tek noktada yönetme    |

İstek akışı: **İstek → express.json() → Logger → Router → Controller → Model → Yanıt**

### Veri Modeli — Görev
`id`, `title` (zorunlu), `description`, `status`, `priority`, `assignee`, `project`, `dueDate`, `createdAt`, `updatedAt`

### Endpoint'ler

| İşlem             | Method   | Endpoint      |
|-------------------|----------|---------------|
| Görev ekleme      | POST     | `/tasks`      |
| Görev listeleme   | GET      | `/tasks`      |
| Görev detayı      | GET      | `/tasks/:id`  |
| Görev güncelleme  | PUT/PATCH| `/tasks/:id`  |
| Görev silme       | DELETE   | `/tasks/:id`  |

### Temel Özellikler
- Eksiksiz **CRUD** operasyonları ve doğru HTTP durum kodları (200, 201, 400, 404, 500)
- **Logger middleware**: her isteğin zaman damgası, metodu, endpoint'i, durum kodu ve süresi `logs/requests.log` dosyasına ve konsola yazılır
- Temel veri kontrolleri: `title` zorunludur; `status` ve `priority` yalnızca tanımlı değerleri alabilir
- Merkezi hata yönetimi: bilinmeyen endpoint'ler ve bozuk JSON gövdeleri anlaşılır mesajlarla yanıtlanır

## 4. Test

Tüm CRUD uçları Postman ile test edilmiştir. Koleksiyon `postman/` klasöründe, ekran görüntüleri `screenshots/` klasöründedir. Kurulum ve çalıştırma adımları için `README.md` dosyasına bakınız.
