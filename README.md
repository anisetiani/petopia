# Petopia

## Resource MockAPI

| Field     | Tipe   | Wajib | Contoh      |
| --------- | ------ | ----- | ----------- |
| `name`    | string | Ya    | Mochi       |
| `species` | string | Ya    | Kucing      |
| `breed`   | string | Tidak | Persia      |
| `gender`  | string | Tidak | Betina      |
| `age`     | string | Tidak | 2 tahun     |
| `owner`   | string | Tidak | Ananda      |
| `photo`   | string | Tidak | https://... |
| `status`  | string | Tidak | Aktif       |

## Menjalankan aplikasi

```sh
npm install
cp .env.example .env
```

Isi `.env` dengan endpoint resource `pets` dari MockAPI, misalnya:

```sh
VITE_API_URL=https://PROJECT_ID.mockapi.io/api/v1/pets
VITE_USERS_API_URL=https://PROJECT_ID.mockapi.io/api/v1/users
```

Login dan register menggunakan resource `users` yang sama. Resource tersebut perlu memiliki field `name`, `avatar`, `email`, `password`, dan `role`.

> Catatan: autentikasi MockAPI ini dibuat untuk demo/pembelajaran. Password masih tersimpan sebagai data biasa dan tidak cocok untuk production.

Lalu jalankan:

```sh
npm run dev
```

Untuk build produksi:

```sh
npm run build
```
