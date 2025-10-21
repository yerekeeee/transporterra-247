import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter, FaFlag, FaDownload, FaEye } from 'react-icons/fa';
import axios from 'axios';

const TasksContainer = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #00ff00;
  text-shadow: 0 0 20px #00ff00;
`;

const SearchContainer = styled.div`
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  align-items: center;
`;

const SearchInput = styled.input`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 6px;
  padding: 10px 15px 10px 40px;
  color: #00ff00;
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  width: 250px;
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

const SearchIcon = styled.div`
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  font-size: 16px;
`;

const SearchWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const FilterSelect = styled.select`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 6px;
  padding: 10px 15px;
  color: #00ff00;
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #00ff00;
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
  }
  
  option {
    background: #1a1a1a;
    color: #00ff00;
  }
`;

const TasksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const TaskCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 25px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  
  &:hover {
    border-color: #00ff00;
    box-shadow: 0 0 25px rgba(0, 255, 0, 0.2);
    transform: translateY(-5px);
  }
  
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
  margin-bottom: 15px;
`;

const TaskTitle = styled.h3`
  color: #00ff00;
  font-size: 1.2rem;
  margin-bottom: 8px;
  line-height: 1.3;
`;

const TaskMeta = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const TaskCategory = styled.span`
  background: rgba(0, 255, 0, 0.1);
  color: #00ff00;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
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
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  border: 1px solid ${props => {
    switch(props.level) {
      case 'Easy': return '#00ff00';
      case 'Medium': return '#ffa500';
      case 'Hard': return '#ff4444';
      default: return '#888';
    }
  }};
`;

const TaskDescription = styled.p`
  color: #888;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TaskFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
`;

const TaskPoints = styled.div`
  color: #00ff00;
  font-weight: bold;
  font-size: 1.1rem;
`;

const TaskActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  background: transparent;
  border: 1px solid #333;
  color: #888;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
  
  &:hover {
    border-color: #00ff00;
    color: #00ff00;
    background: rgba(0, 255, 0, 0.1);
  }
`;

const StatsContainer = styled.div`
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

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = ['Web', 'Crypto', 'Reverse', 'Forensics', 'PWN', 'OSINT', 'Stego'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    filterTasks();
  }, [tasks, searchTerm, categoryFilter, difficultyFilter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Ошибка загрузки задач:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTasks = () => {
    let filtered = tasks;

    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(task => task.category === categoryFilter);
    }

    if (difficultyFilter) {
      filtered = filtered.filter(task => task.difficulty === difficultyFilter);
    }

    setFilteredTasks(filtered);
  };

  const getStats = () => {
    const totalTasks = tasks.length;
    const easyTasks = tasks.filter(task => task.difficulty === 'Easy').length;
    const mediumTasks = tasks.filter(task => task.difficulty === 'Medium').length;
    const hardTasks = tasks.filter(task => task.difficulty === 'Hard').length;

    return { totalTasks, easyTasks, mediumTasks, hardTasks };
  };

  const stats = getStats();

  if (loading) {
    return (
      <TasksContainer>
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
          <p style={{ color: '#888' }}>Загрузка задач...</p>
        </div>
      </TasksContainer>
    );
  }

  return (
    <TasksContainer>
      <Header>
        <Title>Задачи</Title>
        <SearchContainer>
          <SearchWrapper>
            <SearchIcon>
              <FaSearch />
            </SearchIcon>
            <SearchInput
              type="text"
              placeholder="Поиск задач..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          
          <FilterSelect
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">Все категории</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </FilterSelect>
          
          <FilterSelect
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            <option value="">Все сложности</option>
            {difficulties.map(difficulty => (
              <option key={difficulty} value={difficulty}>{difficulty}</option>
            ))}
          </FilterSelect>
        </SearchContainer>
      </Header>

      <StatsContainer>
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <StatValue>{stats.totalTasks}</StatValue>
          <StatLabel>Всего задач</StatLabel>
        </StatCard>
        
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <StatValue>{stats.easyTasks}</StatValue>
          <StatLabel>Легких</StatLabel>
        </StatCard>
        
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <StatValue>{stats.mediumTasks}</StatValue>
          <StatLabel>Средних</StatLabel>
        </StatCard>
        
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <StatValue>{stats.hardTasks}</StatValue>
          <StatLabel>Сложных</StatLabel>
        </StatCard>
      </StatsContainer>

      {filteredTasks.length === 0 ? (
        <EmptyState>
          <h3>Задачи не найдены</h3>
          <p>Попробуйте изменить параметры поиска или фильтры</p>
        </EmptyState>
      ) : (
        <TasksGrid>
          {filteredTasks.map((task, index) => (
            <TaskCard
              key={task.id}
              difficulty={task.difficulty}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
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
              </TaskHeader>
              
              <TaskDescription>{task.description}</TaskDescription>
              
              <TaskFooter>
                <TaskPoints>{task.points} очков</TaskPoints>
                <TaskActions>
                  <ActionButton title="Просмотреть">
                    <FaEye />
                  </ActionButton>
                  {task.file_url && (
                    <ActionButton title="Скачать файл">
                      <FaDownload />
                    </ActionButton>
                  )}
                  <Link to={`/task/${task.id}`}>
                    <ActionButton title="Решить">
                      <FaFlag />
                    </ActionButton>
                  </Link>
                </TaskActions>
              </TaskFooter>
            </TaskCard>
          ))}
        </TasksGrid>
      )}
    </TasksContainer>
  );
};

export default Tasks;