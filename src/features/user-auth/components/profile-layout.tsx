"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { User, ShoppingBag, Heart, MapPin, Settings, CreditCard, Bell, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useProfile } from "../hooks/use-profile"
import { Loader2 } from "lucide-react"

const menuItems = [
  {
    id: "overview",
    label: "Обзор",
    icon: User,
    href: "/profile",
  },
  {
    id: "orders",
    label: "Мои заказы",
    icon: ShoppingBag,
    href: "/profile/orders",
    badge: 3,
  },
  {
    id: "favorites",
    label: "Избранное",
    icon: Heart,
    href: "/profile/favorites",
    badge: 12,
  },
  {
    id: "addresses",
    label: "Адреса",
    icon: MapPin,
    href: "/profile/addresses",
  },
  {
    id: "payment",
    label: "Способы оплаты",
    icon: CreditCard,
    href: "/profile/payment",
  },
  {
    id: "notifications",
    label: "Уведомления",
    icon: Bell,
    href: "/profile/notifications",
  },
  {
    id: "settings",
    label: "Настройки",
    icon: Settings,
    href: "/profile/settings",
  },
]

interface ProfileLayoutProps {
  children: React.ReactNode
}

export default function ProfileLayout({ children }: ProfileLayoutProps) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { profile, profileLoading } = useProfile()

  // Получаем имя пользователя для отображения
  const getUserDisplayName = () => {
    if (profileLoading) return "Загрузка...";
    if (!profile) return "Пользователь";

    if (profile.firstName && profile.lastName) {
      return `${profile.firstName} ${profile.lastName}`;
    }
    if (profile.firstName) {
      return profile.firstName;
    }
    if (profile.name) {
      return profile.name;
    }
    return profile.email?.split('@')[0] || "Пользователь";
  };

  const getUserEmail = () => {
    if (profileLoading) return "Загрузка...";
    return profile?.email || "email@example.com";
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">Мой профиль</h1>
        <p className="text-muted-foreground">Управляйте своим аккаунтом и настройками</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border rounded-lg p-6 sticky top-8">
            {/* User Info */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                {profileLoading ? (
                  <Loader2 className="h-8 w-8 text-gray-400 animate-spin" />
                ) : (
                  <User className="h-8 w-8 text-gray-400" />
                )}
              </div>
              <h3 className="font-semibold text-lg">
                {getUserDisplayName()}
              </h3>
              <p className="text-sm text-muted-foreground">
                {getUserEmail()}
              </p>
            </div>

            <Separator className="mb-6" />

            {/* Navigation */}
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center justify-between w-full p-3 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${isActive ? "bg-white text-black" : "bg-gray-200 text-gray-600"
                          }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>

            <Separator className="my-6" />

            {/* Logout */}
            <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
              <LogOut className="h-4 w-4 mr-3" />
              Выйти
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">{children}</div>
      </div>
    </div>
  )
}
