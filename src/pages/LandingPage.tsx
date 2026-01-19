import { FeatureCard, PhilosophyCard } from '@/components/molecules';
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { desc } from "framer-motion/client";
import { ArrowRight, Heart, Sparkles, Target, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";


export const LandingPage = () => {
    return (
        <div className='container mx-auto px-4 py-12'>
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >

                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                        AI Food & Life Coach
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground mb-4">
                        Understand how your eating habits affect your future
                    </p>

                    <p className="text-lg text-muted-foreground mb-8">
                        Get supportive, coach-style guidance without strict dieting or guilt
                    </p>

                    <div className="flex gap-4 justify-center">
                        <Link to='/signup'>
                            <Button size='lg' className="text-lg px-8">
                                Get Started
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>

                        <Link to='/login'>
                            <Button size="lg" variant="outline" className="text-lg px-8">
                                Login
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Value Proposition */}
            <section className="bg-muted/50 py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            If you keep eating like this, here's what will likely happen
                        </h2>

                        <p className="text-xl text-muted-foreground">
                            And here's the simplest way to improve it
                        </p>

                    </motion.div>
                </div>
            </section>


            {/* Features Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Sparkles className="h-8 w-8 mx-auto" />}
                        title="Smart Onboarding"
                        description="Capture your body, lifestyle, and eating patterns to get personalized insights"
                    />
                    <FeatureCard
                        icon={<TrendingUp className="h-8 w-8 mx-auto" />}
                        title="Future Projections"
                        description="See 1, 3, 6, and 12-month projections based on your current habits"
                    />
                    <FeatureCard
                        icon={<Target className="h-8 w-8 mx-auto" />}
                        title="Daily Calorie Awareness"
                        description="Track your daily intake with supportive guidance, not strict tracking"
                    />
                    <FeatureCard
                        icon={<Heart className="h-8 w-8 mx-auto" />}
                        title="AI-Powered Coaching"
                        description="Get insights and recommendations, not just data and numbers"
                    />
                    <FeatureCard
                        icon={<Sparkles className="h-8 w-8 mx-auto" />}
                        title="Minimal Behavior Changes"
                        description="Small, personalized adjustments that fit your lifestyle"
                    />
                    <FeatureCard
                        icon={<TrendingUp className="h-8 w-8 mx-auto" />}
                        title="Monthly Updates"
                        description="Regular insight updates to keep you on track"
                    />
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="bg-muted/50 py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                            Our Philosophy
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <PhilosophyCard
                                title="Coaching over Control"
                                description="we guide you, not restrict you"
                            />
                            <PhilosophyCard
                                title="Insight over Tracking"
                                description="Understanding beats counting every calorie"
                            />
                            <PhilosophyCard
                                title="Progress over Perfection"
                                description="Small wins lead to big changes"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto"
                >

                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Ready to improve your health outcomes?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8">
                        Start your journey with AI-powered guidance today
                    </p>
                    <Link to='/signup'>
                        <Button size="lg" className="text-lg px-8">
                            Get Started Free
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </motion.div>

            </section>
        </div>
    );
}