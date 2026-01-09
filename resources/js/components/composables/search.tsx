import { router, usePage } from '@inertiajs/react';
import { Search as SearchIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import Input from './input';

interface SearchProps {
    href: string;
}
export default function Search({ href }: SearchProps) {
    const { search = '' } = usePage<SharedPageProps>().props;

    const [searchInput, setSearchInput] = useState<string>(search);

    useEffect(() => {
        setSearchInput(search);
    }, [search]);

    const debouncedSearch = useCallback(
        (searchTerm: string) => {
            const query: { search?: string } = {
                search: searchTerm,
            };

            router.get(href, query, {
                preserveState: true,
                preserveScroll: true,
            });
        },
        [href],
    );

    useEffect(() => {
        if (searchInput === search) return;

        const timeoutId = setTimeout(() => {
            debouncedSearch(searchInput);
        }, 1000);

        return () => clearTimeout(timeoutId);
    }, [searchInput, debouncedSearch, search]);

    return (
        <section className="p-4">
            <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value.toString())}
                icon={<SearchIcon size={16} />}
                placeholder="Search users"
                className="w-full max-w-80 rounded-3xl sm:max-w-90"
            />
        </section>
    );
}
