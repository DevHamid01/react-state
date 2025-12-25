import React from 'react'
import { useState } from 'react'

const ConditionalRendering = () => {
    const [unreadMessages, setUnreadMessages] = useState(['friend request', 'new message', 'photo tag'])
  return (
    <div>
        {unreadMessages.length === 1 && 
        <h1>You Have {unreadMessages.length} unread message</h1>
        }
        {unreadMessages.length > 0 && 
        <h1>You Have {unreadMessages.length} unread messages</h1>
        }
        {unreadMessages.length === 0 &&
        <p> You are all caught up! </p>}
    </div>
  )
}

export default ConditionalRendering