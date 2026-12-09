import React from 'react';

const ProfileTab = ({ userProfile }) => {
    return (
        <div>
            <header>{userProfile.name}</header>
            <img src={userProfile.avatar} alt='Profile Avatar' />
            <p>{userProfile.bio}</p>
            <div>{userProfile.tags.join(', ')}</div>
            <div>最近の記録: {userProfile.recentRecords.join(', ')}</div>
            <div>街との関わり方: {userProfile.cityEngagementSummary}</div>
        </div>
    );
};

export default ProfileTab;