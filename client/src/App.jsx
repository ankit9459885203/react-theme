import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NoInternet from './NoInternet';
import Login from './Admin/Login';
import Dashboard from './Admin/Dashboard';
import Layout from './Admin/Common/Layout';
import PrivateRoute from './PrivateRoute';
import Profile from './Admin/Profile';
import Password from './Admin/Password';
import ContactList from './Admin/Contactus/ContactList';
import PrivacyPolicy from './Admin/Cms/PrivacyPolicy';
import AboutUs from './Admin/Cms/AboutUS';
import TermsConditions from './Admin/Cms/TermsConditions';
import UserList from './Admin/Users/UserList';
import NotificationSend from './Admin/Notifications/NotificationSend';
import Chat from './Admin/Chat/Chat';
import { SocketProvider } from './Admin/context/SocketContext';
import { ToastContainer } from 'react-toastify';
import { initOffcanvasBackButtonHandler } from './Config';
import ProviderList from './Admin/Users/ProviderList';
import Bookings from './Admin/Bookings/Bookings';


const App = () => {
  const isAuthenticated = localStorage.getItem("token");
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const cleanup = initOffcanvasBackButtonHandler();

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      cleanup();
    };
  }, []);



  if (!isOnline) {
    return <NoInternet />;
  }
  return (
    <>
      <SocketProvider>
        <Router>
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/' element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" />} />
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
              <Route path="/profile" element={<PrivateRoute element={<Profile />} />} />
              <Route path="/password" element={<PrivateRoute element={<Password />} />} />
              <Route path="/userlist" element={<PrivateRoute element={<UserList />} />} />
              <Route path="/providerlist" element={<PrivateRoute element={<ProviderList />} />} />
              <Route path="/contactlist" element={<PrivateRoute element={<ContactList />} />} />
              <Route path="/privacypolicy" element={<PrivateRoute element={<PrivacyPolicy />} />} />
              <Route path="/aboutus" element={<PrivateRoute element={<AboutUs />} />} />
              <Route path="/termsConditions" element={<PrivateRoute element={<TermsConditions />} />} />
              <Route path='/notification' element={<PrivateRoute element={<NotificationSend />} />} />
              <Route path='/chat' element={<PrivateRoute element={<Chat />} />} />
              <Route path="/bookinglist" element={<PrivateRoute element={<Bookings />} />} />
            </Route>
          </Routes>

        </Router>
      </SocketProvider>
      <ToastContainer />
    </>
  )
}

export default App
