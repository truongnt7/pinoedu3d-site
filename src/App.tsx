import { useEffect, useState } from 'react'
import './index.css'

const BRAND = 'PinoEdu3D'

function BrandMark() {
  return <span className="nav__mark" aria-hidden="true" />
}

function HeroWire() {
  return (
    <svg
      className="hero__wire"
      viewBox="0 0 380 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M190 36 L320 110 V258 L190 332 L60 258 V110 Z"
        stroke="#B8FF3C"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M190 36 V190 L320 110 M190 190 L60 110 M190 190 V332"
        stroke="#B8FF3C"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <circle cx="190" cy="190" r="18" stroke="#F7F7F2" strokeWidth="1.4" />
      <circle cx="190" cy="190" r="5" fill="#B8FF3C" />
      <path
        d="M118 168 L190 128 L262 168 L190 208 Z"
        stroke="#F7F7F2"
        strokeWidth="1"
        opacity="0.45"
      />
    </svg>
  )
}

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal()

  useEffect(() => {
    const { hash } = window.location
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    const el = document.getElementById(id)
    if (!el) return
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site">
      <header className={`nav ${menuOpen ? 'nav--open' : ''}`}>
        <a className="nav__brand" href="#top" onClick={closeMenu}>
          <BrandMark />
          {BRAND}
        </a>
        <nav className="nav__links" aria-label="Chính">
          <a href="#nen-tang">Nền tảng</a>
          <a href="#doi-tuong">Đối tượng</a>
          <a href="#giao-vien">Giáo viên</a>
          <a href="#trai-nghiem">Trải nghiệm</a>
        </nav>
        <a className="nav__cta" href="#dung-thu">
          Dùng thử
        </a>
        <button
          className="nav__menu"
          type="button"
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
        </button>
        <div className="nav__drawer">
          <a href="#nen-tang" onClick={closeMenu}>
            Nền tảng
          </a>
          <a href="#doi-tuong" onClick={closeMenu}>
            Đối tượng
          </a>
          <a href="#giao-vien" onClick={closeMenu}>
            Giáo viên
          </a>
          <a href="#trai-nghiem" onClick={closeMenu}>
            Trải nghiệm
          </a>
          <a href="#dung-thu" onClick={closeMenu}>
            Dùng thử
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__plane" aria-hidden="true">
            <div className="hero__grid" />
            <div className="hero__orb" />
            <HeroWire />
          </div>
          <div className="container">
            <div className="hero__content">
              <p className="hero__brand">
                {BRAND.slice(0, 4)}
                <span>{BRAND.slice(4)}</span>
              </p>
              <h1 className="hero__headline">Học trong không gian 3D sống động</h1>
              <p className="hero__lead">
                Biến bài học thành trải nghiệm khám phá — dành cho lớp học phổ thông
                và STEM.
              </p>
              <div className="cta-row">
                <a className="btn btn--primary" href="#dung-thu">
                  Bắt đầu miễn phí
                </a>
                <a className="btn btn--ghost" href="#nen-tang">
                  Xem nền tảng
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="doi-tuong">
          <div className="container">
            <div className="section__head reveal">
              <p className="section__label">Đối tượng</p>
              <h2 className="section__title">Một nền tảng, ba hành trình</h2>
              <p className="section__text">
                Chọn góc nhìn của bạn — nội dung và công cụ điều chỉnh theo vai trò
                trong lớp học số.
              </p>
            </div>
            <div className="audience-list reveal">
              <article className="audience-item">
                <h3 className="audience-item__role">Học sinh</h3>
                <p className="audience-item__desc">
                  Tương tác với mô hình 3D, thí nghiệm ảo và lộ trình khám phá theo
                  chủ đề yêu thích.
                </p>
                <a className="audience-item__link" href="#trai-nghiem">
                  Khám phá
                </a>
              </article>
              <article className="audience-item">
                <h3 className="audience-item__role">Giáo viên</h3>
                <p className="audience-item__desc">
                  Soạn bài trực quan, gắn học liệu 3D vào tiết dạy và theo dõi mức
                  độ tham gia của lớp.
                </p>
                <a className="audience-item__link" href="#giao-vien">
                  Xem công cụ
                </a>
              </article>
              <article className="audience-item">
                <h3 className="audience-item__role">Phụ huynh</h3>
                <p className="audience-item__desc">
                  Đồng hành cùng con, nắm tiến độ học và khuyến khích tò mò khoa
                  học tại nhà.
                </p>
                <a className="audience-item__link" href="#dung-thu">
                  Theo sát
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--paper" id="nen-tang">
          <div className="container">
            <div className="section__head reveal">
              <p className="section__label">Nền tảng</p>
              <h2 className="section__title">Tri thức hiện hình trong môi trường 3D</h2>
              <p className="section__text">
                {BRAND} kết hợp kho học liệu tương tác, hướng dẫn thông minh và
                tour tự động — để kiến thức không còn chỉ nằm trên trang giấy.
              </p>
            </div>
            <div className="feature-rail reveal">
              <article className="feature">
                <h3 className="feature__title">Gia sư thông minh</h3>
                <p className="feature__text">
                  Hỏi đáp theo ngữ cảnh bài học, gợi ý bước tiếp theo khi học sinh
                  mắc kẹt.
                </p>
              </article>
              <article className="feature">
                <h3 className="feature__title">Tự do khám phá</h3>
                <p className="feature__text">
                  Chọn mô hình, chủ đề và tốc độ — học theo nhịp hiểu của từng
                  người.
                </p>
              </article>
              <article className="feature">
                <h3 className="feature__title">Tour tự động</h3>
                <p className="feature__text">
                  Lộ trình dẫn sẵn qua không gian 3D, giữ mạch bài mà vẫn giàu
                  hình ảnh.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="giao-vien">
          <div className="container split reveal">
            <div className="split__copy">
              <p className="section__label">Dành cho giáo viên</p>
              <h2 className="section__title">Soạn bài nhanh, dạy trực quan hơn</h2>
              <p className="section__text">
                Kho học liệu 3D theo môn và cấp lớp, kèm kịch bản giảng dạy sẵn —
                để bạn tập trung vào tương tác với học sinh thay vì dựng slide từ
                đầu.
              </p>
              <ul className="checklist">
                <li>Gắn mô hình 3D vào bài giảng và lớp trực tuyến</li>
                <li>Giao nhiệm vụ khám phá, theo dõi hoàn thành</li>
                <li>Liên kết phụ huynh với tiến độ học tập</li>
                <li>Kịch bản STEM, thí nghiệm và đánh giá cá nhân hóa</li>
              </ul>
            </div>
            <div className="split__visual split__visual--lab" aria-hidden="true" />
          </div>
        </section>

        <section className="section section--paper" id="trai-nghiem">
          <div className="container split split--reverse reveal">
            <div className="split__copy">
              <p className="section__label">Trải nghiệm</p>
              <h2 className="section__title">Thí nghiệm ảo & sandbox STEM</h2>
              <p className="section__text">
                Học sinh thao tác, thử sai và quan sát hệ quả trong không gian an
                toàn — từ phòng lab số đến mô hình khoa học, công nghệ, văn hóa.
              </p>
            </div>
            <div
              className="split__visual split__visual--world"
              aria-hidden="true"
            />
          </div>
        </section>

        <section className="section" id="minh-chung">
          <div className="container">
            <div className="section__head reveal">
              <p className="section__label">Minh chứng</p>
              <h2 className="section__title">Lớp học thật, phản hồi thật</h2>
              <p className="section__text">
                Phản hồi mẫu từ hành trình thử nghiệm — sẽ được thay bằng case
                thật khi triển khai.
              </p>
            </div>
            <div className="quotes reveal">
              <blockquote className="quote">
                <p>
                  “Con hiểu mạch điện và hệ mặt trời nhanh hơn khi được xoay mô
                  hình và tự thử trong lab ảo — không còn chỉ nhìn hình trong
                  sách.”
                </p>
                <footer>— Phụ huynh học sinh THCS (phản hồi mẫu)</footer>
              </blockquote>
            </div>
            <div className="proof-strip reveal">
              <div className="proof-item">
                <strong>3D-first</strong>
                <span>Bài học gắn với mô hình tương tác</span>
              </div>
              <div className="proof-item">
                <strong>K12 + STEM</strong>
                <span>Bám nhu cầu phổ thông và trải nghiệm</span>
              </div>
              <div className="proof-item">
                <strong>GV · HS · PH</strong>
                <span>Cùng một hệ sinh thái học tập</span>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-band" id="dung-thu">
          <div className="container cta-band__inner reveal">
            <h2>Sẵn sàng mở lớp học 3D đầu tiên?</h2>
            <p>
              Đăng ký dùng thử {BRAND} — mang không gian khám phá vào tiết học tuần
              này.
            </p>
            <div className="cta-row">
              <a className="btn btn--primary" href="mailto:hello@pinoedu3d.example">
                Nhận truy cập sớm
              </a>
              <a className="btn btn--ghost" href="#top">
                Về đầu trang
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <p className="footer__brand">
                Pino<span>Edu3D</span>
              </p>
              <p className="footer__meta">
                Nền tảng học tập 3D cho giáo dục phổ thông — thương hiệu tạm thời,
                có thể đổi khi bạn chốt tên.
              </p>
            </div>
            <div className="footer__cols">
              <div>
                <h3>Sản phẩm</h3>
                <a href="#nen-tang">Nền tảng</a>
                <a href="#giao-vien">Cho giáo viên</a>
                <a href="#trai-nghiem">Trải nghiệm</a>
              </div>
              <div>
                <h3>Đối tượng</h3>
                <a href="#doi-tuong">Học sinh</a>
                <a href="#doi-tuong">Giáo viên</a>
                <a href="#doi-tuong">Phụ huynh</a>
              </div>
              <div>
                <h3>Liên hệ</h3>
                <a href="mailto:hello@pinoedu3d.example">hello@pinoedu3d.example</a>
                <a href="#dung-thu">Dùng thử</a>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} {BRAND}</span>
            <span>Palette: đen · trắng · lime — bản nháp marketing</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
