import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: '🔐',
      title: '60+ Задач',
      description: 'Разнообразные задачи по кибербезопасности от простых до экспертных'
    },
    {
      icon: '🏆',
      title: 'Система очков',
      description: 'Зарабатывайте очки за решение задач и соревнуйтесь с другими'
    },
    {
      icon: '📊',
      title: 'Лидерборд',
      description: 'Следите за своим прогрессом и сравнивайте с другими участниками'
    },
    {
      icon: '🎯',
      title: '7 Категорий',
      description: 'Web, Crypto, Reverse, Forensics, PWN, OSINT, Stego'
    }
  ];

  const categories = [
    { name: 'Web', color: '#ff6b6b', description: 'Веб-уязвимости и атаки' },
    { name: 'Crypto', color: '#4ecdc4', description: 'Криптография и шифрование' },
    { name: 'Reverse', color: '#45b7d1', description: 'Обратная разработка' },
    { name: 'Forensics', color: '#96ceb4', description: 'Компьютерная криминалистика' },
    { name: 'PWN', color: '#feca57', description: 'Бинарные уязвимости' },
    { name: 'OSINT', color: '#ff9ff3', description: 'Разведка по открытым источникам' },
    { name: 'Stego', color: '#54a0ff', description: 'Стеганография' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">
              <span className="cyber-glow">CyberCore</span>
              <br />
              <span className="hero-subtitle">CTF Platform</span>
            </h1>
            <p className="hero-description">
              Интерактивная платформа для обучения кибербезопасности.
              Решайте задачи, зарабатывайте очки и развивайте свои навыки.
            </p>
            
            {isAuthenticated ? (
              <div className="hero-user">
                <p className="welcome-text">
                  Добро пожаловать, <span className="username">{user?.username}</span>!
                </p>
                <p className="user-stats">
                  Очков: <span className="score">{user?.score || 0}</span> | 
                  Решено задач: <span className="solved">{user?.solved_tasks || 0}</span>
                </p>
                <Link to="/tasks" className="btn btn-lg btn-primary">
                  Начать решение задач
                </Link>
              </div>
            ) : (
              <div className="hero-actions">
                <Link to="/register" className="btn btn-lg btn-primary">
                  Начать обучение
                </Link>
                <Link to="/login" className="btn btn-lg btn-secondary">
                  Войти в систему
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Возможности платформы
          </motion.h2>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Категории задач
          </motion.h2>
          
          <div className="categories-grid">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                className="category-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                style={{ '--category-color': category.color }}
              >
                <div className="category-header">
                  <div className="category-icon" style={{ backgroundColor: category.color }}>
                    {category.name.charAt(0)}
                  </div>
                  <h3 className="category-name">{category.name}</h3>
                </div>
                <p className="category-description">{category.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="cta-title">Готовы начать?</h2>
            <p className="cta-description">
              Присоединяйтесь к сообществу кибербезопасности и развивайте свои навыки
            </p>
            {!isAuthenticated && (
              <Link to="/register" className="btn btn-lg btn-primary">
                Зарегистрироваться сейчас
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;