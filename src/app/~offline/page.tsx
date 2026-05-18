import {Button} from "@radix-ui/react-toolbar";

export default function OfflinePage() {
    return (
        <Button type="primary" onClick={window.location.reload}>
            Recarregar
        </Button>
    )
}