import React from 'react'

const PostCard = ({ postData }) => {

    return (
        <div className='post-card'>
            <img src={postData.imageUrl} alt="network error" className='post-card-image' />
            <div className='like-shares-box'>
                <span className='likes'>❤️ {postData.likes}</span>
                <span className='shares'>🔗 {postData.shares}</span>
            </div>
            <div className='post-des'>
                {postData.description}
            </div>
        </div>
    )
}

export default PostCard
