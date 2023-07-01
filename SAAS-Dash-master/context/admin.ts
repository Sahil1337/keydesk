import { createContext } from "react";

interface AdminContextProps {
    secret?: string;
}

const AdminContext = createContext<AdminContextProps>({
    secret: "",
});

export default AdminContext;