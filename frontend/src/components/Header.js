import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { 
  FaUser, 
  FaTasks, 
  FaTrophy, 
  FaSignOutAlt, 
  FaBars, 
  FaTimes,
  FaHome,
  FaUserCircle
} from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: rgba(26, 26, 26, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #00ff00;
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 20px rgba(0, 255, 0, 0.1);
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: bold;
  color: #00ff00;
  text-decoration: none;
  text-shadow: 0 0 10px #00ff00;
  transition: all 0.3s ease;
  
  &:hover {
    text-shadow: 0 0 20px #00ff00;
    transform: scale(1.05);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background: rgba(26, 26, 26, 0.98);
    backdrop-filter: blur(10px);
    flex-direction: column;
    padding: 20px;
    border-bottom: 1px solid #00ff00;
    box-shadow: 0 5px 20px rgba(0, 255, 0, 0.1);
  }
`;

const NavLink = styled(Link)`
  color: #888;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 4px;
  
  &:hover {
    color: #00ff00;
    background: rgba(0, 255, 0, 0.1);
    transform: translateY(-2px);
  }
  
  &.active {
    color: #00ff00;
    background: rgba(0, 255, 0, 0.1);
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  color: #00ff00;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const UserScore = styled.div`
  background: rgba(0, 255, 0, 0.1);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  border: 1px solid #00ff00;
`;

const LogoutButton = styled.button`
  background: transparent;
  border: 1px solid #ff4444;
  color: #ff4444;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: #ff4444;
    color: #0a0a0a;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 68, 68, 0.3);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #00ff00;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    display: block;
  }
  
  &:hover {
    transform: scale(1.1);
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const AuthButton = styled(Link)`
  background: transparent;
  border: 1px solid #00ff00;
  color: #00ff00;
  padding: 8px 20px;
  text-decoration: none;
  border-radius: 4px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: #00ff00;
    color: #0a0a0a;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 0, 0.3);
  }
`;

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">CyberCore</Logo>
        
        {user ? (
          <>
            <NavLinks isOpen={isMobileMenuOpen}>
              <NavLink to="/" className={isActive('/')}>
                <FaHome /> Главная
              </NavLink>
              <NavLink to="/tasks" className={isActive('/tasks')}>
                <FaTasks /> Задачи
              </NavLink>
              <NavLink to="/leaderboard" className={isActive('/leaderboard')}>
                <FaTrophy /> Рейтинг
              </NavLink>
              <NavLink to="/profile" className={isActive('/profile')}>
                <FaUserCircle /> Профиль
              </NavLink>
            </NavLinks>
            
            <UserInfo>
              <UserScore>
                {user.score} очков
              </UserScore>
              <LogoutButton onClick={handleLogout}>
                <FaSignOutAlt /> Выйти
              </LogoutButton>
            </UserInfo>
          </>
        ) : (
          <AuthButtons>
            <AuthButton to="/login">
              <FaUser /> Войти
            </AuthButton>
            <AuthButton to="/register">
              <FaUser /> Регистрация
            </AuthButton>
          </AuthButtons>
        )}
        
        <MobileMenuButton onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;