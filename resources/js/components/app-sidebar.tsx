import { Link } from '@inertiajs/react';
import { LayoutGrid, Plus, WalletCards, User } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { showcase } from '@/routes';
import cards from '@/routes/cards/index';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Vitrine',
        href: showcase(),
        icon: LayoutGrid,
    },
    {
        title: 'Cartas',
        href: '#',
        icon: WalletCards,
    },
    {   
        title: 'Adicionar Carta',
        href: '#',
        icon: Plus,
    },
    {   
        title: 'Lista de Cartas',
        href: cards.index.url(),
        icon: WalletCards,
    },
    {
        title: 'Perfil',
        href: '#',
        icon: User,
    }
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={showcase()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={[]} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
