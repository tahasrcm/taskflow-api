# TASKFLOW API

Görev ve Proje Yönetim Sistemi için **Node.js + Express.js** ile geliştirilmiş bir REST API.
Görevlerin oluşturulması, listelenmesi, görüntülenmesi, güncellenmesi ve silinmesi (CRUD) desteklenir; tüm istekler bir **logger middleware** ile kayıt altına alınır.

> Projenin amacı ve senaryosu için: [docs/PROJE_TANITIM.md](docs/PROJE_TANITIM.md)

## Gereksinimler

- [Node.js](https://nodejs.org/) 18 veya üzeri (npm ile birlikte gelir)
- Testler için [Postman](https://www.postman.com/downloads/)

## Kurulum

1. Repoyu indirin:
   ```bash
   git clone https://github.com/tahasrcm/taskflow-api.git
   cd taskflow-api
   ```
2. Bağımlılıkları kurun:
   ```bash
   npm install
   ```
3. Sunucuyu başlatın:
   ```bash
   npm start
   ```
   Geliştirme sırasında dosya değiştikçe otomatik yeniden başlatma için:
   ```bash
   npm run dev
   ```
4. Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır. Farklı bir port için `PORT` ortam değişkenini ayarlayabilirsiniz.

## Klasör Yapısı

```
├── src/
│   ├── server.js               # Sunucuyu başlatır (port dinleme)
│   ├── app.js                  # Express uygulaması, middleware ve route kayıtları
│   ├── routes/
│   │   └── taskRoutes.js       # /tasks rotaları
│   ├── controllers/
│   │   └── taskController.js   # İstek/yanıt mantığı
│   ├── models/
│   │   └── taskModel.js        # JSON dosyası üzerinde veri işlemleri
│   ├── middleware/
│   │   ├── logger.js           # İstek loglama middleware'i
│   │   └── errorHandler.js     # 404 ve merkezi hata yönetimi
│   └── data/
│       └── tasks.json          # Görev verileri (örnek kayıtlarla)
├── docs/
│   └── PROJE_TANITIM.md        # Proje tanıtım dokümanı
├── postman/
│   └── TaskFlow.postman_collection.json
├── screenshots/                # Postman test ekran görüntüleri
├── logs/                       # Çalışma sırasında oluşur: requests.log
└── package.json
```

## Veri Modeli (Görev)

| Alan          | Tip    | Açıklama                                          |
|---------------|--------|---------------------------------------------------|
| `id`          | number | Otomatik artan benzersiz kimlik                    |
| `title`       | string | Görev başlığı (**zorunlu**)                         |
| `description` | string | Görev açıklaması                                   |
| `status`      | string | `todo` (varsayılan), `in-progress`, `completed`    |
| `priority`    | string | `low`, `medium` (varsayılan), `high`               |
| `assignee`    | string | Görevin atandığı çalışan                           |
| `project`     | string | Görevin ait olduğu proje                           |
| `dueDate`     | string | Bitiş tarihi (ör. `2026-12-31`)                    |
| `createdAt`   | string | Oluşturulma zamanı (otomatik)                      |
| `updatedAt`   | string | Son güncellenme zamanı (otomatik)                  |

## Endpoint'ler

| Method | Endpoint      | Açıklama                 | Başarılı Yanıt |
|--------|---------------|--------------------------|----------------|
| GET    | `/tasks`      | Tüm görevleri listeler   | 200            |
| GET    | `/tasks/:id`  | Bir görevin detayı       | 200            |
| POST   | `/tasks`      | Yeni görev oluşturur     | 201            |
| PUT    | `/tasks/:id`  | Görevi günceller         | 200            |
| PATCH  | `/tasks/:id`  | Görevi kısmen günceller  | 200            |
| DELETE | `/tasks/:id`  | Görevi siler             | 200            |

Hata durumlarında `400` (geçersiz veri / id), `404` (görev veya endpoint bulunamadı) ya da `500` döner.

### Örnek: Görev ekleme

```http
POST /tasks
Content-Type: application/json

{
  "title": "API testlerini yaz",
  "description": "Postman ile CRUD testleri",
  "priority": "high",
  "assignee": "musa",
  "project": "Web Portal",
  "dueDate": "2026-12-31"
}
```

Yanıt (`201 Created`):

```json
{
  "success": true,
  "message": "Görev oluşturuldu.",
  "data": {
    "id": 4,
    "title": "API testlerini yaz",
    "description": "Postman ile CRUD testleri",
    "status": "todo",
    "priority": "high",
    "assignee": "musa",
    "project": "Web Portal",
    "dueDate": "2026-12-31",
    "createdAt": "2026-12-10T12:00:00.000Z",
    "updatedAt": "2026-12-10T12:00:00.000Z"
  }
}
```

## Logger Middleware

Her istek; zaman damgası, HTTP metodu, endpoint, durum kodu ve süre bilgisiyle hem **konsola** hem de **`logs/requests.log`** dosyasına yazılır:

```
[2026-12-10T12:00:00.000Z] POST /tasks 201 - 4ms
```

## Postman ile Test

1. Postman'de **Import** → `postman/TaskFlow.postman_collection.json` dosyasını seçin.
2. Sunucu çalışırken koleksiyondaki istekleri sırayla gönderin: *Görev Ekle → Görevleri Listele → Görev Detayı → Görev Güncelle → Görev Sil*.
3. Koleksiyon `baseUrl` değişkenini (`http://localhost:3000`) kullanır; "Görev Ekle" isteği oluşturulan görevin id'sini `taskId` değişkenine otomatik kaydeder.

### Test Ekran Görüntüleri

Tüm görüntüler [`screenshots/`](screenshots/) klasöründedir.

| İşlem | İstek | Sonuç |
|-------|-------|-------|
| [Görev ekleme](screenshots/1-gorev-ekle.png) | `POST /tasks` | 201 Created |
| [Görev listeleme](screenshots/2-gorev-listele.png) | `GET /tasks` | 200 OK |
| [Görev detayı](screenshots/3-gorev-detay.png) | `GET /tasks/4` | 200 OK |
| [Görev güncelleme](screenshots/4-gorev-guncelle.png) | `PUT /tasks/4` | 200 OK |
| [Görev silme](screenshots/5-gorev-sil.png) | `DELETE /tasks/4` | 200 OK |

![Görev ekleme testi](screenshots/1-gorev-ekle.png)
