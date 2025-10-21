import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { FaUser, FaTrophy, FaFlag, FaChartLine, FaCalendarAlt, FaCog } from 'react-icons/fa';
import axios from 'axios';

const ProfileContainer = styled.div`
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
`;

const ProfileHeader = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #00ff00;
  border-radius: 12px;
  padding: 40px;
  margin-bottom: 30px;
  text-align: center;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.1);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #00ff00, #00bfff, #8a2be2);
  }
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(45deg, #00ff00, #00bfff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #0a0a0a;
  margin: 0 auto 20px;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.3);
`;

const Username = styled.h1`
  font-size: 2.5rem;
  color: #00ff00;
  text-shadow: 0 0 20px #00ff00;
  margin-bottom: 10px;
`;

const Email = styled.p`
  font-size: 1.1rem;
  color: #888;
  margin-bottom: 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 25px;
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

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  color: #00ff00;
  font-size: 1.3rem;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #333;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 10px;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #00ff00, #00bfff);
  border-radius: 4px;
  transition: width 0.3s ease;
`;

const ProgressText = styled.div`
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 0.9rem;
`;

const AchievementList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Achievement = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: rgba(10, 10, 10, 0.8);
  border: 1px solid #333;
  border-radius: 8px;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #00ff00;
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
  }
`;

const AchievementIcon = styled.div`
  font-size: 1.5rem;
  color: #00ff00;
`;

const AchievementInfo = styled.div`
  flex: 1;
`;

const AchievementTitle = styled.div`
  color: #00ff00;
  font-weight: bold;
  margin-bottom: 5px;
`;

const AchievementDescription = styled.div`
  color: #888;
  font-size: 0.9rem;
`;

const RecentActivity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: rgba(10, 10, 10, 0.8);
  border: 1px solid #333;
  border-radius: 6px;
  font-size: 0.9rem;
  color: #888;
`;

const ActivityIcon = styled.div`
  color: #00ff00;
  font-size: 1rem;
`;

const SettingsButton = styled.button`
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
  margin-top: 20px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 0, 0.4);
  }
`;

const Profile = () => {
  const { user } = useAuth();
  const [solvedTasks, setSolvedTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      // Здесь можно добавить запрос для получения решенных задач пользователя
      // const response = await axios.get(`/users/${user.id}/solutions`);
      // setSolvedTasks(response.data);
    } catch (error) {
      console.error('Ошибка загрузки данных пользователя:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProgressPercentage = () => {
    // Предполагаем, что всего задач 60
    const totalTasks = 60;
    return Math.round((user.solved_tasks / totalTasks) * 100);
  };

  const getAchievements = () => {
    const achievements = [];
    
    if (user.solved_tasks >= 1) {
      achievements.push({
        title: 'Первые шаги',
        description: 'Решили первую задачу',
        icon: <FaFlag />
      });
    }
    
    if (user.solved_tasks >= 10) {
      achievements.push({
        title: 'Десятка',
        description: 'Решили 10 задач',
        icon: <FaTrophy />
      });
    }
    
    if (user.solved_tasks >= 25) {
      achievements.push({
        title: 'Четверть',
        description: 'Решили 25 задач',
        icon: <FaChartLine />
      });
    }
    
    if (user.score >= 1000) {
      achievements.push({
        title: 'Тысячник',
        description: 'Заработали 1000 очков',
        icon: <FaTrophy />
      });
    }
    
    return achievements;
  };

  const achievements = getAchievements();

  if (loading) {
    return (
      <ProfileContainer>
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
          <p style={{ color: '#888' }}>Загрузка профиля...</p>
        </div>
      </ProfileContainer>
    );
  }

  return (
    <ProfileContainer>
      <ProfileHeader
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Avatar>
          <FaUser />
        </Avatar>
        <Username>{user.username}</Username>
        <Email>{user.email}</Email>
      </ProfileHeader>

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
          <StatValue>{user.score}</StatValue>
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
          <StatValue>{user.solved_tasks}</StatValue>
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
          <StatValue>{getProgressPercentage()}%</StatValue>
          <StatLabel>Прогресс</StatLabel>
        </StatCard>
      </StatsGrid>

      <ContentGrid>
        <Section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <SectionTitle>
            <FaChartLine /> Прогресс
          </SectionTitle>
          
          <ProgressBar>
            <ProgressFill style={{ width: `${getProgressPercentage()}%` }} />
          </ProgressBar>
          <ProgressText>
            <span>Решено: {user.solved_tasks}</span>
            <span>Всего: 60</span>
          </ProgressText>
        </Section>

        <Section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <SectionTitle>
            <FaTrophy /> Достижения
          </SectionTitle>
          
          <AchievementList>
            {achievements.length > 0 ? (
              achievements.map((achievement, index) => (
                <Achievement key={index}>
                  <AchievementIcon>
                    {achievement.icon}
                  </AchievementIcon>
                  <AchievementInfo>
                    <AchievementTitle>{achievement.title}</AchievementTitle>
                    <AchievementDescription>{achievement.description}</AchievementDescription>
                  </AchievementInfo>
                </Achievement>
              ))
            ) : (
              <div style={{ color: '#888', textAlign: 'center', padding: '20px' }}>
                Пока нет достижений
              </div>
            )}
          </AchievementList>
        </Section>
      </ContentGrid>

      <Section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <SectionTitle>
          <FaCalendarAlt /> Последняя активность
        </SectionTitle>
        
        <RecentActivity>
          <ActivityItem>
            <ActivityIcon>
              <FaFlag />
            </ActivityIcon>
            <span>Регистрация в системе</span>
          </ActivityItem>
          {user.solved_tasks > 0 && (
            <ActivityItem>
              <ActivityIcon>
                <FaTrophy />
              </ActivityIcon>
              <span>Решено {user.solved_tasks} задач</span>
            </ActivityItem>
          )}
        </RecentActivity>
      </Section>

      <SettingsButton>
        <FaCog /> Настройки профиля
      </SettingsButton>
    </ProfileContainer>
  );
};

export default Profile;