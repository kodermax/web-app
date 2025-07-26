"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@qco/ui/components/form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { clearCartData, getCartIdForApi, saveCartData } from "@/lib/cart-utils";
import { useTRPC } from "@/trpc/react";

import { CheckoutSkeleton } from "./checkout-skeleton";
import { CheckoutStates } from "./checkout-states";
// Импорты компонентов
import { ContactInformationForm } from "./contact-information-form";
import { DeliveryAddressForm } from "./delivery-address-form";
import { OrderSummary } from "./order-summary";
import { PaymentMethodForm } from "./payment-method-form";
import { ShippingMethodForm } from "./shipping-method-form";
// Импорты новых компонентов для интеграции с профилем
import { ProfileDataSelector } from "./profile-data-selector";
import { SavedAddressesSelector } from "./saved-addresses-selector";
import { SaveToProfileCheckbox } from "./save-to-profile-checkbox";
import { ExistingProfilesSelector } from "./existing-profiles-selector";
import { useProfileDataForCheckout, type AddressData } from "../hooks/use-profile-data";
import { useExistingProfiles } from "../hooks/use-existing-profiles";

// Схема валидации для формы оформления заказа
const checkoutFormSchema = z.object({
  // Контактная информация
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Введите корректный email"),
  phone: z.string().min(10, "Телефон должен содержать минимум 10 цифр"),
  company: z.string().optional().or(z.literal("")),

  // Адрес доставки
  address: z.string().min(5, "Адрес должен содержать минимум 5 символов"),
  apartment: z.string().optional(),
  city: z.string().min(2, "Город должен содержать минимум 2 символа"),
  state: z.string().min(2, "Регион должен содержать минимум 2 символа"),
  postalCode: z
    .string()
    .min(5, "Почтовый индекс должен содержать минимум 5 символов"),

  // Способ доставки
  shippingMethod: z.string().min(1, "Выберите способ доставки"),
  deliveryDate: z.date().optional(),
  deliveryTimeSlot: z.string().optional(),
  deliveryInstructions: z.string().optional(),

  // Способ оплаты
  paymentMethod: z.enum(["cash-on-delivery", "card-on-delivery"]),

  // Дополнительные опции
  billingAddressSame: z.boolean(),

  // Опция сохранения данных в профиль
  saveToProfile: z.boolean().optional(),

  // Опция создания профиля
  createProfile: z.boolean().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

const CheckoutPage = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  // Состояние для ID корзины
  const [cartParams, setCartParams] = useState<{
    cartId?: string;
    sessionId?: string;
  }>({});

  // Состояние для режима заполнения данных
  const [dataMode, setDataMode] = useState<"profile" | "manual">("manual");
  const [selectedAddressId, setSelectedAddressId] = useState<string | undefined>();
  const [showManualAddressForm, setShowManualAddressForm] = useState(true);
  const [selectedProfileId, setSelectedProfileId] = useState<string | undefined>();

  // Получаем данные профиля
  const {
    profile,
    addresses,
    primaryAddress,
    isLoading: isProfileLoading,
    isAuthenticated,
    hasProfileData,
    hasAddresses,
  } = useProfileDataForCheckout();

  // Получаем ID корзины при монтировании компонента
  useEffect(() => {
    const params = getCartIdForApi();
    setCartParams(params);
  }, []);

  // Автоматически выбираем режим профиля, если у пользователя есть данные
  useEffect(() => {
    if (isAuthenticated && hasProfileData && dataMode === "manual") {
      setDataMode("profile");
    }
  }, [isAuthenticated, hasProfileData, dataMode]);

  // Получаем корзину
  const {
    data: cart,
    isPending: isCartLoading,
    error: cartError,
  } = useQuery(
    trpc.cart.getCart.queryOptions(cartParams, {
      enabled: !!cartParams.cartId || !!cartParams.sessionId,
    })
  );

  // Получаем настройки доставки
  const { data: deliverySettings } = useQuery(
    trpc.deliverySettings.getAll.queryOptions()
  );

  // Сохраняем данные корзины после успешного запроса
  useEffect(() => {
    if (cart?.id) {
      saveCartData(cart.id, cart.sessionId || undefined);
    }
  }, [cart]);

  // Очистка корзины
  const clearCartMutation = useMutation(trpc.cart.clearCart.mutationOptions());

  // Инициализация формы
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      address: "",
      apartment: "",
      city: "",
      state: "",
      postalCode: "",
      shippingMethod: "",
      paymentMethod: "cash-on-delivery",
      billingAddressSame: true,
      saveToProfile: false,
      createProfile: false,
    },
    mode: "onChange", // Валидация при изменении
  });

  // Отладочная информация для ошибок валидации
  const formErrors = form.formState.errors;
  const formIsValid = form.formState.isValid;
  console.log("Form errors:", formErrors);
  console.log("Form is valid:", formIsValid);

  // Создание заказа (после инициализации формы)
  const createOrderMutationOptions = trpc.orders.createOrder.mutationOptions({
    onSuccess: async (data) => {
      // Очищаем корзину после успешного создания заказа
      if (cart?.id) {
        try {
          await clearCartMutation.mutateAsync({ cartId: cart.id });
          // Очищаем данные корзины из localStorage и cookies
          clearCartData();
        } catch (error) {
          console.error("Ошибка при очистке корзины:", error);
        }
      }

      // Показываем сообщение о создании заказа
      const formValues = form.getValues();
      if (formValues.createProfile) {
        toast.success("Заказ создан и профиль создан!", {
          description: "Ваш профиль создан на основе данных заказа. Теперь вы можете быстрее оформлять заказы в будущем.",
        });
      } else {
        toast.success("Заказ успешно создан!");
      }

      window.location.href = `/checkout/success?orderId=${data.orderId}`;
    },
    onError: (error) => {
      toast.error(error.message || "Ошибка при создании заказа");
    },
  });

  const { mutate: createOrder, isPending: isCreatingOrder } = useMutation(
    createOrderMutationOptions,
  );

  // Отладочная информация для состояния мутации
  console.log("isCreatingOrder:", isCreatingOrder);

  // Получаем существующие профили по email (после инициализации формы)
  const currentEmail = form.watch("email");
  const { profiles: existingProfiles, isLoading: isProfilesLoading, hasProfiles } = useExistingProfiles(currentEmail);

  // Функции для работы с данными профиля
  const handleUseProfileData = () => {
    if (hasProfileData) {
      form.setValue("firstName", profile.firstName || "");
      form.setValue("lastName", profile.lastName || "");
      form.setValue("email", profile.email || "");
      form.setValue("phone", profile.phone || "");
      form.setValue("company", profile.name || ""); // Добавляем компанию из профиля

      // Если есть основной адрес, заполняем его тоже
      if (primaryAddress) {
        form.setValue("address", primaryAddress.addressLine1);
        form.setValue("apartment", primaryAddress.addressLine2 || "");
        form.setValue("city", primaryAddress.city);
        form.setValue("state", primaryAddress.state || "");
        form.setValue("postalCode", primaryAddress.postalCode);
        setSelectedAddressId(primaryAddress.id);
      }

      setDataMode("profile");
      setShowManualAddressForm(!primaryAddress);
    }
  };

  const handleUseManualInput = () => {
    setDataMode("manual");
    setSelectedAddressId(undefined);
    setShowManualAddressForm(true);
  };

  const handleAddressSelect = (address: AddressData) => {
    form.setValue("address", address.addressLine1);
    form.setValue("apartment", address.addressLine2 || "");
    form.setValue("city", address.city);
    form.setValue("state", address.state || "");
    form.setValue("postalCode", address.postalCode);
    setSelectedAddressId(address.id);
    setShowManualAddressForm(false);
  };

  const handleNewAddressClick = () => {
    setSelectedAddressId(undefined);
    setShowManualAddressForm(true);
    // Очищаем поля адреса
    form.setValue("address", "");
    form.setValue("apartment", "");
    form.setValue("city", "");
    form.setValue("state", "");
    form.setValue("postalCode", "");
  };

  // Функции для работы с существующими профилями
  const handleSelectExistingProfile = (profile: any) => {
    form.setValue("firstName", profile.firstName);
    form.setValue("lastName", profile.lastName);
    form.setValue("email", profile.email);
    form.setValue("phone", profile.phone || "");
    form.setValue("company", profile.name || ""); // Добавляем компанию из профиля
    form.setValue("address", profile.address || "");
    form.setValue("apartment", profile.apartment || "");
    form.setValue("city", profile.city || "");
    form.setValue("state", profile.state || "");
    form.setValue("postalCode", profile.postalCode || "");
    setSelectedProfileId(profile.id);
    setDataMode("manual");
    setShowManualAddressForm(!!profile.address);
  };

  const handleUseNewData = () => {
    setSelectedProfileId(undefined);
    setDataMode("manual");
    setShowManualAddressForm(true);
    // Очищаем все поля
    form.setValue("firstName", "");
    form.setValue("lastName", "");
    form.setValue("email", "");
    form.setValue("phone", "");
    form.setValue("company", "");
    form.setValue("address", "");
    form.setValue("apartment", "");
    form.setValue("city", "");
    form.setValue("state", "");
    form.setValue("postalCode", "");
  };

  // Обработчик отправки формы
  const onSubmit = (values: CheckoutFormValues) => {
    console.log("Form values:", values); // Отладочная информация
    console.log("Cart:", cart); // Отладочная информация

    if (!cart) {
      toast.error("Корзина пуста");
      return;
    }

    if (!values.shippingMethod) {
      toast.error("Выберите способ доставки");
      return;
    }

    // Формируем данные для создания заказа
    const customerInfo = {
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      phone: values.phone,
      company: values.company,
      address: values.address,
      apartment: values.apartment,
      city: values.city,
      state: values.state,
      postalCode: values.postalCode,
    };

    // Получаем данные о выбранном способе доставки
    const selectedShippingSetting = deliverySettings?.find(
      (setting: any) => setting.id === values.shippingMethod,
    );

    if (!selectedShippingSetting) {
      toast.error("Выбранный способ доставки недоступен");
      return;
    }

    // Рассчитываем стоимость доставки
    const shippingCost = Number.parseFloat(
      selectedShippingSetting.deliveryCost || "0",
    );
    // Используем total с сервера, который уже правильно вычислен с приоритетом salePrice
    const subtotal = cart?.total || 0;

    // Проверяем бесплатную доставку
    const threshold = Number.parseFloat(
      selectedShippingSetting.freeDeliveryThreshold || "0",
    );
    const finalShippingCost =
      threshold > 0 && subtotal >= threshold ? 0 : shippingCost;

    createOrder({
      cartId: cart.id,
      customerInfo: {
        ...customerInfo,
        saveAddress: values.saveToProfile, // Добавляем флаг сохранения адреса
      },
      shippingMethod: {
        id: selectedShippingSetting.id,
        name: selectedShippingSetting.name,
        description: selectedShippingSetting.description || "",
        price: finalShippingCost,
        estimatedDelivery: selectedShippingSetting.estimatedDays
          ? `${selectedShippingSetting.estimatedDays} дн.`
          : "Не указан",
      },
      paymentMethod: {
        id: values.paymentMethod,
        type: values.paymentMethod === "cash-on-delivery" ? "cash_on_delivery" : "credit_card",
        name:
          values.paymentMethod === "cash-on-delivery"
            ? "Наличные курьеру"
            : "Банковской картой курьеру",
        description:
          values.paymentMethod === "cash-on-delivery"
            ? "Оплата наличными при получении"
            : "Оплата картой при получении",
      },
      billingAddressSameAsShipping: values.billingAddressSame,
      billingAddress: values.billingAddressSame ? undefined : customerInfo,
      createProfile: values.createProfile, // Передаем параметр создания профиля
    });

    console.log("Calling createOrder with data:", {
      cartId: cart.id,
      customerInfo: {
        ...customerInfo,
        saveAddress: values.saveToProfile,
      },
      shippingMethod: {
        id: selectedShippingSetting.id,
        name: selectedShippingSetting.name,
        description: selectedShippingSetting.description || "",
        price: finalShippingCost,
        estimatedDelivery: selectedShippingSetting.estimatedDays
          ? `${selectedShippingSetting.estimatedDays} дн.`
          : "Не указан",
      },
      paymentMethod: {
        id: values.paymentMethod,
        type: values.paymentMethod === "cash-on-delivery" ? "cash_on_delivery" : "credit_card",
        name:
          values.paymentMethod === "cash-on-delivery"
            ? "Наличные курьеру"
            : "Банковской картой курьеру",
        description:
          values.paymentMethod === "cash-on-delivery"
            ? "Оплата наличными при получении"
            : "Оплата картой при получении",
      },
      billingAddressSameAsShipping: values.billingAddressSame,
      billingAddress: values.billingAddressSame ? undefined : customerInfo,
      createProfile: values.createProfile,
    });
  };

  // Проверяем состояния загрузки и ошибок
  if (!cartParams.cartId && !cartParams.sessionId) {
    return <CheckoutStates type="no-cart" />;
  }

  if (!isCartLoading && (!cart || cart.items.length === 0)) {
    return <CheckoutStates type="empty-cart" />;
  }

  if (isCartLoading) {
    return <CheckoutSkeleton />;
  }

  if (cartError) {
    return <CheckoutStates type="error" errorMessage={cartError.message} />;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Оформление заказа</h1>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit, (errors) => {
              console.log("Form validation errors:", errors);
              toast.error("Ошибки валидации формы. Проверьте все поля.");
            })}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Отображение ошибок валидации */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-blue-800 font-medium mb-2">Состояние формы:</h3>
                <p className="text-blue-700 text-sm">Валидна: {formIsValid ? "Да" : "Нет"}</p>
                <p className="text-blue-700 text-sm">Ошибок: {Object.keys(formErrors).length}</p>
              </div>

              {Object.keys(formErrors).length > 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h3 className="text-red-800 font-medium mb-2">Ошибки в форме:</h3>
                  <ul className="text-red-700 text-sm space-y-1">
                    {Object.entries(formErrors).map(([field, error]) => (
                      <li key={field}>
                        {field}: {error?.message}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Селектор режима заполнения данных */}
              <ProfileDataSelector
                profile={profile}
                hasProfileData={hasProfileData}
                isAuthenticated={isAuthenticated}
                onUseProfileData={handleUseProfileData}
                onUseManualInput={handleUseManualInput}
                selectedMode={dataMode}
              />

              <ContactInformationForm form={form} />

              {/* Селектор существующих профилей для неавторизованных пользователей */}
              {!isAuthenticated && hasProfiles && (
                <ExistingProfilesSelector
                  form={form}
                  profiles={existingProfiles}
                  isLoading={isProfilesLoading}
                  onSelectProfile={handleSelectExistingProfile}
                  onUseNewData={handleUseNewData}
                  selectedProfileId={selectedProfileId}
                />
              )}

              {/* Селектор сохранённых адресов */}
              {isAuthenticated && hasAddresses && (
                <SavedAddressesSelector
                  addresses={addresses}
                  isLoading={isProfileLoading}
                  onAddressSelect={handleAddressSelect}
                  onNewAddressClick={handleNewAddressClick}
                  selectedAddressId={selectedAddressId}
                />
              )}

              {/* Форма адреса доставки - показываем когда нет выбранного адреса или пользователь хочет ввести новый */}
              {showManualAddressForm && <DeliveryAddressForm form={form} />}

              <ShippingMethodForm
                form={form}
                cartTotal={cart?.total || 0}
                userRegion={form.watch("state")}
              />

              {/* Checkbox для сохранения данных в профиль */}
              <SaveToProfileCheckbox
                form={form}
                isAuthenticated={isAuthenticated}
                dataMode={dataMode}
              />

              <PaymentMethodForm form={form} />
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary
                form={form}
                cart={cart}
                isCreatingOrder={isCreatingOrder}
              />

              {/* Security Notice */}
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-800 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="font-medium">Безопасная оплата</span>
                </div>
                <p className="text-xs text-green-700 mt-1">
                  Все платежи защищены SSL-шифрованием. Данные вашей карты не
                  сохраняются на наших серверах.
                </p>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CheckoutPage;
