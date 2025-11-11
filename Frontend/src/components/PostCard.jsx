import { useState } from 'react';
import axios from 'axios';
import './PostCard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function PostCard({ post, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localPost, setLocalPost] = useState(post);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isOwner = user.id === post.userId;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInMinutes = Math.floor(diffInMs / 60000);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  const handleLike = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${API_URL}/api/posts/${post._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLocalPost({ ...localPost, likes: response.data.likes });
    } catch (err) {
      console.error('Failed to like post');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/api/posts/${post._id}/comment`,
        { text: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLocalPost(response.data.post);
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment');
    }
  };

  const handleEdit = async () => {
    if (!editContent.trim()) return;

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${API_URL}/api/posts/${post._id}`,
        { content: editContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLocalPost(response.data.post);
      onUpdate(response.data.post);
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update post');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/api/posts/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onDelete(post._id);
    } catch (err) {
      console.error('Failed to delete post');
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-avatar">
          {localPost.userName.charAt(0).toUpperCase()}
        </div>
        <div className="post-user-info">
          <h3>{localPost.userName}</h3>
          <span className="post-time">{formatDate(localPost.createdAt)}</span>
        </div>
        {isOwner && (
          <div className="post-actions-menu">
            <button onClick={() => setIsEditing(!isEditing)} className="edit-btn">
              Edit
            </button>
            <button onClick={handleDelete} className="delete-btn">
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="post-content">
        {isEditing ? (
          <div className="edit-section">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows="3"
            />
            <div className="edit-buttons">
              <button onClick={handleEdit} className="save-btn">Save</button>
              <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        ) : (
          <p>{localPost.content}</p>
        )}
      </div>

      <div className="post-stats">
        <span>{localPost.likes} likes</span>
        <span>{localPost.comments?.length || 0} comments</span>
      </div>

      <div className="post-actions">
        <button onClick={handleLike} className="action-btn">
          👍 Like
        </button>
        <button onClick={() => setShowComments(!showComments)} className="action-btn">
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
            />
            <button type="submit">Post</button>
          </form>

          <div className="comments-list">
            {localPost.comments?.map((comment, index) => (
              <div key={index} className="comment">
                <div className="comment-avatar">
                  {comment.userName.charAt(0).toUpperCase()}
                </div>
                <div className="comment-content">
                  <strong>{comment.userName}</strong>
                  <p>{comment.text}</p>
                  <span className="comment-time">{formatDate(comment.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PostCard;