"use client";

import { Checkbox } from "@qco/ui/components/checkbox";
import { FormControl, FormDescription, FormField, FormItem, FormLabel } from "@qco/ui/components/form";
import { Card, CardContent } from "@qco/ui/components/card";
import { Save, UserPlus } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";

interface SaveToProfileCheckboxProps {
    form: UseFormReturn<any>;
    isAuthenticated: boolean;
    dataMode: "profile" | "manual";
    className?: string;
}

export function SaveToProfileCheckbox({
    form,
    isAuthenticated,
    dataMode,
    className,
}: SaveToProfileCheckboxProps) {
    // Показываем чекбокс для авторизованных пользователей, даже если они используют данные из профиля
    // так как они могут изменить данные и захотеть их сохранить

    return (
        <Card className={className}>
            <CardContent className="p-4">
                <div className="space-y-4">
                    {/* Для авторизованных пользователей - сохранение в профиль */}
                    {isAuthenticated && (
                        <FormField
                            control={form.control}
                            name="saveToProfile"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                        <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel className="flex items-center gap-2 cursor-pointer">
                                            <Save className="h-4 w-4 text-muted-foreground" />
                                            {dataMode === "profile" ? "Обновить данные в профиле" : "Сохранить данные в профиль"}
                                        </FormLabel>
                                        <FormDescription className="text-xs">
                                            {dataMode === "profile"
                                                ? "Обновить контактные данные и адрес в вашем профиле на основе изменений в форме"
                                                : "Ваши контактные данные и адрес будут сохранены в профиле для быстрого оформления следующих заказов"
                                            }
                                        </FormDescription>
                                    </div>
                                </FormItem>
                            )}
                        />
                    )}

                    {/* Для неавторизованных пользователей - создание профиля */}
                    {!isAuthenticated && (
                        <FormField
                            control={form.control}
                            name="createProfile"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                        <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel className="flex items-center gap-2 cursor-pointer">
                                            <UserPlus className="h-4 w-4 text-muted-foreground" />
                                            Создать профиль для быстрого оформления
                                        </FormLabel>
                                        <FormDescription className="text-xs">
                                            Создайте профиль на основе данных заказа. Это позволит вам быстрее оформлять заказы в будущем и отслеживать их статус
                                        </FormDescription>
                                    </div>
                                </FormItem>
                            )}
                        />
                    )}
                </div>
            </CardContent>
        </Card>
    );
} 