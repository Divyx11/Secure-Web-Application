import React from 'react'
import PostCard from './PostCard'

const Dashboard = ({ formData }) => {


    const postData = [
        {
            "userName": "john_doe",
            "imageUrl": "https://picsum.photos/id/1011/600/600",
            "likes": 245,
            "description": "Exploring the beauty of nature 🌿",
            "shares": 32
        },
        {
            "userName": "sarah_smith",
            "imageUrl": "https://picsum.photos/id/1012/600/600",
            "likes": 189,
            "description": "Every moment is a fresh beginning ✨",
            "shares": 21
        },
        {
            "userName": "alex_dev",
            "imageUrl": "https://picsum.photos/id/1015/600/600",
            "likes": 532,
            "description": "Adventure is always a good idea 🏔️",
            "shares": 87
        },
        {
            "userName": "emma_wilson",
            "imageUrl": "https://picsum.photos/id/1020/600/600",
            "likes": 876,
            "description": "Collecting memories, not things ❤️",
            "shares": 104
        },
        {
            "userName": "mike_jones",
            "imageUrl": "https://picsum.photos/id/1024/600/600",
            "likes": 321,
            "description": "Just enjoying the little things in life.",
            "shares": 45
        },
        {
            "userName": "olivia_brown",
            "imageUrl": "https://picsum.photos/id/1025/600/600",
            "likes": 654,
            "description": "Happiness looks good on everyone! 😊",
            "shares": 76
        },
        {
            "userName": "david_lee",
            "imageUrl": "https://picsum.photos/id/1035/600/600",
            "likes": 112,
            "description": "Finding peace in the mountains.",
            "shares": 18
        },
        {
            "userName": "sophia_clark",
            "imageUrl": "https://picsum.photos/id/1039/600/600",
            "likes": 943,
            "description": "Life is better when you smile! 😍",
            "shares": 156
        },
        {
            "userName": "ryan_miller",
            "imageUrl": "https://picsum.photos/id/1040/600/600",
            "likes": 478,
            "description": "Chasing sunsets and dreams 🌅",
            "shares": 63
        },
        {
            "userName": "isabella_davis",
            "imageUrl": "https://picsum.photos/id/1043/600/600",
            "likes": 721,
            "description": "A beautiful day to make memories.",
            "shares": 92
        },
        {
            "userName": "noah_williams",
            "imageUrl": "https://picsum.photos/id/1050/600/600",
            "likes": 387,
            "description": "Weekend vibes with good energy! 🔥",
            "shares": 51
        },
        {
            "userName": "mia_johnson",
            "imageUrl": "https://picsum.photos/id/1060/600/600",
            "likes": 812,
            "description": "Nature is the best therapy 🌳",
            "shares": 119
        },
        {
            "userName": "ethan_walker",
            "imageUrl": "https://picsum.photos/id/1062/600/600",
            "likes": 256,
            "description": "Making every second count.",
            "shares": 34
        },
        {
            "userName": "ava_thompson",
            "imageUrl": "https://picsum.photos/id/1074/600/600",
            "likes": 1092,
            "description": "Dream big, work hard, stay humble! 💫",
            "shares": 203
        },
        {
            "userName": "liam_anderson",
            "imageUrl": "https://picsum.photos/id/1084/600/600",
            "likes": 567,
            "description": "Some moments deserve to be captured forever 📸",
            "shares": 81
        }
    ]



    return (
        <div>
            <h1 className='dash-heading'>
                Posts
            </h1>
            <div className='post-cards'>
                {postData.map((post) => {
                    return <PostCard postData={post} />
                })}
            </div>
        </div>
    )
}

export default Dashboard
