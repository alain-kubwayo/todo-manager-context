import { useAuth } from "./contexts/AuthContext";

const SignedInAs = () => {
    const { user } = useAuth();

    return ( 
        <p>Signed in as { user ? user.email : "Guest"}</p>
     );
}
 
export default SignedInAs;
