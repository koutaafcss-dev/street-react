import React from 'react';

const ProfileTab = ({ userProfile }) => {
  const { avatar, name, bio, tags, recentRecords, neighborhoodSummary } = userProfile;

  return (
    <div>
      <div className="profile-header">
        <img src={avatar} alt={`${name}'s avatar`} />
        <h2>{name}</h2>
      </div>
      <div className="bio">
        <p>{bio}</p>
      </div>
      <div className="tags">
        <h3>My Tags</h3>
        <ul>
          {tags.map((tag, index) => <li key={index}>{tag}</li>)}
        </ul>
      </div>
      <div className="recent-records">
        <h3>Recent Records</h3>
        <ul>
          {recentRecords.map((record, index) => <li key={index}>{record}</li>)}
        </ul>
      </div>
      <div className="neighborhood-summary">
        <h3>Neighborhood Summary</h3>
        <p>{neighborhoodSummary}</p>
      </div>
    </div>
  );
};

export default ProfileTab;