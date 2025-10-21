import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaFlag, FaDownload, FaArrowLeft, FaCheck, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const TaskDetailContainer = styled.div`
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
`;

const BackButton = styled.button`
  background: transparent;
  border: 1px solid #333;
  color: #888;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 30px;
  
  &:hover {
    border-color: #00ff00;
    color: #00ff00;
    background: rgba(0, 255, 0, 0.1);
  }
`;

const TaskCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => {
      switch(props.difficulty) {
        case 'Easy': return 'linear-gradient(90deg, #00ff00, #00bfff)';
        case 'Medium': return 'linear-gradient(90deg, #ffa500, #ff6b6b)';
        case 'Hard': return 'linear-gradient(90deg, #ff4444, #8a2be2)';
        default: return 'linear-gradient(90deg, #888, #666)';
      }
    }};
  }
`;

const TaskHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
`;

const TaskTitle = styled.h1`
  color: #00ff00;
  font-size: 2rem;
  margin-bottom: 10px;
  text-shadow: 0 0 10px #00ff00;
`;

const TaskMeta = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const TaskCategory = styled.span`
  background: rgba(0, 255, 0, 0.1);
  color: #00ff00;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.9rem;
  border: 1px solid #00ff00;
`;

const TaskDifficulty = styled.span`
  background: ${props => {
    switch(props.level) {
      case 'Easy': return 'rgba(0, 255, 0, 0.1)';
      case 'Medium': return 'rgba(255, 165, 0, 0.1)';
      case 'Hard': return 'rgba(255, 0, 0, 0.1)';
      default: return 'rgba(128, 128, 128, 0.1)';
    }
  }};
  color: ${props => {
    switch(props.level) {
      case 'Easy': return '#00ff00';
      case 'Medium': return '#ffa500';
      case 'Hard': return '#ff4444';
      default: return '#888';
    }
  }};
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.9rem;
  border: 1px solid ${props => {
    switch(props.level) {
      case 'Easy': return '#00ff00';
      case 'Medium': return '#ffa500';
      case 'Hard': return '#ff4444';
      default: return '#888';
    }
  }};
`;

const TaskPoints = styled.div`
  color: #00ff00;
  font-weight: bold;
  font-size: 1.2rem;
  background: rgba(0, 255, 0, 0.1);
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid #00ff00;
`;

const TaskDescription = styled.div`
  color: #ccc;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 20px;
  white-space: pre-wrap;
`;

const FileDownload = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 191, 255, 0.1);
  color: #00bfff;
  padding: 10px 15px;
  border-radius: 6px;
  text-decoration: none;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  border: 1px solid #00bfff;
  transition: all 0.3s ease;
  margin-bottom: 20px;
  
  &:hover {
    background: rgba(0, 191, 255, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 191, 255, 0.3);
  }
`;

const HintSection = styled.div`
  background: rgba(255, 165, 0, 0.1);
  border: 1px solid #ffa500;
  border-radius: 6px;
  padding: 15px;
  margin-bottom: 20px;
  
  h4 {
    color: #ffa500;
    margin-bottom: 8px;
    font-size: 1rem;
  }
  
  p {
    color: #ccc;
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

const FlagForm = styled.form`
  background: rgba(10, 10, 10, 0.8);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 25px;
  margin-top: 30px;
`;

const FormTitle = styled.h3`
  color: #00ff00;
  font-size: 1.3rem;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const InputGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
`;

const FlagInput = styled.input`
  flex: 1;
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 6px;
  padding: 12px 15px;
  color: #00ff00;
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #00ff00;
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
  }
  
  &::placeholder {
    color: #666;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(45deg, #00ff00, #00bfff);
  border: none;
  color: #0a0a0a;
  padding: 12px 25px;
  border-radius: 6px;
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 0, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid #0a0a0a;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [flag, setFlag] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/tasks`);
      const taskData = response.data.find(t => t.id === parseInt(id));
      
      if (taskData) {
        setTask(taskData);
      } else {
        toast.error('Задача не найдена');
        navigate('/tasks');
      }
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

    setIsSubmitting(true);
    
    try {
      const response = await axios.post('/submit-flag', {
        task_id: parseInt(id),
        flag: flag.trim()
      });
      
      toast.success(`Правильно! Вы получили ${response.data.points} очков!`);
      setFlag('');
      
      // Обновляем данные пользователя
      window.location.reload();
      
    } catch (error) {
      const message = error.response?.data?.detail || 'Ошибка отправки флага';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <TaskDetailContainer>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div className="loading" style={{
            width: '40px',
            height: '40px',
            border: '3px solid #333',
            borderTop: '3px solid #00ff00',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }} />
          <p style={{ color: '#888' }}>Загрузка задачи...</p>
        </div>
      </TaskDetailContainer>
    );
  }

  if (!task) {
    return (
      <TaskDetailContainer>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2 style={{ color: '#ff4444', marginBottom: '10px' }}>Задача не найдена</h2>
          <p style={{ color: '#888' }}>Возможно, задача была удалена или не существует</p>
        </div>
      </TaskDetailContainer>
    );
  }

  return (
    <TaskDetailContainer>
      <BackButton onClick={() => navigate('/tasks')}>
        <FaArrowLeft /> Назад к задачам
      </BackButton>

      <TaskCard
        difficulty={task.difficulty}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TaskHeader>
          <div>
            <TaskTitle>{task.title}</TaskTitle>
            <TaskMeta>
              <TaskCategory>{task.category}</TaskCategory>
              <TaskDifficulty level={task.difficulty}>
                {task.difficulty}
              </TaskDifficulty>
            </TaskMeta>
          </div>
          <TaskPoints>{task.points} очков</TaskPoints>
        </TaskHeader>

        <TaskDescription>{task.description}</TaskDescription>

        {task.file_url && (
          <FileDownload href={task.file_url} download>
            <FaDownload /> Скачать файл задачи
          </FileDownload>
        )}

        {task.hint && (
          <HintSection>
            <h4>💡 Подсказка</h4>
            <p>{task.hint}</p>
          </HintSection>
        )}
      </TaskCard>

      <FlagForm
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onSubmit={handleSubmit}
      >
        <FormTitle>
          <FaFlag /> Отправить флаг
        </FormTitle>
        
        <InputGroup>
          <FlagInput
            type="text"
            placeholder="Введите флаг (например: flag{...})"
            value={flag}
            onChange={(e) => setFlag(e.target.value)}
            disabled={isSubmitting}
          />
          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <LoadingSpinner />
            ) : (
              <>
                <FaCheck /> Отправить
              </>
            )}
          </SubmitButton>
        </InputGroup>
      </FlagForm>
    </TaskDetailContainer>
  );
};

export default TaskDetail;