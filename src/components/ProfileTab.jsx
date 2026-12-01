import React from 'react';

function ProfileTab({ user }) {
  return (
    <div>
      <header>{user.name}</header>
      <img src={user.avatar} alt="Avatar" />
      <p>{user.bio}</p>
      <div>{user.tags.join(', ')}</div>
      <h3>最近の記録</h3>
      {/* Assuming recentRecords is an array of records */}
      <ul>
        {user.recentRecords.map((record, index) => (
          <li key={index}>{record}</li>
        ))}
      </ul>
      <h3>街との関わり方サマリー</h3>
      <p>{user.cityInteractionSummary}</p>
    </div>
  );
}

export default ProfileTab;