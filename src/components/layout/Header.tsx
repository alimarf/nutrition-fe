import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';


export const Header = () => {
    const { isAuthenticated, logout } = useAuth();

    return (
        <header className='border-b border-border bg-background sticky top-0 z-50'>
            <div className='container mx-auto px-4 py-4 flex items-center justify-between'>
                <Link to='/' className='text-2xl font-bold text-foreground'>
                    AI Food & Life Coach
                </Link>

                <nav className='flex items-center gap-4'>
                    {isAuthenticated ? (<>
                        <Link to="/dashboard">
                            <Button variant="ghost">Dashboard</Button>
                        </Link>
                        <Button variant="outline" onClick={logout}>
                            Logout
                        </Button>
                    </>) : (<>
                    <Link to='/login'>
                        <Button variant='ghost'>Login</Button>
                    </Link>
                    <Link to='/signup'>
                        <Button variant='ghost'>Signup</Button>
                    </Link>
                    </>)}
                </nav>
            </div>
        </header>
    );
}