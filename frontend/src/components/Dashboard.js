import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { FaTrophy, FaTasks, FaFlag, FaChartLine, FaFire } from 'react-icons/fa';
import axios from 'axios';

const DashboardContainer = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const WelcomeSection = styled(motion.div)`
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #00ff00;
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.1);
`;

const WelcomeTitle = styled.h1`
  font-size: 2.5rem;
  color: #00ff00;
  margin-bottom: 10px;
  text-shadow: 0 0 20px #00ff00;
`;

const WelcomeSubtitle = styled.p`
  font-size: 1.2rem;
  color: #888;
  margin-bottom: 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const StatCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    border-color: #00ff00;
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
    transform: translateY(-5px);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => props.gradient || 'linear-gradient(90deg, #00ff00, #00bfff)'};
  }
`;

const StatIcon = styled.div`
  font-size: 2.5rem;
  color: #00ff00;
  margin-bottom: 15px;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #00ff00;
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: #888;
`;

const RecentTasks = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #00ff00;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const TaskList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
`;

const TaskCard = styled(motion.div)`
  background: rgba(10, 10, 10, 0.8);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    border-color: #00ff00;
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
    transform: translateY(-2px);
  }
`;

const TaskTitle = styled.h3`
  color: #00ff00;
  font-size: 1.1rem;
  margin-bottom: 8px;
`;

const TaskCategory = styled.span`
  background: rgba(0, 255, 0, 0.1);
  color: #00ff00;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-right: 8px;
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
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
`;

const TaskPoints = styled.div`
  color: #888;
  font-size: 0.9rem;
  margin-top: 8px;
`;

const QuickActions = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

const ActionButton = styled(motion.button)`
  background: linear-gradient(45deg, #00ff00, #00bfff);
  border: none;
  color: #0a0a0a;
  padding: 20px;
  border-radius: 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 255, 0, 0.4);
  }
`;

const ActionIcon = styled.div`
  font-size: 2rem;
`;

const ActionText = styled.div`
  font-size: 1rem;
`;

const Dashboard = () => {
  const { user } = useAuth();
  const [recentTasks, setRecentTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    solvedTasks: 0,
    totalPoints: 0,
    rank: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [tasksResponse, leaderboardResponse] = await Promise.all([
        axios.get('/tasks'),
        axios.get('/leaderboard')
      ]);

      const tasks = tasksResponse.data;
      const leaderboard = leaderboardResponse.data;

      // Получаем рейтинг пользователя
      const userRank = leaderboard.findIndex(u => u.username === user.username) + 1;

      setStats({
        totalTasks: tasks.length,
        solvedTasks: user.solved_tasks,
        totalPoints: user.score,
        rank: userRank || leaderboard.length + 1
      });

      // Берем последние 6 задач
      setRecentTasks(tasks.slice(0, 6));
    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return '#00ff00';
      case 'Medium': return '#ffa500';
      case 'Hard': return '#ff4444';
      default: return '#888';
    }
  };

  return (
    <DashboardContainer>
      <WelcomeSection
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <WelcomeTitle>Добро пожаловать, {user.username}!</WelcomeTitle>
        <WelcomeSubtitle>
          Готовы к новым вызовам в мире кибербезопасности?
        </WelcomeSubtitle>
      </WelcomeSection>

      <StatsGrid>
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          gradient="linear-gradient(90deg, #00ff00, #00bfff)"
        >
          <StatIcon>
            <FaTrophy />
          </StatIcon>
          <StatValue>{stats.totalPoints}</StatValue>
          <StatLabel>Очков заработано</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          gradient="linear-gradient(90deg, #00bfff, #8a2be2)"
        >
          <StatIcon>
            <FaFlag />
          </StatIcon>
          <StatValue>{stats.solvedTasks}</StatValue>
          <StatLabel>Задач решено</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          gradient="linear-gradient(90deg, #8a2be2, #ff00ff)"
        >
          <StatIcon>
            <FaChartLine />
          </StatIcon>
          <StatValue>#{stats.rank}</StatValue>
          <StatLabel>Место в рейтинге</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          gradient="linear-gradient(90deg, #ff00ff, #00ff00)"
        >
          <StatIcon>
            <FaFire />
          </StatIcon>
          <StatValue>{stats.totalTasks}</StatValue>
          <StatLabel>Всего задач</StatLabel>
        </StatCard>
      </StatsGrid>

      <RecentTasks
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <SectionTitle>
          <FaTasks /> Последние задачи
        </SectionTitle>
        <TaskList>
          {recentTasks.map((task, index) => (
            <TaskCard
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <TaskTitle>{task.title}</TaskTitle>
              <div style={{ marginBottom: '10px' }}>
                <TaskCategory>{task.category}</TaskCategory>
                <TaskDifficulty level={task.difficulty}>
                  {task.difficulty}
                </TaskDifficulty>
              </div>
              <TaskPoints>{task.points} очков</TaskPoints>
            </TaskCard>
          ))}
        </TaskList>
      </RecentTasks>

      <QuickActions
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <ActionButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.href = '/tasks'}
        >
          <ActionIcon>
            <FaTasks />
          </ActionIcon>
          <ActionText>Все задачи</ActionText>
        </ActionButton>

        <ActionButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.href = '/leaderboard'}
        >
          <ActionIcon>
            <FaTrophy />
          </ActionIcon>
          <ActionText>Рейтинг</ActionText>
        </ActionButton>
      </QuickActions>
    </DashboardContainer>
  );
};

export default Dashboard;