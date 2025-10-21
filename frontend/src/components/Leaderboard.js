import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaCrown, FaUser, FaFire } from 'react-icons/fa';
import axios from 'axios';

const LeaderboardContainer = styled.div`
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #00ff00;
  text-shadow: 0 0 20px #00ff00;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #888;
`;

const LeaderboardCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.1);
`;

const LeaderboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #333;
`;

const LeaderboardTitle = styled.h2`
  color: #00ff00;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const RefreshButton = styled.button`
  background: transparent;
  border: 1px solid #00ff00;
  color: #00ff00;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: #00ff00;
    color: #0a0a0a;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 0, 0.3);
  }
`;

const LeaderboardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const LeaderboardItem = styled(motion.div)`
  display: flex;
  align-items: center;
  padding: 15px 20px;
  background: rgba(10, 10, 10, 0.8);
  border: 1px solid #333;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    border-color: #00ff00;
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
    transform: translateX(5px);
  }
  
  &.top-1 {
    border-color: #ffd700;
    background: rgba(255, 215, 0, 0.1);
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #ffd700, #ffed4e);
    }
  }
  
  &.top-2 {
    border-color: #c0c0c0;
    background: rgba(192, 192, 192, 0.1);
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #c0c0c0, #e8e8e8);
    }
  }
  
  &.top-3 {
    border-color: #cd7f32;
    background: rgba(205, 127, 50, 0.1);
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #cd7f32, #daa520);
    }
  }
`;

const Rank = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => {
    switch(props.rank) {
      case 1: return '#ffd700';
      case 2: return '#c0c0c0';
      case 3: return '#cd7f32';
      default: return '#00ff00';
    }
  }};
  min-width: 40px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const RankIcon = styled.div`
  font-size: 1.2rem;
  color: ${props => {
    switch(props.rank) {
      case 1: return '#ffd700';
      case 2: return '#c0c0c0';
      case 3: return '#cd7f32';
      default: return '#00ff00';
    }
  }};
`;

const UserInfo = styled.div`
  flex: 1;
  margin-left: 20px;
`;

const Username = styled.div`
  font-size: 1.1rem;
  font-weight: bold;
  color: #00ff00;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const UserStats = styled.div`
  display: flex;
  gap: 20px;
  font-size: 0.9rem;
  color: #888;
`;

const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const Score = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
  color: #00ff00;
  min-width: 80px;
  text-align: right;
`;

const LoadingContainer = styled.div`
  text-align: center;
  padding: 60px 20px;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid #333;
  border-top: 3px solid #00ff00;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #888;
  
  h3 {
    color: #00ff00;
    margin-bottom: 10px;
    font-size: 1.5rem;
  }
  
  p {
    font-size: 1rem;
    line-height: 1.5;
  }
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
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #00ff00;
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
  }
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #00ff00;
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  color: #888;
  font-size: 0.9rem;
`;

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/leaderboard');
      setLeaderboard(response.data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Ошибка загрузки рейтинга:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1: return <FaCrown />;
      case 2: return <FaMedal />;
      case 3: return <FaMedal />;
      default: return <FaUser />;
    }
  };

  const getStats = () => {
    if (leaderboard.length === 0) return { totalUsers: 0, totalScore: 0, averageScore: 0 };
    
    const totalUsers = leaderboard.length;
    const totalScore = leaderboard.reduce((sum, user) => sum + user.score, 0);
    const averageScore = Math.round(totalScore / totalUsers);
    
    return { totalUsers, totalScore, averageScore };
  };

  const stats = getStats();

  if (loading) {
    return (
      <LeaderboardContainer>
        <LoadingContainer>
          <LoadingSpinner />
          <p>Загрузка рейтинга...</p>
        </LoadingContainer>
      </LeaderboardContainer>
    );
  }

  return (
    <LeaderboardContainer>
      <Header>
        <Title>Рейтинг игроков</Title>
        <Subtitle>Соревнуйтесь с другими хакерами</Subtitle>
      </Header>

      <StatsGrid>
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <StatValue>{stats.totalUsers}</StatValue>
          <StatLabel>Участников</StatLabel>
        </StatCard>
        
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <StatValue>{stats.totalScore}</StatValue>
          <StatLabel>Общий счет</StatLabel>
        </StatCard>
        
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <StatValue>{stats.averageScore}</StatValue>
          <StatLabel>Средний счет</StatLabel>
        </StatCard>
      </StatsGrid>

      <LeaderboardCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <LeaderboardHeader>
          <LeaderboardTitle>
            <FaTrophy /> Топ игроков
          </LeaderboardTitle>
          <RefreshButton onClick={fetchLeaderboard}>
            Обновить
          </RefreshButton>
        </LeaderboardHeader>

        {leaderboard.length === 0 ? (
          <EmptyState>
            <h3>Рейтинг пуст</h3>
            <p>Пока никто не решил ни одной задачи</p>
          </EmptyState>
        ) : (
          <LeaderboardList>
            {leaderboard.map((user, index) => (
              <LeaderboardItem
                key={user.username}
                className={`top-${index + 1}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Rank rank={index + 1}>
                  {index < 3 ? (
                    <RankIcon rank={index + 1}>
                      {getRankIcon(index + 1)}
                    </RankIcon>
                  ) : (
                    index + 1
                  )}
                </Rank>
                
                <UserInfo>
                  <Username>
                    <FaUser />
                    {user.username}
                  </Username>
                  <UserStats>
                    <StatItem>
                      <FaFire />
                      {user.solved_tasks} задач
                    </StatItem>
                  </UserStats>
                </UserInfo>
                
                <Score>{user.score}</Score>
              </LeaderboardItem>
            ))}
          </LeaderboardList>
        )}

        {lastUpdated && (
          <div style={{
            textAlign: 'center',
            marginTop: '20px',
            color: '#666',
            fontSize: '0.8rem'
          }}>
            Последнее обновление: {lastUpdated.toLocaleString('ru-RU')}
          </div>
        )}
      </LeaderboardCard>
    </LeaderboardContainer>
  );
};

export default Leaderboard;