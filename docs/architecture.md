# Kiến trúc

Novel World Builder sử dụng monorepo TypeScript để chia sẻ kiểu dữ liệu và duy trì ranh giới rõ ràng giữa
giao diện, API và persistence.

## Thành phần

- `apps/web`: React + Vite, chịu trách nhiệm giao diện và trải nghiệm biên tập.
- `apps/api`: NestJS modular API, chứa use case và lớp giao tiếp HTTP.
- `packages/shared`: contract, enum và kiểu dữ liệu dùng chung.
- `database`: Prisma schema, migration và seed data.
- `docker`: image production cho API và web.

## Mô hình miền

`Novel` là aggregate cấp cao nhất. Mọi lore được chuẩn hóa thành `Document`; `DocumentLink` tạo knowledge
graph, `DocumentVersion` giữ lịch sử và `Tag` hỗ trợ phân loại linh hoạt.

## Nguyên tắc phát triển

1. Module nghiệp vụ không phụ thuộc vào giao diện.
2. Mọi input HTTP phải được validate.
3. Thay đổi schema phải đi qua Prisma migration.
4. Dữ liệu mở rộng theo từng loại tài liệu được đặt trong `metadata` JSONB; dữ liệu cần truy vấn hoặc ràng
   buộc thường xuyên phải có cột/model riêng.
5. Full-text search sẽ dùng PostgreSQL `tsvector` trong migration chuyên biệt khi triển khai module search.
