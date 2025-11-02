import React from 'react';

// --- СТИЛІ ---
// Щоб виконати вимогу "проєкт має бути стилізованим" і "тільки в React",
// ми визначаємо стилі як JavaScript-об'єкти.

const styles = {
  // Загальні
  app: {
    fontFamily: 'Arial, sans-serif',
    color: '#333',
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  
  // 1. Header
  header: {
    backgroundColor: '#fff',
    padding: '20px',
    borderBottom: '1px solid #ddd',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2c7a7b',
    textDecoration: 'none',
  },

  // 2. Navigation
  nav: {
    display: 'flex',
    gap: '20px',
  },
  navLink: {
    textDecoration: 'none',
    color: '#555',
    fontWeight: 'bold',
    fontSize: '16px',
  },

  // 3. HomePage (Промо-банер)
  promoBanner: {
    backgroundColor: '#2c7a7b',
    color: 'white',
    padding: '60px 20px',
    textAlign: 'center',
    borderRadius: '8px',
    margin: '30px 0',
  },
  promoTitle: {
    fontSize: '48px',
    margin: '0 0 10px 0',
  },
  promoText: {
    fontSize: '20px',
    margin: '0 0 20px 0',
  },
  promoButton: {
    backgroundColor: '#ffa500',
    color: 'white',
    padding: '12px 24px',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    display: 'inline-block',
  },
  
  // 4. FeaturedZooCard (Картки)
  featuredSection: {
    padding: '30px 0',
  },
  featuredTitle: {
    fontSize: '32px',
    textAlign: 'center',
    marginBottom: '30px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    overflow: 'hidden',
    transition: 'transform 0.2s',
  },
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  cardContent: {
    padding: '20px',
  },
  cardTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    margin: '0 0 10px 0',
  },
  cardText: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '15px',
  },
  cardButton: {
    backgroundColor: '#319795',
    color: 'white',
    padding: '10px 15px',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: '500',
    display: 'inline-block',
  },
  
  // 5. Footer
  footer: {
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
    padding: '40px 20px',
    marginTop: '50px',
  }
};

// --- КОМПОНЕНТИ (Вимога: 5+ компонентів) ---

/**
 * Компонент 1: Header (Шапка сайту)
 */
function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={{...styles.header, padding: 0}}> {/* Скидаємо padding з батька */}
          <a href="#" style={styles.logo}>🦁 ZooStore</a>
          <Navigation />
        </div>
      </div>
    </header>
  );
}

/**
 * Компонент 2: Navigation (Навігація)
 */
function Navigation() {
  return (
    <nav style={styles.nav}>
      <a href="#" style={styles.navLink}>Головна</a>
      <a href="#" style={styles.navLink}>Каталог</a>
      <a href="#" style={styles.navLink}>Про нас</a>
      <a href="#" style={styles.navLink}>Кошик</a>
    </nav>
  );
}

/**
 * Компонент 3: HomePage (Вміст Головної сторінки)
 */
function HomePage() {
  return (
    <div style={styles.container}>
      {/* 1. Промо-банер */}
      <div style={styles.promoBanner}>
        <h1 style={styles.promoTitle}>Відвідай Cвіт Дикої Природи</h1>
        <p style={styles.promoText}>Найкращі пропозиції та квитки у провідні зоопарки</p>
        {/* Кнопка "view only", нічого не робить, як вимагає завдання */}
        <a href="#" style={styles.promoButton}>Дивитись пропозиції</a>
      </div>
      
      {/* 2. Секція з картками */}
      <div style={styles.featuredSection}>
        <h2 style={styles.featuredTitle}>Наші Топ Пропозиції</h2>
        <div style={styles.grid}>
          {/* Використовуємо Компонент 4 */}
          <FeaturedZooCard 
            name="Львівський 'Лімпопо'" 
            desc="Приватний зоопарк з великою колекцією тварин."
            image="img\7ebd98ed21157410469edd1c780d1704.jpeg"
          />
          <FeaturedZooCard 
            name="Київський зоопарк" 
            desc="Один з найбільших зоопарків в Україні."
            image="https://zooland.org.ua/wp-content/uploads/2017/01/1-11.jpg"
          />
          <FeaturedZooCard 
            name="Харківський зоопарк" 
            desc="Найстаріший зоопарк в Україні, нещодавно реконструйований."
            image="https://kharkiv-travel.com/wp-content/uploads/2021/08/kharkovskij-zoopark-foto-22-1024x716.jpeg"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Компонент 4: FeaturedZooCard (Картка для зоопарку)
 */
function FeaturedZooCard({ name, desc, image }) {
  // Ця картка нічого не робить при натисканні (view-only)
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.cardImage} />
      <div style={styles.cardContent}>
        <h3 style={styles.cardTitle}>{name}</h3>
        <p style={styles.cardText}>{desc}</p>
        <a href="#" style={styles.cardButton}>Дізнатись більше</a>
      </div>
    </div>
  );
}

/**
 * Компонент 5: Footer (Підвал сайту)
 */
function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 ZooStore. Всі права захищено.</p>
    </footer>
  );
}

/**
 * Компонент 6: App (Головний компонент)
 * Він збирає всі інші компоненти разом.
 */
function App() {
  return (
    <div style={styles.app}>
      <Header />
      <HomePage />
      <Footer />
    </div>
  );
}

export default App;
