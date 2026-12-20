import React from 'react';

const ProfileTab = ({ user }) => {
  return (
    <div>
      <div className="header">
        <h1>{user.name}</h1>
        <div className="avatar">
          <img src={user.avatar} alt="avatar" />
        </div>
      </div>
      <div className="bio">
        <p>{user.bio}</p>
      </div>
      <div className="tags">
        {user.tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <div className="recent-records">
        <h2>最近の記録</h2>
        {/* Add logic to display user's recent records here */}
      </div>
      <div className="city-summary">
        <h2>街との関わり方サマリー</h2>
        {/* Add logic for city engagement summary here */}
      </div>
    </div>
  );
};

export default ProfileTab;