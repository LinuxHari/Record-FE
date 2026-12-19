'use client'
import { useState, useEffect } from "react";
import { ApiResponse } from "@/types";

const useApi= <T>(fn: () => Promise<ApiResponse<T>>) => {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const response = await fn();
                if (response.success) {
                    setData(response.data);
                    setError(null);
                } else {
                    setError(response.error);
                    setData(null);
                }
            } catch (err) {
                setError("An unexpected error occurred.");
                setData(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return { isLoading, data, error };
};

export default useApi;