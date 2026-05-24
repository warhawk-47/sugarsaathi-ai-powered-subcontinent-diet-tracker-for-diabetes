import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useFoodStore } from '@/store/useFoodStore';
import { toast } from 'sonner';
import { UserIcon } from '@/components/icons/IllustrativeIcons';
const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  dailyCarbLimit: z.number().min(50).max(500),
  dailyGLLimit: z.number().min(20).max(300),
});
type ProfileFormValues = z.infer<typeof profileSchema>;
interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export function ProfileModal({ open, onOpenChange }: ProfileModalProps) {
  const currentProfile = useFoodStore(s => s.userProfile);
  const updateProfile = useFoodStore(s => s.updateProfile);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: currentProfile.name,
      dailyCarbLimit: currentProfile.dailyCarbLimit,
      dailyGLLimit: currentProfile.dailyGLLimit,
    },
  });
  const onSubmit = (values: ProfileFormValues) => {
    updateProfile(values);
    toast.success('Profile preferences updated!');
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] paper-bg sketchy-border border-none">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 text-teal">
              <UserIcon />
            </div>
            <DialogTitle className="text-2xl font-display text-teal">Personalize Saathi</DialogTitle>
          </div>
          <DialogDescription className="italic">
            Adjust your daily targets to match your doctor's recommendations.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold">Display Name</FormLabel>
                  <FormControl>
                    <Input {...field} className="sketchy-border focus-visible:ring-teal" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="dailyCarbLimit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold">Carb Goal (g)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        {...field} 
                        onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))}
                        className="sketchy-border focus-visible:ring-saffron" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dailyGLLimit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold">GL Goal</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        {...field} 
                        onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))}
                        className="sketchy-border focus-visible:ring-teal" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full bg-teal hover:bg-teal/90 text-white sketchy-border h-12 font-bold">
                Save Preferences
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}