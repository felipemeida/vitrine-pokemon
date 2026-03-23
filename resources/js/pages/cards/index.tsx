import { Head, usePage } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import card from '@/routes/cards';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { tcgdex } from '@/api/tcgDex';
import Container from '@/components/ui/container';
// const breadcrumbs: BreadcrumbItem[] = [
//     {
//         title: 'Cards',
//         href: card.url(),
//     },
// ];

type CardsProps = {
    cards: any[];
}

export default function Cards(props: CardsProps) {
    const { cards } = props;
    // console.log(cards);
    
    useEffect(() => {
        console.log(tcgdex);
    }, []);

    return (
        <AppLayout breadcrumbs={[]}>
            <Head title="Cards" />
            <Container>
                <Button className="self-end bg-primary hover:bg-primary/90" onClick={() => console.log('Adicionar Carta')}>Adicionar Carta</Button>
            </Container>
        </AppLayout>
    );
}
