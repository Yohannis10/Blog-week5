  'use client';
import CommentForm from "../components/CommentForm";
export default function CommentInput() {
  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <p className="bg-amber-200 font-bold">This is the comment page content.</p>

      <CommentForm addComment={undefined} />
    </div>
  );
}