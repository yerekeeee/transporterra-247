import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/me');
      setUserStats(response.data);
      updateUser(response.data);
    } catch (error) {
      console.error('Ошибка загрузки статистики:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getRankColor = (rank) => {
    if (rank === 1) return '#ffd700';
    if (rank === 2) return '#c0c0c0';
    if (rank === 3) return '#cd7f32';
    if (rank <= 10) return '#00ff00';
    return '#ccc';
  };

  if (loading) {
    return (
      <div className="loading">
        Загрузка профиля...
      </div>
    );
  }

  if (!userStats) {
    return (
      <div className="profile-error">
        <h2>Ошибка загрузки профиля</h2>
        <p>Не удалось загрузить данные пользователя</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <motion.div
          className="profile-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">
            <span className="cyber-glow">Профиль</span>
          </h1>
          <p className="page-subtitle">
            Ваша статистика и достижения
          </p>
        </motion.div>

        <div className="profile-content">
          {/* Информация о пользователе */}
          <motion.div
            className="profile-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="profile-info">
              <div className="user-avatar">
                <span className="avatar-text">
                  {userStats.username.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="user-details">
                <h2 className="username">{userStats.username}</h2>
                <p className="user-email">{userStats.email}</p>
                <div className="user-stats">
                  <div className="stat-item">
                    <span className="stat-value">{userStats.score}</span>
                    <span className="stat-label">очков</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{userStats.solved_tasks}</span>
                    <span className="stat-label">задач решено</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Статистика */}
          <motion.div
            className="stats-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="section-title">Статистика</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🏆</div>
                <div className="stat-content">
                  <div className="stat-value">{userStats.score}</div>
                  <div className="stat-label">Общий счет</div>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <div className="stat-value">{userStats.solved_tasks}</div>
                  <div className="stat-label">Решено задач</div>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <div className="stat-value">
                    {userStats.solved_tasks > 0 ? Math.round((userStats.solved_tasks / 60) * 100) : 0}%
                  </div>
                  <div className="stat-label">Прогресс</div>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">⚡</div>
                <div className="stat-content">
                  <div className="stat-value">
                    {userStats.solved_tasks > 0 ? Math.round(userStats.score / userStats.solved_tasks) : 0}
                  </div>
                  <div className="stat-label">Средний балл</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Достижения */}
          <motion.div
            className="achievements-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="section-title">Достижения</h3>
            <div className="achievements-grid">
              <div className={`achievement ${userStats.solved_tasks >= 1 ? 'unlocked' : ''}`}>
                <div className="achievement-icon">🎯</div>
                <div className="achievement-content">
                  <h4 className="achievement-title">Первые шаги</h4>
                  <p className="achievement-description">Решите первую задачу</p>
                </div>
                <div className="achievement-status">
                  {userStats.solved_tasks >= 1 ? '✓' : '○'}
                </div>
              </div>
              
              <div className={`achievement ${userStats.solved_tasks >= 10 ? 'unlocked' : ''}`}>
                <div className="achievement-icon">🔥</div>
                <div className="achievement-content">
                  <h4 className="achievement-title">В разгаре</h4>
                  <p className="achievement-description">Решите 10 задач</p>
                </div>
                <div className="achievement-status">
                  {userStats.solved_tasks >= 10 ? '✓' : '○'}
                </div>
              </div>
              
              <div className={`achievement ${userStats.solved_tasks >= 25 ? 'unlocked' : ''}`}>
                <div className="achievement-icon">💪</div>
                <div className="achievement-content">
                  <h4 className="achievement-title">Настойчивость</h4>
                  <p className="achievement-description">Решите 25 задач</p>
                </div>
                <div className="achievement-status">
                  {userStats.solved_tasks >= 25 ? '✓' : '○'}
                </div>
              </div>
              
              <div className={`achievement ${userStats.solved_tasks >= 50 ? 'unlocked' : ''}`}>
                <div className="achievement-icon">🏆</div>
                <div className="achievement-content">
                  <h4 className="achievement-title">Мастер</h4>
                  <p className="achievement-description">Решите 50 задач</p>
                </div>
                <div className="achievement-status">
                  {userStats.solved_tasks >= 50 ? '✓' : '○'}
                </div>
              </div>
              
              <div className={`achievement ${userStats.score >= 1000 ? 'unlocked' : ''}`}>
                <div className="achievement-icon">⭐</div>
                <div className="achievement-content">
                  <h4 className="achievement-title">Тысяча очков</h4>
                  <p className="achievement-description">Заработайте 1000 очков</p>
                </div>
                <div className="achievement-status">
                  {userStats.score >= 1000 ? '✓' : '○'}
                </div>
              </div>
              
              <div className={`achievement ${userStats.score >= 5000 ? 'unlocked' : ''}`}>
                <div className="achievement-icon">👑</div>
                <div className="achievement-content">
                  <h4 className="achievement-title">Легенда</h4>
                  <p className="achievement-description">Заработайте 5000 очков</p>
                </div>
                <div className="achievement-status">
                  {userStats.score >= 5000 ? '✓' : '○'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile;