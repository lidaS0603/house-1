import { Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';

// --- ИМПОРТ КАРТИНОК ---
import house1 from './assets/house1.jpg';
import house2 from './assets/house2.jpg';
import house3 from './assets/house3.jpg';
import house4 from './assets/house4.jpg';
import logo from './assets/logo.jpg';

// --- СТРАНИЦА: ГЛАВНАЯ ---
function Home() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Архитектура Комфорта</h1>
      <p style={{ fontSize: '18px', color: '#666', maxWidth: '800px', margin: '0 auto' }}>Надежный партнер в сфере строительства домов. Мы предлагаем полный спектр услуг по проектированию и возведению жилых и коммерческих объектов.</p>
      <Link to="/calculator" style={{ display: 'inline-block', marginTop: '20px', padding: '15px 30px', backgroundColor: '#2563eb', color: 'white', textDecoration: 'none', borderRadius: '5px', fontSize: '18px' }}>
        Рассчитать стоимость
      </Link>
      
      <div style={{ marginTop: '50px' }}>
        <h2>Отзывы клиентов</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '300px', backgroundColor: '#f9f9f9', textAlign: 'left' }}>
            <p>«Мы обратились в Архитектура Комфорта для строительства нашего первого дома, и остались в полном восторге! Строительство прошло в срок, а качество работ превзошло наши ожидания.»</p>
            <b>— Анна и Сергей Петровы</b>
          </div>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '300px', backgroundColor: '#f9f9f9', textAlign: 'left' }}>
            <p>«Хочу выразить благодарность за отличную работу! Команда профессионалов помогла мне на каждом этапе — от проектирования до отделки.»</p>
            <b>— Игорь Сидоров</b>
          </div>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '300px', backgroundColor: '#f9f9f9', textAlign: 'left' }}>
            <p>«В целом, мы довольны результатом. Работы были выполнены качественно, и команда всегда была на связи. Спасибо за вашу работу!»</p>
            <b>— Елена Кузнецова</b>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- СТРАНИЦА: КАЛЬКУЛЯТОР ---
function Calculator() {
  const [area, setArea] = useState(100);
  const [floors, setFloors] = useState(1);
  const [foundation, setFoundation] = useState(3000);
  const [walls, setWalls] = useState(5000);
  const [roof, setRoof] = useState(2000);
  const [garage, setGarage] = useState(false);
  const [terrace, setTerrace] = useState(false);
  const [result, setResult] = useState(null);

  const calculate = () => {
    let total = Number(area) * (Number(foundation) + Number(walls) + Number(roof)) * Number(floors);
    if (garage) total += 300000;
    if (terrace) total += 150000;
    setResult(total);
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Калькулятор стоимости</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left', marginTop: '20px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
        
        <label>Площадь (кв.м):
          <input type="number" value={area} onChange={e => setArea(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        </label>
        
        <label>Этажей:
          <input type="number" value={floors} onChange={e => setFloors(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        </label>

        <label>Фундамент:
          <select value={foundation} onChange={e => setFoundation(e.target.value)} style={{ width: '100%', padding: '8px' }}>
            <option value={3000}>Ленточный (3000 р/м2)</option>
            <option value={4000}>Плитный (4000 р/м2)</option>
            <option value={2500}>Столбчатый (2500 р/м2)</option>
          </select>
        </label>

        <label>Материал стен:
          <select value={walls} onChange={e => setWalls(e.target.value)} style={{ width: '100%', padding: '8px' }}>
            <option value={5000}>Кирпич (5000 р/м2)</option>
            <option value={4000}>Дерево (4000 р/м2)</option>
            <option value={4500}>Газобетон (4500 р/м2)</option>
          </select>
        </label>

        <label>Крыша:
          <select value={roof} onChange={e => setRoof(e.target.value)} style={{ width: '100%', padding: '8px' }}>
            <option value={2000}>Скатная (2000 р/м2)</option>
            <option value={3000}>Плоская (3000 р/м2)</option>
          </select>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" checked={garage} onChange={e => setGarage(e.target.checked)} /> Гараж (+300 000 р)
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" checked={terrace} onChange={e => setTerrace(e.target.checked)} /> Терраса (+150 000 р)
        </label>

        <button onClick={calculate} style={{ padding: '15px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', marginTop: '10px' }}>
          Рассчитать
        </button>

        {result && (
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#dcfce7', border: '1px solid #22c55e', borderRadius: '8px' }}>
            <h3 style={{ margin: 0, color: '#166534' }}>Итоговая стоимость: {result.toLocaleString()} руб.</h3>
          </div>
        )}
      </div>
    </div>
  );
}

// --- СТРАНИЦА: УСЛУГИ И ГАЛЕРЕЯ ---
function Services() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Наши услуги</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '800px', margin: '30px auto', textAlign: 'left' }}>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h3>Строительство домов под ключ</h3>
          <p>Полный цикл услуг по строительству жилых домов, включая проектирование, возведение фундамента, стен, крыши и отделку.</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h3>Проектирование</h3>
          <p>Разработка уникальных проектов домов с учетом пожеланий клиента и особенностей участка.</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h3>Отделка и ремонт</h3>
          <p>Внутренняя и внешняя отделка, включая штукатурку, покраску, укладку плитки и другие работы.</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h3>Консультации и поддержка</h3>
          <p>Профессиональные консультации по всем вопросам, связанным со строительством и проектированием.</p>
        </div>
      </div>
      
      <div style={{ marginTop: '50px' }}>
        <h2>Фотогалерея работ</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
          <img src={house1} alt="Дом 1" style={{ width: '300px', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
          <img src={house2} alt="Дом 2" style={{ width: '300px', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
          <img src={house3} alt="Дом 3" style={{ width: '300px', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
          <img src={house4} alt="Дом 4" style={{ width: '300px', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
        </div>
      </div>
    </div>
  );
}

// --- СТРАНИЦА: О НАС ---
function About() {
  return (
    <div style={{ padding: '40px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
      <h1>О компании</h1>
      <p style={{ fontSize: '18px', lineHeight: '1.6', textAlign: 'left' }}>Архитектура Комфорта — это надежный партнер в сфере строительства домов, который предлагает полный спектр услуг по проектированию и возведению жилых и коммерческих объектов. Наша команда состоит из опытных специалистов.</p>
      
      <h2 style={{ marginTop: '30px' }}>Наша миссия</h2>
      <p style={{ textAlign: 'left' }}>Создание комфортных и безопасных пространств для жизни и работы, где каждый клиент чувствует заботу и внимание к своим потребностям.</p>
      
      <h2 style={{ marginTop: '30px' }}>Ценности компании</h2>
      <ul style={{ textAlign: 'left', lineHeight: '1.8' }}>
        <li><b>Качество:</b> Использование только лучших материалов и технологий.</li>
        <li><b>Индивидуальный подход:</b> Учет всех пожеланий клиентов.</li>
        <li><b>Инновации:</b> Постоянный поиск новых решений.</li>
        <li><b>Устойчивое развитие:</b> Забота об экологии.</li>
        <li><b>Командная работа:</b> Создание атмосферы сотрудничества.</li>
      </ul>
    </div>
  );
}

// --- СТРАНИЦА: КОНТАКТЫ ---
function Contacts() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Свяжитесь с нами</h1>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '30px', flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'left', lineHeight: '1.8' }}>
          <p><b>Адрес:</b> г. Москва, ул. Примерная д. 10</p>
          <p><b>Телефон:</b> 8 (999) 177-17-17</p>
          <p><b>Email:</b> info@architecturecomfort.ru</p>
          <p><b>Часы работы:</b><br/>Пн - Пт: 10:00 - 19:00<br/>Сб: 10:00 - 16:00<br/>Вс: выходной</p>
        </div>
        
        <div style={{ width: '300px' }}>
          {isSent ? (
            <div style={{ padding: '20px', backgroundColor: '#dcfce7', border: '1px solid #22c55e', borderRadius: '8px', color: '#166534' }}>
              <h3>Спасибо!</h3>
              <p>Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input type="text" placeholder="Ваше имя" required style={{ padding: '10px' }} />
              <input type="email" placeholder="Ваш Email" required style={{ padding: '10px' }} />
              <textarea placeholder="Сообщение" required rows="4" style={{ padding: '10px' }}></textarea>
              <button type="submit" style={{ padding: '10px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Отправить</button>
            </form>
          )}
        </div>
      </div>
      
      <div style={{ marginTop: '40px', borderRadius: '8px', overflow: 'hidden' }}>
        <iframe 
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A1a2b3c4d5e6f7g8h9i0j&source=constructor" 
          width="100%" 
          height="400" 
          frameBorder="0"
          title="Карта офиса"
        ></iframe>
      </div>
    </div>
  );
}

// --- ГЛАВНЫЙ КОМПОНЕНТ ---
export default function App() {
  return (
    <div>
      <header style={{ backgroundColor: '#1e3a8a', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', flexWrap: 'wrap' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src={logo} alt="Логотип" style={{ height: '50px', backgroundColor: 'white', padding: '5px', borderRadius: '8px' }} />
          <h2 style={{ margin: 0 }}>Архитектура Комфорта</h2>
        </div>

        <nav style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Главная</Link>
          <Link to="/services" style={{ color: 'white', textDecoration: 'none' }}>Услуги</Link>
          <Link to="/calculator" style={{ color: 'white', textDecoration: 'none' }}>Калькулятор</Link>
          <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>О нас</Link>
          <Link to="/contacts" style={{ color: 'white', textDecoration: 'none' }}>Контакты</Link>
        </nav>
      </header>

      <main style={{ minHeight: '70vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </main>

      <footer style={{ backgroundColor: '#111827', color: 'white', padding: '20px', textAlign: 'center' }}>
        <p>&copy; 2026 Архитектура Комфорта. Все права защищены.</p>
        <p>8 (999) 177-17-17 | info@architecturecomfort.ru</p>
      </footer>
    </div>
  );
}