import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ProfileOverview() {
  return (
    <Card className="border bg-card text-card-foreground shadow-sm">
      <CardHeader>
        <CardTitle>Profile Overview</CardTitle>
        <CardDescription>Manage your profile information and settings.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="John Doe" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" defaultValue="john.doe@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="bio">Bio</Label>
          <Input id="bio" defaultValue="A short bio about yourself." />
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button>Update Profile</Button>
      </CardFooter>
    </Card>
  )
}
