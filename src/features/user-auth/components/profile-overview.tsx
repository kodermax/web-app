"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@qco/ui/components/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@qco/ui/components/card";
import { Input } from "@qco/ui/components/input";
import { Label } from "@qco/ui/components/label";
import { useProfile } from "../hooks/use-profile";
import { updateProfileInput } from "@qco/web-validators/profile";
import type { z } from "zod";

type UpdateProfileFormData = z.infer<typeof updateProfileInput>;

export function ProfileOverview() {
  const { profile, profileLoading, updateProfile, isUpdating } = useProfile();

  const form = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileInput),
    defaultValues: {
      name: "",
      email: "",
      bio: "",
      phone: "",
      dateOfBirth: "",
      gender: undefined,
    },
  });

  // Обновляем значения формы когда данные профиля загружены
  React.useEffect(() => {
    if (profile) {
      form.reset({
        name: profile.name || "",
        email: profile.email || "",
        bio: "",
        phone: "",
        dateOfBirth: "",
        gender: undefined,
      });
    }
  }, [profile, form]);

  const onSubmit = (data: UpdateProfileFormData) => {
    updateProfile(data);
  };

  if (profileLoading) {
    return (
      <Card className="border bg-card text-card-foreground shadow-sm">
        <CardHeader>
          <CardTitle>Обзор профиля</CardTitle>
          <CardDescription>Загрузка данных профиля...</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Имя</Label>
            <Input id="name" disabled />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" disabled />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border bg-card text-card-foreground shadow-sm">
      <CardHeader>
        <CardTitle>Обзор профиля</CardTitle>
        <CardDescription>Управляйте информацией профиля и настройками.</CardDescription>
      </CardHeader>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Имя</Label>
            <Input
              id="name"
              {...form.register("name")}
              placeholder="Введите ваше имя"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-destructive">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              {...form.register("email")}
              placeholder="Введите ваш email"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bio">О себе</Label>
            <Input
              id="bio"
              {...form.register("bio")}
              placeholder="Краткая информация о себе"
            />
            {form.formState.errors.bio && (
              <p className="text-sm text-destructive">
                {form.formState.errors.bio.message}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" disabled={isUpdating}>
            {isUpdating ? "Обновление..." : "Обновить профиль"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
