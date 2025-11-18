import { use, useState } from "react";
import PostsForm from "../components/postsForm";
import PostsList from "../components/posts";

const PostsPage = () => {
    const [selected, setSelected] = useState(null);
    const [refresh, setRefresh] = useState(0);

    const handleSuccess = () => {
        setSelected(null);
        setRefresh(prev => prev + 1);

        const handleSuccess = () => {
            setSelected(null);
            setRefresh(prev => prev + 1);
        };
    };
    
    return (
        <div className="container py-4">
            <h3 className="mb-4">Manajemen Post</h3>
            <PostsForm 
                post={selected}
                onSuccess={handleSuccess}
            />
            <PostsList
                key={refresh}
                onEdit={setSelected}
            />
        </div>
    );
};

export default PostsPage;