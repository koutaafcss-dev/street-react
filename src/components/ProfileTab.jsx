import React from 'react';

const ProfileTab = ({ user }) => {
  return (
    <div className="profile-tab">
      <div className="header">
        <h1>{user.name}</h1>
        <div className="avatar">
          {user.avatar ? <img src={user.avatar} alt="Avatar" /> : <span>🚶</span>}
        </div>
      </div>
      <p>{user.bio}</p>
      <div className="tags">
        {user.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <h2>最近の記録</h2>
      <ul>
        {user.recentRecords.map(record => <li key={record.id}>{record.description}</li>)}
      </ul>
      <h2>街との関わり方</h2>
      <p>{user.relationshipSummary}</p>
    </div>
  );
};

export default ProfileTab;