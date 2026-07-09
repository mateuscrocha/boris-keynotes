import { createFileRoute, redirect } from '@tanstack/react-router'
export const Route = createFileRoute("/slides/$slideId")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/$deck/slides/$slideId",
      params: { deck: "comunidades", slideId: params.slideId },
    });
  },
});
