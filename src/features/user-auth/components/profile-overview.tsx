import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ProfileOverview() {
  return (
    <Card className="border bg-card text-card-foreground shadow-sm">
      <CardHeader>
        <CardTitle>Обзор профиля</CardTitle>
        <CardDescription>Управляйте информацией профиля и настройками.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Имя</Label>
          <Input id="name" defaultValue="Иван Иванов" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" defaultValue="ivan.ivanov@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="bio">О себе</Label>
          <Input id="bio" defaultValue="Краткая информация о себе." />
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button>Обновить профиль</Button>
      </CardFooter>
    </Card>
  )
}
