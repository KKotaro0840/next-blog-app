import CategoryForm from "@/app/_components/CategoryForm";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <CategoryForm id={(await params).id} />;
}

