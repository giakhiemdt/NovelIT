# Novel World Builder

Hệ thống quản lý tri thức dành cho tác giả xây dựng tiểu thuyết dài tập và các vũ trụ hư cấu quy mô lớn.
Ứng dụng tập trung vào việc lưu trữ lore, quản lý timeline, liên kết nhân vật/sự kiện và giữ tính nhất quán
trong quá trình sáng tác dài hạn.

## Trạng thái

Repository hiện là foundation `v0.1.0`, gồm:

- React + Vite frontend.
- NestJS REST API với health check và CRUD nền tảng cho Novel.
- PostgreSQL + Prisma schema cho Novel, Document, Link, Version và Tag.
- Shared TypeScript package.
- Docker Compose cho môi trường chạy đầy đủ.
- ESLint, Prettier, strict TypeScript và GitHub Actions CI.

## Yêu cầu

- Node.js 22+
- pnpm 11+
- Docker và Docker Compose (khuyến nghị)

## Bắt đầu nhanh

```bash
cp .env.example .env
pnpm install
docker compose up -d postgres
pnpm db:generate
pnpm db:deploy
pnpm db:seed
pnpm dev
```

Sau khi khởi động:

- Web: <http://localhost:5173>
- API health: <http://localhost:3000/api/health>
- API novels: <http://localhost:3000/api/novels>

## Chạy toàn bộ bằng Docker

```bash
docker compose up --build
```

API container tự động chạy các migration đã được commit trước khi khởi động.

- Web: <http://localhost:8080>
- API: <http://localhost:3000/api>
- PostgreSQL: `localhost:5432`

## Lệnh thường dùng

```bash
pnpm dev             # Chạy web và API
pnpm build           # Build toàn bộ workspace
pnpm lint            # Kiểm tra ESLint
pnpm typecheck       # Kiểm tra TypeScript
pnpm format          # Format mã nguồn
pnpm check           # Chạy toàn bộ quality gate
pnpm db:studio       # Mở Prisma Studio
pnpm db:migrate      # Tạo/chạy migration development
pnpm db:deploy       # Chạy migration trong production
```

## Cấu trúc repository

```text
.
├── apps/
│   ├── api/          # NestJS API
│   └── web/          # React frontend
├── database/         # Prisma schema, migrations, seed
├── docker/           # Production Dockerfiles
├── docs/             # Tài liệu kiến trúc
├── packages/
│   └── shared/       # Shared types và constants
└── docker-compose.yml
```

Xem thêm [tài liệu kiến trúc](docs/architecture.md).

## API hiện có

| Method   | Endpoint          | Mô tả               |
| -------- | ----------------- | ------------------- |
| `GET`    | `/api/health`     | Kiểm tra trạng thái |
| `GET`    | `/api/novels`     | Danh sách bộ truyện |
| `POST`   | `/api/novels`     | Tạo bộ truyện       |
| `GET`    | `/api/novels/:id` | Chi tiết bộ truyện  |
| `PATCH`  | `/api/novels/:id` | Cập nhật bộ truyện  |
| `DELETE` | `/api/novels/:id` | Xóa bộ truyện       |

## Đưa repository lên GitHub

```bash
git add .
git commit -m "chore: initialize Novel World Builder"
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Repository đã được khởi tạo sẵn với nhánh `main`; bạn chỉ cần tạo repository trống trên GitHub rồi chạy các
lệnh trên.

Không commit file `.env`, thông tin đăng nhập thật hoặc dữ liệu PostgreSQL cục bộ.

## Roadmap

- Document CRUD và Markdown editor có auto-save.
- Full-text search bằng PostgreSQL.
- Tag và document linking UI.
- Version history và diff.
- Character relationship graph, lore graph và multi-layer timeline.
- Authentication và phân quyền khi nhu cầu cộng tác xuất hiện.

## License

[MIT](LICENSE)
