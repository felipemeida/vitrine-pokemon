export default function AppLogo() {
    return (
        <>
            <div className="flex size-8 items-center justify-center rounded-md text-sidebar-primary-foreground">
                <img src="/images/logo.webp" alt="Logo" className="size-full object-contain rounded-md" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    Vitrine Pokemon
                </span>
            </div>
        </>
    );
}
