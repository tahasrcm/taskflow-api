# Postman Test Ekran Görüntüleri

Tüm CRUD uçları Postman üzerinden test edilmiş ve başarıyla çalışmıştır.

| # | İşlem | İstek | Sonuç | Görüntü |
|---|-------|-------|-------|---------|
| 1 | Görev ekleme | `POST /tasks` | 201 Created | [1-gorev-ekle.png](1-gorev-ekle.png) |
| 2 | Görev listeleme | `GET /tasks` | 200 OK | [2-gorev-listele.png](2-gorev-listele.png) |
| 3 | Görev detayı | `GET /tasks/4` | 200 OK | [3-gorev-detay.png](3-gorev-detay.png) |
| 4 | Görev güncelleme | `PUT /tasks/4` | 200 OK | [4-gorev-guncelle.png](4-gorev-guncelle.png) |
| 5 | Görev silme | `DELETE /tasks/4` | 200 OK | [5-gorev-sil.png](5-gorev-sil.png) |

### 1. Görev Ekleme — `POST /tasks`
![Görev ekleme](1-gorev-ekle.png)

### 2. Görev Listeleme — `GET /tasks`
![Görev listeleme](2-gorev-listele.png)

### 3. Görev Detayı — `GET /tasks/4`
![Görev detayı](3-gorev-detay.png)

### 4. Görev Güncelleme — `PUT /tasks/4`
![Görev güncelleme](4-gorev-guncelle.png)

### 5. Görev Silme — `DELETE /tasks/4`
![Görev silme](5-gorev-sil.png)
