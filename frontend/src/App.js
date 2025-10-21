import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import styled, { createGlobalStyle } from 'styled-components';
import { motion } from 'framer-motion';

// Компоненты
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import TaskDetail from './components/TaskDetail';
import Leaderboard from './components/Leaderboard';
import Profile from './components/Profile';

// Контекст аутентификации
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Глобальные стили
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Roboto Mono', monospace;
    background: #0a0a0a;
    color: #00ff00;
    overflow-x: hidden;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
`;

// Стили для основного контейнера
const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
  position: relative;
  overflow-x: hidden;
`;

// Анимированный фон
const AnimatedBackground = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
  background: 
    radial-gradient(circle at 20% 80%, rgba(0, 255, 0, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(0, 191, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(138, 43, 226, 0.1) 0%, transparent 50%);
`;

// Компонент для защищенных маршрутов
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="loading-container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: '#0a0a0a'
        }}
      >
        <div className="loading" style={{
          width: '40px',
          height: '40px',
          border: '3px solid #333',
          borderTop: '3px solid #00ff00',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </motion.div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
};

// Основной компонент приложения
const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Имитация загрузки
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="loading-screen"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: '#0a0a0a',
          color: '#00ff00'
        }}
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '20px',
            textShadow: '0 0 20px #00ff00'
          }}
        >
          CyberCore
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ duration: 2, delay: 0.5 }}
          style={{
            height: '4px',
            background: 'linear-gradient(90deg, #00ff00, #00bfff, #8a2be2)',
            borderRadius: '2px',
            marginBottom: '20px'
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            fontSize: '1rem',
            color: '#888'
          }}
        >
          Загрузка CTF-тренажера...
        </motion.div>
      </motion.div>
    );
  }

  return (
    <AppContainer>
      <AnimatedBackground
        animate={{
          background: [
            'radial-gradient(circle at 20% 80%, rgba(0, 255, 0, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0, 191, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(138, 43, 226, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 20%, rgba(0, 255, 0, 0.1) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(0, 191, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 60% 60%, rgba(138, 43, 226, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 40% 40%, rgba(0, 255, 0, 0.1) 0%, transparent 50%), radial-gradient(circle at 60% 60%, rgba(0, 191, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(138, 43, 226, 0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
      />
      
      <Header />
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/tasks" element={
          <ProtectedRoute>
            <Tasks />
          </ProtectedRoute>
        } />
        <Route path="/task/:id" element={
          <ProtectedRoute>
            <TaskDetail />
          </ProtectedRoute>
        } />
        <Route path="/leaderboard" element={
          <ProtectedRoute>
            <Leaderboard />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Routes>
      
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#00ff00',
            border: '1px solid #00ff00',
            fontFamily: 'Roboto Mono, monospace',
            boxShadow: '0 0 20px rgba(0, 255, 0, 0.3)'
          },
          success: {
            iconTheme: {
              primary: '#00ff00',
              secondary: '#1a1a1a'
            }
          },
          error: {
            iconTheme: {
              primary: '#ff4444',
              secondary: '#1a1a1a'
            }
          }
        }}
      />
    </AppContainer>
  );
};

// Главный компонент с провайдером аутентификации
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <GlobalStyle />
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;