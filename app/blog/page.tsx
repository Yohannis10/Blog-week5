"use client";
import RelatedBlogs from "../components/RelatedBlogs";

export default function RelatedBlog() {
  return (
    <div className="bg-gray-100 min-h-screen px-4 py-8 sm:px-6 md:px-12 lg:px-24">
      <div className="bg-amber-200 p-4 rounded-md shadow-md mb-6">
        <p className="text-lg sm:text-xl font-bold text-gray-800 text-center">
          This is the blog page content.
        </p>
      </div>

      <h1 className="text-2xl sm:text-3xl font-semibold text-center text-gray-900 mb-8">
        Here you can find related blogs to my blog
      </h1>

      <RelatedBlogs />
    </div>
  );
}
