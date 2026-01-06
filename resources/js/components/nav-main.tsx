import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { resolveUrl } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

function NavItemNode({ item }: { item: NavItem }) {
    const page = usePage();

    const hasChildren = !!item.items?.length;

    const isActive = item.href && page.url.startsWith(resolveUrl(item.href));

    const hasActiveChild = hasChildren
        ? item.items!.some(
              (child) =>
                  child.href && page.url.startsWith(resolveUrl(child.href)),
          )
        : false;

    const [open, setOpen] = useState(hasActiveChild);

    return (
        <SidebarMenuItem className="space-y-1">
            <SidebarMenuButton
                onClick={() => hasChildren && setOpen(!open)}
                isActive={isActive || hasActiveChild}
                className="flex w-full items-center justify-between"
                tooltip={{ children: item.title }}
            >
                {item.href && !hasChildren ? (
                    <Link
                        href={item.href}
                        prefetch
                        className="flex w-full items-center gap-2"
                    >
                        {item.icon && <item.icon className="h-4 w-4" />}
                        <span className="group-data-[collapsible=icon]:hidden">
                            {item.title}
                        </span>
                    </Link>
                ) : (
                    <span
                        className="flex items-center gap-2"
                        onClick={() => hasChildren && setOpen(!open)}
                    >
                        {item.icon && <item.icon className="h-4 w-4" />}
                        <span className="group-data-[collapsible=icon]:hidden">
                            {item.title}
                        </span>
                    </span>
                )}

                {hasChildren && (
                    <ChevronRight
                        className={`h-4 w-4 transition-transform group-data-[collapsible=icon]:hidden ${open ? 'rotate-90' : ''} `}
                    />
                )}
            </SidebarMenuButton>

            {hasChildren && open && (
                <SidebarMenu className="pl-4 group-data-[collapsible=icon]:pl-0">
                    {item.items!.map((child) => (
                        <NavItemNode key={child.title} item={child} />
                    ))}
                </SidebarMenu>
            )}
        </SidebarMenuItem>
    );
}

export function NavMain({ items = [] }: { items: NavItem[] }) {
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <NavItemNode key={item.title} item={item} />
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
