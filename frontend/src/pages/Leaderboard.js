import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import './Leaderboard.css';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/leaderboard');
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Ошибка загрузки лидерборда:', error);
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
        Загрузка лидерборда...
      </div>
    );
  }

  return (
    <div className="leaderboard-page">
      <div className="container">
        <motion.div
          className="leaderboard-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">
            <span className="cyber-glow">Лидерборд</span>
          </h1>
          <p className="page-subtitle">
            Топ игроков по очкам
          </p>
        </motion.div>

        <motion.div
          className="leaderboard-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {leaderboard.length > 0 ? (
            <div className="leaderboard-table">
              <div className="table-header">
                <div className="header-cell rank">Место</div>
                <div className="header-cell username">Игрок</div>
                <div className="header-cell score">Очки</div>
                <div className="header-cell solved">Задач</div>
              </div>
              
              {leaderboard.map((player, index) => (
                <motion.div
                  key={player.username}
                  className={`table-row ${index < 3 ? 'top-three' : ''}`}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="cell rank">
                    <span 
                      className="rank-icon"
                      style={{ color: getRankColor(player.rank) }}
                    >
                      {getRankIcon(player.rank)}
                    </span>
                  </div>
                  
                  <div className="cell username">
                    <span className="username-text">{player.username}</span>
                    {index < 3 && (
                      <div className="top-player-badge">
                        Топ {player.rank}
                      </div>
                    )}
                  </div>
                  
                  <div className="cell score">
                    <span className="score-value">{player.score}</span>
                    <span className="score-label">очков</span>
                  </div>
                  
                  <div className="cell solved">
                    <span className="solved-value">{player.solved_tasks}</span>
                    <span className="solved-label">задач</span>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="no-leaderboard">
              <div className="no-leaderboard-icon">🏆</div>
              <h3>Лидерборд пуст</h3>
              <p>Пока никто не решил ни одной задачи</p>
            </div>
          )}
        </motion.div>

        {/* Статистика */}
        {leaderboard.length > 0 && (
          <motion.div
            className="leaderboard-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{leaderboard.length}</div>
                <div className="stat-label">Игроков</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {leaderboard.reduce((sum, player) => sum + player.score, 0)}
                </div>
                <div className="stat-label">Всего очков</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {leaderboard.reduce((sum, player) => sum + player.solved_tasks, 0)}
                </div>
                <div className="stat-label">Решено задач</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {leaderboard.length > 0 ? leaderboard[0].score : 0}
                </div>
                <div className="stat-label">Максимум очков</div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;