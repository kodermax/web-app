"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, Save } from "lucide-react";
import { profileFormSchema, type ProfileFormValues } from "../schemas/profile";
import { useProfile } from "../hooks/use-profile";

export function ProfileOverview() {
  const { profile, profileLoading, profileError, updateProfile, isUpdating } = useProfile();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      firstName: profile?.firstName || "",
      lastName: profile?.lastName || "",
      phone: profile?.phone || "",
    },
  });

  // Обновляем значения формы когда данные профиля загружены
  React.useEffect(() => {
    if (profile) {
      form.reset({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        phone: profile.phone || "",
      });
    }
  }, [profile, form]);

  function onSubmit(values: ProfileFormValues) {
    updateProfile(values);
  }

  if (profileLoading) {
    return (
      <Card className="border bg-card text-card-foreground shadow-sm">
        <CardHeader>
          <CardTitle>Профиль</CardTitle>
          <CardDescription>Управление личной информацией</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Загрузка профиля...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (profileError) {
    return (
      <Card className="border bg-card text-card-foreground shadow-sm">
        <CardHeader>
          <CardTitle>Ошибка</CardTitle>
          <CardDescription>Не удалось загрузить профиль</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-destructive">
            {profileError.message || "Произошла ошибка при загрузке данных"}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border bg-card text-card-foreground shadow-sm">
      <CardHeader>
        <CardTitle>Профиль</CardTitle>
        <CardDescription>Управление личной информацией и настройками</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <CardContent className="grid gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Имя</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите ваше имя" {...field} />
                  </FormControl>
                  <FormDescription>
                    Ваше имя будет отображаться в профиле
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Фамилия</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите вашу фамилию" {...field} />
                  </FormControl>
                  <FormDescription>
                    Ваша фамилия будет отображаться в профиле
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Телефон</FormLabel>
                  <FormControl>
                    <Input placeholder="+7 (999) 123-45-67" {...field} />
                  </FormControl>
                  <FormDescription>
                    Номер телефона для связи (необязательно)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Отображение email (только для чтения) */}
            <div className="grid gap-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                value={profile?.email || ""}
                disabled
                className="bg-muted"
              />
              <p className="text-sm text-muted-foreground">
                Email не может быть изменен
              </p>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button type="submit" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              <Save className="mr-2 h-4 w-4" />
              Сохранить изменения
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
