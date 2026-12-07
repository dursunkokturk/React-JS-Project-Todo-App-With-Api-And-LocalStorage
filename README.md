# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# TR
# Todo Uygulaması

React ve Vite ile geliştirilmiş, katmanlı mimariye sahip bir görev (todo) uygulaması. Görevler [DummyJSON](https://dummyjson.com/todos) API'sinden çekilir, kullanıcının eklediği görevler ve tema tercihi `localStorage` üzerinde saklanır.

**Canlı demo:** https://dursunkokturk.github.io/React-JS-Project-Todo-App-With-Api-And-LocalStorage

## Özellikler

- API'den başlangıç görevlerini çekme (yükleniyor ve hata durumları dahil)
- Yeni görev ekleme (buton yerine `Enter` tuşuyla)
- Görevi tamamlandı olarak işaretleme / geri alma
- Tek görevi silme ve tamamlananların tümünü temizleme (onay modalı ile)
- Görevleri **All / Active / Completed** olarak filtreleme
- Tamamlanmamış görev sayacı
- Açık / koyu tema desteği (tercih `localStorage`'da saklanır)
- Mobil ve masaüstü uyumlu tasarım

## Kullanılan Teknolojiler

| Teknoloji | Kullanım |
|-----------|----------|
| React 19 | Arayüz ve hook'lar |
| Vite | Geliştirme sunucusu ve build |
| DummyJSON | Örnek REST API |
| localStorage | Kullanıcı görevleri ve tema kalıcılığı |
| gh-pages | GitHub Pages'e yayınlama |

## Mimari

Proje, bağımlılıkların tek yönde aktığı katmanlı bir yapıya sahiptir:

```
components  →  hooks  →  repositories  →  services
   (UI)      (durum ve    (veri kaynağı     (fetch ve
              akış)        birleştirme)     localStorage)
```

| Katman | Sorumluluk |
|--------|-----------|
| `components/` | Sadece görünüm. Veri kaynağını bilmez, props alır ve olay yukarı iletir. |
| `hooks/` | Uygulama durumu ve iş akışı (`useTodos`, `useTheme`, `useConfirmModal`). |
| `repositories/` | API ve `localStorage` verisini tek noktadan birleştirir. |
| `services/` | Dış dünyayla konuşan en alt katman (HTTP isteği, storage erişimi). |
| `utils/` | Saf iş mantığı fonksiyonları (filtreleme, toggle, sayma). |
| `config/` | Sabitler (API adresi, storage anahtarları, filtre ve modal tipleri). |

Bu sayede örneğin gerçek bir backend'e geçmek için yalnızca `services/` ve `repositories/` katmanlarını değiştirmek yeterlidir.

## Klasör Yapısı

```
src/
├── assets/img/                  # Görseller ve ikonlar
├── components/
│   ├── ConfirmModal.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── NewTodoInput.jsx
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── config/
│   └── constants.js
├── hooks/
│   ├── useConfirmModal.js
│   ├── useTheme.js
│   └── useTodos.js
├── repositories/
│   └── todoRepository.js
├── services/
│   ├── storageService.js
│   └── todoApiService.js
├── utils/
│   └── todoUtils.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Kurulum

Gereksinimler: [Node.js](https://nodejs.org/) (LTS sürüm önerilir) ve npm.

```bash
# Projeyi klonla
git clone https://github.com/dursunkokturk/React-JS-Project-Todo-App-With-Api-And-LocalStorage.git

# Klasöre gir
cd React-JS-Project-Todo-App-With-Api-And-LocalStorage

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde açılır. `vite.config.js` içinde `base` tanımlı olduğu için yerelde adres `/React-JS-Project-Todo-App-With-Api-And-LocalStorage/` ile devam edebilir. Terminalde yazan adresi kullan.

## Kullanılabilir Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Üretim için `dist/` klasörünü oluşturur |
| `npm run preview` | Build çıktısını yerelde önizler |
| `npm run lint` | ESLint ile kodu kontrol eder |
| `npm run deploy` | Build alır ve `dist/` klasörünü GitHub Pages'e yayınlar |

## GitHub Pages'e Yayınlama

```bash
npm run deploy
```

Bu komut önce `predeploy` ile build alır, ardından `gh-pages` paketiyle `dist/` klasörünü `gh-pages` dalına gönderir. Repo ayarlarında **Settings → Pages** bölümünden kaynağın `gh-pages` dalı olduğundan emin ol.

## Veri Akışı

1. Uygulama açılınca `todoRepository.getAll()` çağrılır.
2. Repository, API'den gelen görevleri alır ve `localStorage`'daki kullanıcı görevleriyle birleştirir (kullanıcı görevleri listenin başında).
3. Kullanıcının eklediği, tamamladığı veya sildiği görevler `localStorage`'a yazılır.
4. Tema tercihi `theme` anahtarıyla, kullanıcı görevleri `userTodos` anahtarıyla saklanır.

## Bilinen Sınırlamalar

- DummyJSON gerçek veri kaydetmediği için, API'den gelen görevler üzerinde yapılan değişiklikler (tamamlama, silme) sayfa yenilenince sıfırlanır. Kalıcı olan yalnızca kullanıcının kendi eklediği görevlerdir.
- Arayüzdeki "Drag and drop to reorder list" yazısı şimdilik yalnızca tasarımın parçasıdır, sürükle-bırak sıralama henüz eklenmemiştir.

## Yapılabilecek Geliştirmeler

- Sürükle-bırak ile görev sıralama
- Görev düzenleme
- Birim testleri (`todoUtils`, `todoRepository`)
- Gerçek bir backend entegrasyonu

-----------------------------------------------------------------------------------

# EN
# Todo App

A todo app built with React and Vite, using a layered architecture. Tasks are fetched from the [DummyJSON](https://dummyjson.com/todos) API, while user-created tasks and the theme preference are stored in `localStorage`.

**Live demo:** https://dursunkokturk.github.io/React-JS-Project-Todo-App-With-Api-And-LocalStorage

## Features

- Fetch initial tasks from the API (with loading and error states)
- Add new tasks (with the `Enter` key instead of a button)
- Mark tasks as completed / undo
- Delete a single task or clear all completed tasks (with a confirmation modal)
- Filter tasks by **All / Active / Completed**
- Counter for remaining (incomplete) tasks
- Light / dark theme support (preference is saved in `localStorage`)
- Responsive design for mobile and desktop

## Tech Stack

| Technology | Usage |
|------------|-------|
| React 19 | UI and hooks |
| Vite | Dev server and build |
| DummyJSON | Sample REST API |
| localStorage | Persistence for user tasks and theme |
| gh-pages | Deployment to GitHub Pages |

## Architecture

The project uses a layered structure where dependencies flow in one direction only:

```
components  →  hooks  →  repositories  →  services
    (UI)      (state &    (data source      (fetch &
               flow)        merging)        localStorage)
```

| Layer | Responsibility |
|-------|----------------|
| `components/` | View only. Knows nothing about the data source; receives props and passes events upward. |
| `hooks/` | Application state and workflow (`useTodos`, `useTheme`, `useConfirmModal`). |
| `repositories/` | Combines API and `localStorage` data in a single place. |
| `services/` | Lowest layer that talks to the outside world (HTTP requests, storage access). |
| `utils/` | Pure business logic functions (filtering, toggling, counting). |
| `config/` | Constants (API URL, storage keys, filter and modal types). |

This means that, for example, switching to a real backend only requires changing the `services/` and `repositories/` layers.

## Project Structure

```
src/
├── assets/img/                  # Images and icons
├── components/
│   ├── ConfirmModal.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── NewTodoInput.jsx
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── config/
│   └── constants.js
├── hooks/
│   ├── useConfirmModal.js
│   ├── useTheme.js
│   └── useTodos.js
├── repositories/
│   └── todoRepository.js
├── services/
│   ├── storageService.js
│   └── todoApiService.js
├── utils/
│   └── todoUtils.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Getting Started

Requirements: [Node.js](https://nodejs.org/) (LTS version recommended) and npm.

```bash
# Clone the project
git clone https://github.com/dursunkokturk/React-JS-Project-Todo-App-With-Api-And-LocalStorage.git

# Enter the folder
cd React-JS-Project-Todo-App-With-Api-And-LocalStorage

# Install dependencies
npm install

# Start the dev server
npm run dev
```

By default, the app runs at `http://localhost:5173`. Since `base` is defined in `vite.config.js`, the local URL may continue with `/React-JS-Project-Todo-App-With-Api-And-LocalStorage/`. Use the address shown in your terminal.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the `dist/` folder for production |
| `npm run preview` | Previews the build output locally |
| `npm run lint` | Checks the code with ESLint |
| `npm run deploy` | Builds and publishes the `dist/` folder to GitHub Pages |

## Deploying to GitHub Pages

```bash
npm run deploy
```

This command first builds the project via `predeploy`, then pushes the `dist/` folder to the `gh-pages` branch using the `gh-pages` package. In your repository settings, go to **Settings → Pages** and make sure the source is the `gh-pages` branch.

## Data Flow

1. When the app loads, `todoRepository.getAll()` is called.
2. The repository fetches tasks from the API and merges them with the user tasks stored in `localStorage` (user tasks appear at the top of the list).
3. Tasks that the user adds, completes, or deletes are written to `localStorage`.
4. The theme preference is stored under the `theme` key, and user tasks under the `userTodos` key.

## Known Limitations

- DummyJSON does not actually persist data, so changes made to API tasks (completing, deleting) are reset when the page is refreshed. Only tasks created by the user are persistent.
- The "Drag and drop to reorder list" text in the UI is currently just part of the design; drag-and-drop reordering has not been implemented yet.

## Possible Improvements

- Drag-and-drop task reordering
- Task editing
- Unit tests (`todoUtils`, `todoRepository`)
- Real backend integration
