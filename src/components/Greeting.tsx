import { useAuth } from "./contexts/AuthContext";

const Greeting = () => {
    const { user } = useAuth()
    return (
        <section>
            <h1>Hello, { user ? user.name: 'Guest'}</h1>
            <p>You have 3 tasks due this week</p>
        </section>
    );
}

export default Greeting;
