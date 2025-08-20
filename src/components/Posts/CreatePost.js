import React, { useState } from 'react';
import { db } from '../../firebase/config';
import { collection, addDoc } from 'firebase/firestore';

const CreatePost = ({ user }) => {
  const [post, setPost] = useState({
    title: '',
    content: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    try {
      await addDoc(collection(db, 'posts'), {
        ...post,
        authorId: user.id,
        authorName: user.username,
        createdAt: new Date()
      });
      setPost({ title: '', content: '' });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={post.title}
        onChange={(e) => setPost({...post, title: e.target.value})}
      />
      <textarea
        placeholder="Content"
        value={post.content}
        onChange={(e) => setPost({...post, content: e.target.value})}
      />
      <button type="submit">Create Post</button>
    </form>
  );
};

export default CreatePost;
