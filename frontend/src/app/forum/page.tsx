'use client';

import { useState } from 'react';
import { MessageSquare, ThumbsUp, Plus, User, Tag } from 'lucide-react';

export default function ForumPage() {
  const [posts, setPosts] = useState([
    {
      id: '1',
      author: 'John Doe',
      role: 'STUDENT',
      title: 'Tips for Graph Algorithms & Dynamic Programming in End-Sem Exam?',
      content: 'Can anyone share effective study techniques for Dijkstra and Floyd-Warshall graph memoization?',
      replies: 8,
      likes: 15,
      category: 'Homework',
      time: '2 hours ago'
    },
    {
      id: '2',
      author: 'Dr. Sarah Jenkins',
      role: 'TEACHER',
      title: 'AI Lab Machine GPU Allocation Schedule for Senior Projects',
      content: 'NVIDIA A100 GPU clusters are now open for reservation via the CSE Department portal.',
      replies: 14,
      likes: 32,
      category: 'Project',
      time: '1 day ago'
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setPosts([
      {
        id: Date.now().toString(),
        author: 'Current User',
        role: 'STUDENT',
        title: newTitle,
        content: newContent,
        replies: 0,
        likes: 1,
        category: 'General',
        time: 'Just now'
      },
      ...posts
    ]);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Campus Discussion Forum</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Q&A hub for students and faculty members</p>
        </div>
      </div>

      {/* New Post Box */}
      <form onSubmit={handlePost} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Ask a Question or Post Announcement</h3>
        <input
          type="text"
          placeholder="Topic Title..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
        />
        <textarea
          rows={2}
          placeholder="Describe your question..."
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
        ></textarea>
        <div className="flex justify-end">
          <button type="submit" className="px-6 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs">
            Post to Forum
          </button>
        </div>
      </form>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((p) => (
          <div key={p.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-[10px]">
                  {p.author[0]}
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">{p.author}</span>
                  <span className="text-[10px] text-slate-400 ml-2">({p.role})</span>
                </div>
              </div>
              <span className="text-slate-400 text-[10px]">{p.time}</span>
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white text-base">{p.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{p.content}</p>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1 cursor-pointer hover:text-sky-500">
                  <ThumbsUp className="w-4 h-4" /> <span>{p.likes}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <MessageSquare className="w-4 h-4" /> <span>{p.replies} Replies</span>
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                {p.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
