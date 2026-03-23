import { Head } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import { useEffect, useState } from 'react';
import { tcgdex } from '@/api/tcgDex';
import Container from '@/components/ui/container';
import RenderCard from '@/components/shared/render-card';
import { Grid } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Vitrine',
        href: dashboard(),
    },
];

const mockCards = [
    // herois excelsios
    { code: 'swsh3-1' },
    { code: 'swsh3-137' },
    { code: 'swsh3-138' },
    { code: 'swsh3-139' },
    { code: 'swsh3-140' },
    { code: 'swsh3-141' },
    { code: 'swsh3-142' },
    { code: 'swsh3-143' },
    { code: 'swsh3-144' },
    { code: 'swsh3-145' },
    { code: 'swsh3-146' },
    { code: 'swsh3-147' },
];

export default function Dashboard({ cards }: { cards: any[] }) {
 
    const [cardsMetadata, setCardsMetadata] = useState<any[]>([]);

    useEffect(() => {
        const fetchCards = async () => {
            const results = await Promise.all(
                mockCards.map((card) => tcgdex.card.get(card.code))
            );
    
            setCardsMetadata(results);
        };
    
        fetchCards();
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Vitrine" />
            <Container className="align-center">
                <div className="grid grid-cols-4 gap-4 flex items-center justify-center">
                    {cardsMetadata && cardsMetadata.map((card) => <RenderCard key={card.id} card={card} />)}
                </div>
            </Container>
        </AppLayout>
    );
}
