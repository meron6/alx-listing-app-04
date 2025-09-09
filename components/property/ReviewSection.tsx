// components/property/ReviewSection.tsx
import { useState, useEffect } from "react";

interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

interface ReviewSectionProps {
  propertyId: string;
}

export default function ReviewSection({ propertyId }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ author: "", rating: 5, comment: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`/api/properties/${propertyId}/reviews`);
        if (!res.ok) throw new Error("Failed to load reviews");
        const data: Review[] = await res.json();
        setReviews(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/properties/${propertyId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReview),
      });
      if (!res.ok) throw new Error("Failed to submit review");
      const createdReview: Review = await res.json();
      setReviews([createdReview, ...reviews]);
      setNewReview({ author: "", rating: 5, comment: "" });
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <p className="mt-4">Loading reviews...</p>;
  if (error) return <p className="mt-4 text-red-500">{error}</p>;

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold mb-4">Reviews</h3>

      {reviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}

      <ul className="space-y-4">
        {reviews.map((review) => (
          <li key={review.id} className="border-b pb-2">
            <p className="font-bold">{review.author}</p>
            <p className="text-yellow-500">Rating: {review.rating}/5</p>
            <p>{review.comment}</p>
            <p className="text-gray-400 text-sm">{new Date(review.date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <h4 className="text-xl font-semibold">Add a Review</h4>
        <input
          type="text"
          placeholder="Your name"
          value={newReview.author}
          onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <select
          value={newReview.rating}
          onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
          className="w-full border px-3 py-2 rounded"
        >
          {[5, 4, 3, 2, 1].map((num) => (
            <option key={num} value={num}>
              {num} Stars
            </option>
          ))}
        </select>
        <textarea
          placeholder="Your review"
          value={newReview.comment}
          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
          className="w-full border px-3 py-2 rounded"
          rows={4}
          required
        ></textarea>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}

