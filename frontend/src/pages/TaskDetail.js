import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import './TaskDetail.css';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [flag, setFlag] = useState('');

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/tasks/${id}`);
      setTask(response.data);
    } catch (error) {
      console.error('Ошибка загрузки задачи:', error);
      toast.error('Ошибка загрузки задачи');
      navigate('/tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!flag.trim()) {
      toast.error('Введите флаг');
      return;
    }

    setSubmitting(true);

    try {
      const response = await axios.post(`/tasks/${id}/submit`, {
        flag: flag.trim()
      });

      if (response.data.message) {
        toast.success(response.data.message);
        setFlag('');
        // Обновляем задачу
        fetchTask();
      }
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Ошибка отправки флага';
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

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

  if (loading) {
    return (
      <div className="loading">
        Загрузка задачи...
      </div>
    );
  }

  if (!task) {
    return (
      <div className="task-not-found">
        <h2>Задача не найдена</h2>
        <button onClick={() => navigate('/tasks')} className="btn btn-primary">
          Вернуться к задачам
        </button>
      </div>
    );
  }

  return (
    <div className="task-detail-page">
      <div className="container-sm">
        <motion.div
          className="task-detail"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Заголовок задачи */}
          <div className="task-header">
            <div className="task-title-section">
              <h1 className="task-title">{task.title}</h1>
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
                <span className="task-points">{task.points} очков</span>
              </div>
            </div>
            
            {task.is_solved && (
              <div className="task-solved-badge">
                ✓ Решено
              </div>
            )}
          </div>

          {/* Описание задачи */}
          <div className="task-description-section">
            <h3 className="section-title">Описание</h3>
            <div className="task-description">
              {task.description.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Файлы */}
          {task.file_url && (
            <div className="task-files-section">
              <h3 className="section-title">Файлы</h3>
              <div className="task-files">
                <a
                  href={task.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="file-link"
                >
                  📎 Скачать файл
                </a>
              </div>
            </div>
          )}

          {/* Форма отправки флага */}
          {!task.is_solved && (
            <div className="flag-submission-section">
              <h3 className="section-title">Отправка флага</h3>
              <form onSubmit={handleSubmit} className="flag-form">
                <div className="form-group">
                  <label htmlFor="flag" className="form-label">
                    Введите флаг:
                  </label>
                  <input
                    type="text"
                    id="flag"
                    value={flag}
                    onChange={(e) => setFlag(e.target.value)}
                    className="form-input"
                    placeholder="flag{...}"
                    disabled={submitting}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={submitting}
                >
                  {submitting ? 'Отправка...' : 'Отправить флаг'}
                </button>
              </form>
            </div>
          )}

          {/* Информация о решении */}
          {task.is_solved && (
            <div className="task-solved-info">
              <div className="solved-message">
                <h3>🎉 Задача решена!</h3>
                <p>Поздравляем! Вы успешно решили эту задачу и заработали {task.points} очков.</p>
              </div>
            </div>
          )}

          {/* Навигация */}
          <div className="task-navigation">
            <button
              onClick={() => navigate('/tasks')}
              className="btn btn-secondary"
            >
              ← Вернуться к задачам
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TaskDetail;