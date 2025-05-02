"use client";
export default function CommunityPage({ params }) {
    const { communityId } = params;
  
    return (
      <div>
        <h1>Community: {communityId}</h1>
        {/* Fetch and display community details here */}
      </div>
    );
  }
  