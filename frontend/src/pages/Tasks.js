import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import './Tasks.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    difficulty: ''
  });

  const categories = [
    { value: '', label: 'Все категории' },
    { value: 'web', label: 'Web' },
    { value: 'crypto', label: 'Crypto' },
    { value: 'reverse', label: 'Reverse' },
    { value: 'forensics', label: 'Forensics' },
    { value: 'pwn', label: 'PWN' },
    { value: 'osint', label: 'OSINT' },
    { value: 'stego', label: 'Stego' }
  ];

  const difficulties = [
    { value: '', label: 'Все уровни' },
    { value: 'easy', label: 'Легкий' },
    { value: 'medium', label: 'Средний' },
    { value: 'hard', label: 'Сложный' }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      web: '#ff6b6b',
      crypto: '#4ecdc4',
      reverse: '#45b7d1',
      forensics: '#96ceb4',
      pwn: '#feca57',
      osint: '#ff9ff3',
      stego: '#54a0ff'
    };
    return colors[category] || '#00ff00';
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: '#00ff00',
      medium: '#ffaa00',
      hard: '#ff0000'
    };
    return colors[difficulty] || '#00ff00';
  };

  const getDifficultyLabel = (difficulty) => {
    const labels = {
      easy: 'Легкий',
      medium: 'Средний',
      hard: 'Сложный'
    };
    return labels[difficulty] || difficulty;
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.difficulty) params.append('difficulty', filters.difficulty);
      
      const response = await axios.get(`/tasks?${params.toString()}`);
      setTasks(response.data);
    } catch (error) {
      console.error('Ошибка загрузки задач:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const getStats = () => {
    const total = tasks.length;
    const solved = tasks.filter(task => task.is_solved).length;
    const totalPoints = tasks.reduce((sum, task) => sum + task.points, 0);
    const earnedPoints = tasks
      .filter(task => task.is_solved)
      .reduce((sum, task) => sum + task.points, 0);
    
    return { total, solved, totalPoints, earnedPoints };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="loading">
        Загрузка задач...
      </div>
    );
  }

  return (
    <div className="tasks-page">
      <div className="container">
        <motion.div
          className="tasks-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">
            <span className="cyber-glow">Задачи CTF</span>
          </h1>
          <p className="page-subtitle">
            Выберите задачу и начните решать
          </p>
        </motion.div>

        {/* Статистика */}
        <motion.div
          className="stats-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Всего задач</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.solved}</div>
            <div className="stat-label">Решено</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.earnedPoints}</div>
            <div className="stat-label">Очков заработано</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0}%
            </div>
            <div className="stat-label">Прогресс</div>
          </div>
        </motion.div>

        {/* Фильтры */}
        <motion.div
          className="filters"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="filter-group">
            <label className="filter-label">Категория:</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label className="filter-label">Сложность:</label>
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="filter-select"
            >
              {difficulties.map(difficulty => (
                <option key={difficulty.value} value={difficulty.value}>
                  {difficulty.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Список задач */}
        <motion.div
          className="tasks-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              className={`task-card ${task.is_solved ? 'solved' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              style={{ '--category-color': getCategoryColor(task.category) }}
            >
              <div className="task-header">
                <div className="task-title">{task.title}</div>
                <div className="task-points">{task.points} pts</div>
              </div>
              
              <div className="task-meta">
                <span
                  className="task-category"
                  style={{ backgroundColor: getCategoryColor(task.category) }}
                >
                  {task.category.toUpperCase()}
                </span>
                <span
                  className="task-difficulty"
                  style={{ color: getDifficultyColor(task.difficulty) }}
                >
                  {getDifficultyLabel(task.difficulty)}
                </span>
              </div>
              
              <div className="task-description">
                {task.description.length > 150 
                  ? `${task.description.substring(0, 150)}...` 
                  : task.description
                }
              </div>
              
              <div className="task-footer">
                {task.file_url && (
                  <div className="task-file">
                    📎 Файл прикреплен
                  </div>
                )}
                <Link
                  to={`/tasks/${task.id}`}
                  className="btn btn-sm btn-primary"
                >
                  {task.is_solved ? 'Просмотреть' : 'Решить'}
                </Link>
              </div>
              
              {task.is_solved && (
                <div className="task-solved-badge">
                  ✓ Решено
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {tasks.length === 0 && (
          <motion.div
            className="no-tasks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="no-tasks-icon">🔍</div>
            <h3>Задачи не найдены</h3>
            <p>Попробуйте изменить фильтры поиска</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Tasks;