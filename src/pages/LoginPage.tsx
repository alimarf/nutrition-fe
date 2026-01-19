import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Label } from '@/components/ui/label';


const loginSchema = z.object({
    email: z.email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>;



export const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    })

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        setError(null);

        try {
            await login(data.email, data.password);
            navigate('/dashboaard');
        } catch (error) {
            setError('Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className='container mx-auto px-4 py-20'>
            <div className='max-w-md mx-auto'>
                <Card>
                    <CardHeader className='space-y-1'>
                        <CardTitle className="text-2xl font-bold text-center">
                            Login to your account
                        </CardTitle>
                        <CardDescription className='text-center'>
                            Enter your email and password to continue
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
                            {/* Email Field */}
                            <div className='space-y-2'>
                                <Label htmlFor='email'>Email</Label>
                                <Input
                                    id='email'
                                    type='email'
                                    placeholder='you@example.com'
                                    {...register('email')}
                                    className={errors.email ? 'border-destructive' : ''}
                                />
                                {errors.email && (
                                    <p className='text-start text-sm text-destructive'>{errors.email.message}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className='space-y-2'>
                                <Label htmlFor='password'>Password</Label>
                                <Input
                                    id='password'
                                    type='password'
                                    placeholder='********'
                                    {...register('password')}
                                    className={errors.password ? 'border-destructive' : ''}
                                />
                                {errors.password && (
                                    <p className='text-start text-sm text-destructive'>{errors.password.message}</p>
                                )}
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className='p-3 text-sm text-destructive bg-destructive/10 rounded-md'>
                                    {error}
                                </div>
                            )}

                            {/* Submit Button */}
                            <Button type='submit' className='w-full' disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                        Logging in...
                                    </>
                                ) : (<>
                                    Login
                                </>)}
                            </Button>

                            {/* Sign Up Link */}
                            <div className='text-center text-sm'>
                                <span className='text-muted-foreground'>Don't have an account? </span>
                                <Link to='/signup' className='text-primary hover:underline'>Sign up</Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>

            </div>

        </div>
    );
};
