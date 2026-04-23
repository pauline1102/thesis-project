import { useState, useEffect } from 'react';
import type { SelectOption } from '../../types/SelectOption';

// Custom React hook
export function useSelectOptions<T>(
    endpoint: string,
    mapper: (item: T) => { value: string, label: string },
    refreshKey?: number
) {
    const [options, setOptions] = useState<SelectOption[]>([]);
    useEffect(() => {
        if (!endpoint) {
            setOptions([]); // Clear options if no endpoint
            return;
        }
        const fetchData = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`);
                if (!res.ok) throw new Error(`Failed to fetch from ${endpoint}`);
                
                const data = await res.json();

                // The mapper function sets the value and label of the option for each option
                setOptions(data.map(mapper));
            } catch (err) {
                console.error("Select fetch error", err);
            }
        };

        fetchData();
    }, [endpoint, refreshKey]);

    return options;
}
