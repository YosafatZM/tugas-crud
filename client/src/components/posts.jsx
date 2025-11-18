import { useState, useEffect } from 'react'
import { getPosts, deletePost } from '../services/api';

const PostsList = ({onEdit}) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await getPosts();
            setPosts(response.data);
            setLoading(false);
        } catch(error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda Ingin Menghapus Data?')) {
            try {
                await deletePost(id);
                fetchPosts();
            } catch (error) {
                alert('Gagal Menghapus Data!!!')
            };
        };
    };

    if (loading) return <div className='text-center'>Loading..</div>;

    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead className='table-dark'>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Content</th>
                        <th>User</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((post, index) => (
                        <tr key={post.id}>
                            <td>{index + 1}</td>
                            <td>{post.title}</td>
                            <td>{post.content}</td>
                            <td>{post.users?.name || '-'}</td>
                            <td>
                                <button className='btn btn-sm btn-warning me-2' onClick={() => onEdit(post)}>Edit</button>
                                <button className='btn btn-sm btn-danger' onClick={() => handleDelete(post.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PostsList;