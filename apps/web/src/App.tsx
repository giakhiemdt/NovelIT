import { FeatureCard } from './components/FeatureCard';

const features = [
  {
    label: 'Tài liệu',
    value: 'Markdown',
    description: 'Một mô hình thống nhất cho nhân vật, thế giới, arc và ghi chú.',
  },
  {
    label: 'Liên kết',
    value: 'Knowledge Graph',
    description: 'Theo dõi quan hệ giữa mọi thành phần trong vũ trụ truyện.',
  },
  {
    label: 'Lịch sử',
    value: 'Versioning',
    description: 'Lưu phiên bản để đối chiếu và khôi phục thay đổi.',
  },
];

export function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/" aria-label="Novel World Builder">
          NWB
        </a>
        <span className="status">Foundation v0.1</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">Knowledge system for storytellers</p>
        <h1>Một nơi duy nhất cho toàn bộ thế giới truyện.</h1>
        <p className="lede">
          Quản lý lore, nhân vật, timeline và các mối liên hệ mà không đánh mất tính nhất quán.
        </p>
        <div className="actions">
          <button type="button">Tạo bộ truyện</button>
          <a href="http://localhost:3000/api/health">Kiểm tra API</a>
        </div>
      </section>

      <section className="features" aria-label="Các khả năng cốt lõi">
        {features.map((feature) => (
          <FeatureCard key={feature.label} {...feature} />
        ))}
      </section>
    </main>
  );
}
