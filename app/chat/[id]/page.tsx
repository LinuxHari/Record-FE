'use client'

import { useParams } from 'next/navigation';
import { useCallback } from 'react';
import { getChat } from '@/app/chat/api';
import useApi from '@/hooks/useApi';
import { ChatMessage, Role } from '@/app/chat/type';

const Chat = () => {
    const { id } = useParams<{id: string}>();
    const memoizedGetChat = useCallback(() => getChat<ChatMessage[]>(id), [id]);
    const { data, isLoading, error } = useApi(memoizedGetChat);

    return (
        <div className="flex flex-col gap-4">
            {isLoading && <p>Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {data && data.map((message) => (
                <div key={message.id} className={`p-4 rounded ${message.role === Role.User ? 'bg-blue-100 self-end' : 'bg-gray-100 self-start'}`}>
                    <p>{message.message}</p>
                    <span className="text-xs text-gray-500">{new Date(message.timestamp).toLocaleString()}</span>
                </div>
            ))}
        </div>
    )
}

export default Chat;