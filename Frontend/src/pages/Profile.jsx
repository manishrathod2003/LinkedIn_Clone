import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import './Profile.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Profile({ onLogout }) {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/users/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfileData(response.data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      if (err.response?.status === 401) {
        onLogout();
        navigate('/login');
      }
    }
  };

  const handlePostDeleted = (postId) => {
    setProfileData({
      ...profileData,
      posts: profileData.posts.filter(post => post._id !== postId)
    });
  };

  const handlePostUpdated = (updatedPost) => {
    setProfileData({
      ...profileData,
      posts: profileData.posts.map(post => 
        post._id === updatedPost._id ? updatedPost : post
      )
    });
  };

  if (loading) {
    return (
      <div>
        <Navbar onLogout={onLogout} />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar onLogout={onLogout} />
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            {profileData?.user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h1>{profileData?.user?.name}</h1>
            <p>{profileData?.user?.email}</p>
            <p className="post-count">{profileData?.posts?.length || 0} posts</p>
          </div>
        </div>

        <div className="profile-posts">
          <h2>Your Posts</h2>
          {profileData?.posts?.length === 0 ? (
            <div className="no-posts">
              <p>You haven't posted anything yet.</p>
            </div>
          ) : (
            <div className="posts-list">
              {profileData?.posts?.map(post => (
                <PostCard 
                  key={post._id} 
                  post={post} 
                  onDelete={handlePostDeleted}
                  onUpdate={handlePostUpdated}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;