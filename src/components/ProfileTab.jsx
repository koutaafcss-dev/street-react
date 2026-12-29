import React from "react";

const ProfileTab = ({ user }) => {
  return (
    <div>
      <header>{user.name}</header>
      <div>{user.avatar}</div>
      <p>{user.bio}</p>
      <div>{user.tags.join(', ')}</div>
      <div>最近の記録</div>
      <div>{user.recentActivities.length} 件の活動</div>
      <div>街との関わり方サマリー</div>
    </div>
  );
};

export default ProfileTab;