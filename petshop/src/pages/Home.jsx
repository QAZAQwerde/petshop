import { useNavigate } from "react-router-dom";

import pet1 from "../assets/pets/pet-1.png";
import pet2 from "../assets/pets/pet-2.png";
import pet3 from "../assets/pets/pet-3.png";
import pet4 from "../assets/pets/pet-4.png";



export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="home">

    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Зоомагазин с заботой о питомцах</h1>
          <p>
            Породистые животные, качественный корм и аксессуары —
            всё в одном месте
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/catalog")}
          >
            Перейти в каталог
          </button>
        </div>
      </section>

      {/* PET STORIES */}
      <section className="pet-stories">
        {/* 1 */}
        <div className="pet-row">
          <div className="pet-text">
            <h2>Питомцы — часть семьи</h2>
            <p>
              Мы уверены, что питомцы — это не просто животные,
              а настоящие члены семьи, которые дарят любовь и верность.
            </p>
          </div>
          <div className="pet-image">
            <img src={pet1} alt="Питомцы дома" />
          </div>
        </div>

        {/* 2 */}
        <div className="pet-row reverse">
          <div className="pet-image">
            <img src={pet2} alt="Игра с питомцами" />
          </div>
          <div className="pet-text">
            <h2>Радость и активность</h2>
            <p>
              Совместные игры и активность делают питомцев счастливыми
              и укрепляют эмоциональную связь с владельцем.
            </p>
          </div>
        </div>

        {/* 3 */}
        <div className="pet-row">
          <div className="pet-text">
            <h2>Здоровье и уход</h2>
            <p>
              Мы подбираем только качественные корма, аксессуары
              и сотрудничаем с проверенными питомниками.
            </p>
          </div>
          <div className="pet-image">
            <img src={pet3} alt="Прогулка с питомцами" />
          </div>
        </div>

        {/* 4 */}
        <div className="pet-row reverse">
          <div className="pet-image">
            <img src={pet4} alt="Семья и питомцы" />
          </div>
          <div className="pet-text">
            <h2>Тепло и доверие</h2>
            <p>
              Дом с питомцем — это уют, доверие и атмосфера,
              в которую всегда хочется возвращаться.
            </p>
          </div>
        </div>
      </section>

      <section className="about">
      <h2>О нас</h2>
      <p>
        PetShop — это не просто зоомагазин.  
        Это место, где начинаются дружба, забота и новая счастливая история.
      </p>

      <p>
        Мы работаем напрямую с проверенными питомниками и ответственными
        поставщиками, чтобы каждый питомец был здоров, окружён вниманием
        и готов стать частью вашей семьи.
      </p>

      <p>
        Для нас важно не просто продать —  
        мы помогаем подобрать друга, который подойдёт именно вам,
        и всё необходимое для его комфортной и долгой жизни.
      </p>
    </section>


  <section className="advantages">
    <h2>Наши преимущества</h2>

    <div className="adv-grid">
      <div className="adv-card">
        <h3>🐶 Проверенные питомники</h3>
        <p>
          Каждый питомец проходит ветеринарный контроль,
          имеет все необходимые документы и прививки.
          Мы уверены в тех, с кем работаем.
        </p>
      </div>

      <div className="adv-card">
        <h3>🚚 Быстрая и бережная доставка</h3>
        <p>
          Доставляем товары по городу и регионам аккуратно и в срок,
          сохраняя качество и комфорт для питомцев.
        </p>
      </div>

      <div className="adv-card">
        <h3>💳 Удобная оплата</h3>
        <p>
          Карта, рассрочка или онлайн-платёж —
          выбирайте способ, который подходит именно вам.
        </p>
      </div>

      <div className="adv-card">
        <h3>📞 Поддержка и забота</h3>
        <p>
          Мы всегда на связи: поможем с выбором,
          подскажем по уходу, кормлению и адаптации питомца.
        </p>
      </div>
    </div>
  </section>

    </main>
    </main>

  );
}
