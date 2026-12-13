import React from 'react';

function ProfileTab({ user }) {
  return (
    <div>
      <header>{user.name}</header>
      <img src={user.avatar} alt={`${user.name}'s avatar`} />
      <p>{user.bio}</p>
      <div className="tags">{user.tags.join(', ')}</div>
      <div className="recent-records">{user.recentRecords.join(', ')}</div>
      <div className="city-summary">{user.citySummary}</div>
    </div>
  );
}

export default ProfileTab;