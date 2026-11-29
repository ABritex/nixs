import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/show-case")({
    beforeLoad: () => {
        throw redirect({ to: "/work", statusCode: 301 });
    },
});
