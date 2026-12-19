import React from 'react';

const ProfileTab = ({ user }) => {
  return (
    <div>
      <header>{user.name}</header>
      <div>{user.avatar}</div>
      <p>{user.bio}</p>
      <div>{user.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <h3>最近の記録</h3>
      <div>{user.records.map(record => <div key={record.id}>{record.content}</div>)}</div>
      <h3>街との関わり方</h3>
      <p>{user.cityEngagementSummary}</p>
    </div>
  );
};

export default ProfileTab;