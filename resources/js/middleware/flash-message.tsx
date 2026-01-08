import { usePage } from '@inertiajs/react';
import { CircleCheck, CircleX } from 'lucide-react';
import { ReactNode, useEffect } from 'react';
import { toast } from 'sonner';

export default function FlashMessage({ children }: { children: ReactNode }) {
    const { success, errors } = usePage<SharedPageProps>().props;

    useEffect(() => {
        if (success) {
            toast.success(success, {
                icon: <CircleCheck color="green" size={14} />,
            });
        }

        if (errors && Object.keys(errors).length > 0) {
            Object.values(errors).forEach((errorMessages) => {
                errorMessages.forEach((message) => {
                    toast.error(message, {
                        icon: <CircleX color="red" size={14} />,
                    });
                });
            });
        }
    }, [success, errors]);

    return <main>{children}</main>;
}
