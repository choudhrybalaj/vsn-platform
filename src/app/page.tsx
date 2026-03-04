import { CreatePost } from "@/components/CreatePost";
import { PostCard } from "@/components/PostCard";

export default function Home() {
  return (
    <div className="flex justify-center min-h-screen p-4 sm:p-8">
      <div className="w-full max-w-2xl mt-4">
        {/* Main Feed Top Section */}
        <CreatePost />

        {/* Feed Posts */}
        <div className="flex flex-col gap-6">
          <PostCard
            author={{ name: "Dr. Alice", isVerified: true, isScholar: false }}
            contentHtml="<h3>Midterm Review Question!</h3><p>What is the time complexity of a binary search tree traversal in the worst case?</p>"
            isQuiz={true}
            quizOptions={[
              { id: "A", label: "A", text: "O(1)", isCorrect: false },
              { id: "B", label: "B", text: "O(log n)", isCorrect: false },
              { id: "C", label: "C", text: "O(n)", isCorrect: true },
              { id: "D", label: "D", text: "O(n²)", isCorrect: false },
            ]}
            stats={{ upvotes: 24, comments: 5, bookmarks: 12 }}
          />

          <PostCard
            author={{ name: "John Doe", isVerified: false, isScholar: true }}
            contentHtml="<p>Just finished my research paper on neural network architectures. The difference between transformers and RNNs for long-context sequences is fascinating. I highly recommend reading 'Attention Is All You Need' if you haven't already.</p>"
            stats={{ upvotes: 156, comments: 23, bookmarks: 45 }}
          />
        </div>
      </div>
    </div>
  );
}
