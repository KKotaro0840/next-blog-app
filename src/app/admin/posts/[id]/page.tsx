import PostForm from "@/app/_components/PostForm";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <PostForm id={(await params).id} />;
}

