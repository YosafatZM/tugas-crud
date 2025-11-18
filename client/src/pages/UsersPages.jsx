import { use, useState } from "react";
import UsersForm from "../components/usersForm.jsx";
import UsersList from "../components/users.jsx";

const UsersPage = () => {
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
            <h3 className="mb-4">Manajemen User</h3>
            <UsersForm 
                user={selected}
                onSuccess={handleSuccess}
            />
            <UsersList
                key={refresh}
                onEdit={setSelected}
            />
        </div>
    );
};

export default UsersPage;