const RenderCard = ({ card, style }: { card: any, style?: React.CSSProperties }) => {
    return (
        <div>
            <img style={{ ...style, height: '250px' }} src={`${card.image}/low.png`} alt={card.name} />
        </div>
    )
}

export default RenderCard;