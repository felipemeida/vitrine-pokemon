import { cn } from "@/lib/utils";

const Container = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <div className={cn("w-3/4 mx-auto p-4 flex items-start justify-start gap-4", className)}>
            {children}
        </div>
    );
};

export default Container;