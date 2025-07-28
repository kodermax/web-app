"use client";

import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "@qco/ui/hooks/use-debounce";

interface UseDebouncedPriceFilterProps {
    initialPriceRange: [number, number];
    onPriceChange: (priceRange: [number, number]) => void;
    debounceDelay?: number;
}

export function useDebouncedPriceFilter({
    initialPriceRange,
    onPriceChange,
    debounceDelay = 800,
}: UseDebouncedPriceFilterProps) {
    // Локальное состояние для ползунка
    const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(initialPriceRange);

    // Состояние для индикации задержки
    const [isDebouncing, setIsDebouncing] = useState(false);

    // Дебаунсированное значение
    const debouncedPriceRange = useDebounce(localPriceRange, debounceDelay);

    // Синхронизируем локальное состояние с внешним
    useEffect(() => {
        setLocalPriceRange(initialPriceRange);
    }, [initialPriceRange]);

    // Отслеживаем изменения локального значения для индикации задержки
    useEffect(() => {
        const isLocalDifferent =
            localPriceRange[0] !== initialPriceRange[0] ||
            localPriceRange[1] !== initialPriceRange[1];

        setIsDebouncing(isLocalDifferent);
    }, [localPriceRange, initialPriceRange]);

    // Применяем дебаунсированные значения
    useEffect(() => {
        if (
            debouncedPriceRange[0] !== initialPriceRange[0] ||
            debouncedPriceRange[1] !== initialPriceRange[1]
        ) {
            onPriceChange(debouncedPriceRange);
        }
    }, [debouncedPriceRange, onPriceChange, initialPriceRange]);

    // Функция для изменения ползунка
    const handleSliderChange = useCallback((value: number[]) => {
        if (value.length === 2) {
            setLocalPriceRange([value[0], value[1]]);
        }
    }, []);

    // Функция для изменения минимальной цены
    const handleMinPriceChange = useCallback((value: number) => {
        const maxPrice = localPriceRange[1];
        if (value <= maxPrice) {
            setLocalPriceRange([value, maxPrice]);
        }
    }, [localPriceRange[1]]);

    // Функция для изменения максимальной цены
    const handleMaxPriceChange = useCallback((value: number) => {
        const minPrice = localPriceRange[0];
        if (value >= minPrice) {
            setLocalPriceRange([minPrice, value]);
        }
    }, [localPriceRange[0]]);

    return {
        localPriceRange,
        isDebouncing,
        handleSliderChange,
        handleMinPriceChange,
        handleMaxPriceChange,
    };
} 