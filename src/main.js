
import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

document.querySelector('#app').innerHTML = `
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">My Website</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link" href="#about">關於我</a></li>
          <li class="nav-item"><a class="nav-link" href="#skills">我的技能</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact">聯絡資訊</a></li>
        </ul>
      </div>
    </div>
  </nav>

  <header class="hero text-center text-white py-5">
    <div class="container py-5">
      <h1 class="display-3 fw-bold">Hello, I'm a Designer!</h1>
      <p class="lead mt-3">歡迎來到我的個人網站</p>
      <a href="#about" class="btn btn-light btn-lg mt-3">認識我</a>
    </div>
  </header>

  <section id="about" class="container py-5 text-center">
    <h2 class="fw-bold mb-4">關於我</h2>
    <p class="text-secondary fs-5">
      你好！我是 1114211020，這是我使用 Vite 和 Bootstrap 製作的個人網站。
      我喜歡設計、創意以及學習新的網頁技術。
    </p>
  </section>

  <section id="skills" class="bg-light py-5">
    <div class="container text-center">
      <h2 class="fw-bold mb-4">我的技能</h2>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card h-100 shadow-sm p-4">
            <h3>🎨 網頁設計</h3>
            <p>學習網站版面與視覺設計</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100 shadow-sm p-4">
            <h3>💻 HTML / CSS</h3>
            <p>建立網頁結構與樣式</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100 shadow-sm p-4">
            <h3>⚡ Bootstrap</h3>
            <p>使用 Bootstrap 製作響應式網站</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="contact" class="container py-5 text-center">
    <h2 class="fw-bold mb-3">聯絡資訊</h2>
    <p>感謝你瀏覽我的個人網站！</p>
    <a href="mailto:hello@example.com" class="btn btn-primary">聯絡我</a>
  </section>

  <footer class="bg-dark text-white text-center py-3">
    <p class="mb-0">© 2026 My Website | 學號：1114211020</p>
  </footer>
`
