import { CameraStep } from "@/features/post/ui/CameraStep";
import { DetailsStep } from "@/features/post/ui/DetailsStep";
import { LibraryStep } from "@/features/post/ui/LibraryStep";
import { usePost } from "@/features/post/hooks/usePost";

export default function PostScreen() {
  const post = usePost();

  if (post.step === "camera") return <CameraStep post={post} />;
  if (post.step === "details") return <DetailsStep post={post} />;
  return <LibraryStep post={post} />;
}
