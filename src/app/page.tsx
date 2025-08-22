'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { MapModal } from '@/components/map-modal';
import { signupSchema, type SignupFormData } from '@/lib/validation/auth-validation';
import { MapPin, TreePine, Leaf, BarChart3, Zap, TrendingUp, Lightbulb, Globe } from 'lucide-react';
import { checkMe } from '@/lib/queries/use-checkme';
import { useMutationCustom } from '@/lib/queries/use-muation-custom';
import { useQueryClient } from '@tanstack/react-query';

const upcomingFeatures = [
  { icon: BarChart3, title: 'Carbon Score Comparison', description: 'Compare carbon footprints across different urban areas and track improvements over time.' },
  { icon: Lightbulb, title: 'AI Forecasting', description: 'Advanced machine learning models predict future carbon trends and optimization opportunities.' },
  { icon: Zap, title: 'EV Integration', description: 'Connect with electric vehicle charging networks and optimize clean transportation routes.' },
  { icon: TrendingUp, title: 'Impact Analytics', description: 'Detailed analytics showing the environmental impact of your decisions and policy changes.' },
  { icon: Globe, title: 'Global Benchmarks', description: 'Compare local carbon metrics with global sustainability benchmarks and best practices.' },
  { icon: Leaf, title: 'Green Recommendations', description: 'Personalized suggestions for reducing carbon footprint based on your location and usage patterns.' }
];

// Simple hook to fade in elements on scroll
function useFadeOnScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export default function HomePage() {
  const [mapOpen, setMapOpen] = useState(false);
  const router = useRouter();
  const { data: userAuthData = null, isLoading: authLoading, isError: authError } = checkMe();
  const user = userAuthData?.data;
  const isLoggedIn = userAuthData?.data?.user && !authLoading && !authError;
  const queryClient = useQueryClient();

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      type: 'Oneself',
      latitude: 20.2960,
      longitude: 85.8246,
      notifications: false,
    },
  });

  useEffect(() => {
    if (isLoggedIn) {
      form.reset({
        username: user?.username || '',
        email: user?.email || '',
        password: '',
        type: user?.type || 'Oneself',
        latitude: user?.latitute || 20.2960,
        longitude: user?.longitute || 85.8246,
        notifications: user?.notification || false,
      });
    }
  }, [form, userAuthData, isLoggedIn]);

  const idLoginMutation = useMutationCustom<SignupFormData>({
    apiRoute: '/api/signin',
    key: ['api/signin'],
    method: "POST",
    httpOnlyCookie: true,
    errorFallbackMsg: 'Signin Failed.',
    successFallbackMsg: "Signed in successfully.",
    onSuccessSideEffect: async () => {
      await queryClient.refetchQueries({ queryKey: ['me'], exact: true });
      const queryParams = new URLSearchParams({
        lat: user?.latitude.toString(),
        lng: user?.longitude.toString(),
        type: user?.type,
        notifications: user?.notifications.toString(),
      });
      router.push(`/sense?${queryParams.toString()}`);
      router.push('/');
    }
  });

  const onSubmit: SubmitHandler<SignupFormData> = (data: SignupFormData) => {
    if (!isLoggedIn) idLoginMutation.mutate(data);

    const queryParams = new URLSearchParams({
      lat: data.latitude.toString(),
      lng: data.longitude.toString(),
      type: data.type,
      notifications: data.notifications.toString(),
    });
    router.push(`/sense?${queryParams.toString()}`);
  };

  const handleLocationSelect = (lat: number, lng: number) => {
    form.setValue('latitude', lat);
    form.setValue('longitude', lng);
  };

  const heroFade = useFadeOnScroll();
  const formFade = useFadeOnScroll();
  const featuresFade = useFadeOnScroll();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroFade.ref} className={`container mx-auto px-4 py-16 lg:py-24 transition-opacity duration-700 ${heroFade.visible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-3xl opacity-30 scale-110"></div>
              <TreePine className="relative w-64 h-64 lg:w-80 lg:h-80 text-emerald-600 border-sm" />
            </div>
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">CarbonSense</h1>
            <p className="text-xl lg:text-2xl leading-relaxed">
              Turning urban carbon chaos into clear, actionable insights.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Badge variant="secondary">
                <Leaf className="w-4 h-4 mr-1" />
                AI-Powered
              </Badge>
              <Badge variant="secondary">
                <Globe className="w-4 h-4 mr-1" />
                Urban Intelligence
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section ref={formFade.ref} className={`container mx-auto px-4 pb-16 transition-opacity duration-700 ${formFade.visible ? 'opacity-100' : 'opacity-0'}`}>
        <Card className="max-w-md mx-auto shadow-xl border-0 backdrop-blur-sm">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl">Get CarbonSensed</CardTitle>
            <CardDescription>
              {isLoggedIn ? 'Select your location to continue' : 'Create your account to begin'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {!isLoggedIn && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input disabled={isLoggedIn} id="username" {...form.register('username')} />
                    {form.formState.errors.username && <p className="text-sm text-red-500">{form.formState.errors.username.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input disabled={isLoggedIn} id="email" type="email" {...form.register('email')} />
                    {form.formState.errors.email && <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input disabled={isLoggedIn} id="password" type="password" {...form.register('password')} />
                    {form.formState.errors.password && <p className="text-sm text-red-500">{form.formState.errors.password.message}</p>}
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select onValueChange={(value) => form.setValue('type', value as 'Oneself' | 'City Planner' | 'Industry')}>
                  <SelectTrigger className='bg-card text-card-foreground cursor-pointer'
                  ><SelectValue placeholder="Select your type" /></SelectTrigger>
                  <SelectContent className="bg-card text-card-foreground cursor-pointer">
                    <SelectItem value="Oneself" className=''>Oneself</SelectItem>
                    <SelectItem value="City Planner" className=''>City Planner</SelectItem>
                    <SelectItem value="Industry" className=''>Industry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label htmlFor="location" className='pr-4'>Location</Label>
                <Button type="button" variant="outline" onClick={() => setMapOpen(true)}>
                  <MapPin className=" h-4 w-4" />
                  {form.watch("latitude") && form.watch("longitude") ?
                    `${form.watch("latitude").toFixed(3)}, ${form.watch("longitude").toFixed(3)}`
                    : "Click to select location on map"}

                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="notifications" onCheckedChange={(checked) => form.setValue('notifications', checked as boolean)} />
                <Label htmlFor="notifications" className="text-sm">Enable daily email notifications</Label>
              </div>

              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">Get CarbonSense</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Upcoming Features Section */}
      <section ref={featuresFade.ref} className={`container mx-auto px-4 pb-16 transition-opacity duration-700 ${featuresFade.visible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Upcoming Features</h2>
          <p className="text-lg max-w-2xl mx-auto">
            Discover the advanced capabilities we're building to help you make better environmental decisions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingFeatures.map(feature => (
            <Card key={feature.title} className="h-full border-0 shadow-lg backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <MapModal open={mapOpen} onOpenChange={setMapOpen} onLocationSelect={handleLocationSelect}
        currentLocation={
          {
            lat: parseFloat(form.watch('latitude').toFixed(3)),
            lng: parseFloat(form.watch('longitude').toFixed(3))
          }}
      />
    </div>
  );
}
